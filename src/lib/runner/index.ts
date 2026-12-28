import type { Exercise } from "@/lib/arena/challenges";
import type { Language } from "@/lib/arena/rules";
import type { WorkerReply, WorkerRequest } from "./worker";

export interface TestResult {
  passed: boolean;
  value?: unknown;
  error?: string;
}
export interface RunReport {
  results: TestResult[];
  passed: number;
  logs: string[];
  /** Erreur qui empêche tout test : syntaxe, boucle infinie, fonction absente. */
  fatal?: string;
}

const RUN_TIMEOUT_MS = 5000;
const LOAD_TIMEOUT_MS = 60000;

export function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((k) => Object.hasOwn(b, k) && sameValue((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
  );
}

const workers: Partial<Record<Language, Worker>> = {};

const getWorker = (language: Language) =>
  (workers[language] ??= new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }));

function execute(language: Language, code: string, argsList: unknown[][]) {
  const worker = getWorker(language);
  return new Promise<Extract<WorkerReply, { type: "done" }>>((resolve) => {
    let timer: number;
    const finish = (r: Extract<WorkerReply, { type: "done" }>) => {
      clearTimeout(timer);
      worker.onmessage = worker.onerror = null;
      resolve(r);
    };
    const kill = (fatal: string) => {
      worker.terminate();
      delete workers[language];
      finish({ type: "done", results: [], logs: [], fatal });
    };
    timer = window.setTimeout(() => kill("Python met trop de temps à charger. Vérifie ta connexion et réessaie."), LOAD_TIMEOUT_MS);
    worker.onerror = (e) => kill(e.message || "L'exécution a échoué.");
    worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
      if (data.type === "done") return finish(data);
      clearTimeout(timer);
      timer = window.setTimeout(() => kill("Temps dépassé (5 s). Une boucle ne s'arrête peut-être jamais."), RUN_TIMEOUT_MS);
    };
    worker.postMessage({
      language,
      code,
      argsList,
      pyodideUrl: new URL(`${import.meta.env.BASE_URL}pyodide/`, location.origin).href,
    } satisfies WorkerRequest);
  });
}

// Un worker ne traite qu'une exécution à la fois.
let queue: Promise<unknown> = Promise.resolve();

/** Charge Python à l'avance pour que le premier essai soit immédiat. */
export const warmUp = (language: Language) => {
  if (language === "python" && !workers.python) queue = queue.then(() => execute("python", "", []));
};

export function runExercise(language: Language, code: string, exercise: Exercise): Promise<RunReport> {
  const job = async (): Promise<RunReport> => {
    const raw = await execute(language, code, exercise.tests.map((x) => x.args));
    const results = raw.results.map((r, i) => ({
      ...r,
      passed: !r.error && sameValue(r.value, exercise.tests[i].expected),
    }));
    return { results, passed: results.filter((r) => r.passed).length, logs: raw.logs, fatal: raw.fatal ?? undefined };
  };
  const next = queue.then(job, job);
  queue = next;
  return next;
}

export const starterCode = (language: Language, params: string[]) =>
  language === "python"
    ? `def solution(${params.join(", ")}):\n    # Ton code ici\n    pass\n`
    : `function solution(${params.join(", ")}) {\n  // Ton code ici\n}\n`;
