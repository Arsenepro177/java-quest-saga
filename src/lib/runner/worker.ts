/// <reference lib="webworker" />
/**
 * Exécute le code du joueur hors du fil principal. Le code tourne dans son propre
 * navigateur ; en cas de boucle infinie, `runner/index.ts` tue ce worker.
 */
import type { Language } from "@/lib/arena/rules";

export interface RawResult {
  /** Valeur retournée, passée par JSON. */
  value?: unknown;
  error?: string;
}
export type WorkerRequest = { language: Language; code: string; argsList: unknown[][]; pyodideUrl: string };
export type WorkerReply =
  | { type: "ready" }
  | { type: "done"; results: RawResult[]; logs: string[]; fatal?: string };

const NO_SOLUTION = "La fonction `solution` est introuvable. Garde son nom tel quel.";
const NO_RETURN = "Ta fonction ne retourne rien. Il manque peut-être un `return`.";
const MAX_LOGS = 50;

function runJavaScript(code: string, argsList: unknown[][]) {
  const logs: string[] = [];
  const log = (...parts: unknown[]) => {
    if (logs.length < MAX_LOGS)
      logs.push(parts.map((p) => (typeof p === "string" ? p : JSON.stringify(p) ?? String(p))).join(" "));
  };
  const fakeConsole = { log, info: log, warn: log, error: log, debug: log };
  let solution: unknown;
  try {
    solution = new Function("console", `"use strict";\n${code}\nreturn typeof solution === "function" ? solution : undefined;`)(fakeConsole);
  } catch (e) {
    return { results: [], logs, fatal: String(e) };
  }
  if (typeof solution !== "function") return { results: [], logs, fatal: NO_SOLUTION };
  const results = argsList.map((args): RawResult => {
    try {
      const value = (solution as (...a: unknown[]) => unknown)(...structuredClone(args));
      if (value === undefined) return { error: NO_RETURN };
      // NaN et Infinity deviendraient `null` en JSON et passeraient pour une réponse valide.
      const json = JSON.stringify(value, (_, v) => (typeof v === "number" && !Number.isFinite(v) ? String(v) : v));
      return { value: json === undefined ? String(value) : JSON.parse(json) };
    } catch (e) {
      return { error: String(e) };
    }
  });
  return { results, logs };
}

const PYTHON_HARNESS = `
import json, sys, traceback

def _message(e):
    if isinstance(e, SyntaxError):
        return f"{type(e).__name__} ligne {e.lineno} : {e.msg}"
    lignes = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "solution.py"]
    lieu = f" ligne {lignes[-1]}" if lignes else ""
    return f"{type(e).__name__}{lieu} : {e}"

def _run(code, args_json):
    ns = {"__name__": "solution"}
    try:
        exec(compile(code, "solution.py", "exec"), ns)
    except BaseException as e:
        return json.dumps({"results": [], "fatal": _message(e)})
    f = ns.get("solution")
    if not callable(f):
        return json.dumps({"results": [], "fatal": None, "missing": True})
    out = []
    for args in json.loads(args_json):
        try:
            v = f(*args)
            out.append({"json": json.dumps(v, allow_nan=False)})
        except BaseException as e:
            out.append({"error": _message(e)})
    return json.dumps({"results": out})
_run
`;

type PyRun = (code: string, args: string) => string;
interface Pyodide {
  runPython(code: string): unknown;
  setStdout(o: { batched: (s: string) => void }): void;
}
let python: Promise<{ py: Pyodide; run: PyRun }> | undefined;

const loadPython = (url: string) =>
  (python ??= (async () => {
    const { loadPyodide } = await import(/* @vite-ignore */ `${url}pyodide.mjs`);
    const py: Pyodide = await loadPyodide({ indexURL: url });
    return { py, run: py.runPython(PYTHON_HARNESS) as PyRun };
  })());

const reply = (m: WorkerReply) => self.postMessage(m);

self.onmessage = async ({ data }: MessageEvent<WorkerRequest>) => {
  if (data.language === "javascript") {
    reply({ type: "ready" });
    reply({ type: "done", ...runJavaScript(data.code, data.argsList) });
    return;
  }
  try {
    const { py, run } = await loadPython(data.pyodideUrl);
    reply({ type: "ready" });
    const logs: string[] = [];
    py.setStdout({ batched: (s) => logs.length < MAX_LOGS && logs.push(s) });
    const out = JSON.parse(run(data.code, JSON.stringify(data.argsList)));
    reply({
      type: "done",
      logs,
      fatal: out.missing ? NO_SOLUTION : out.fatal,
      results: out.results.map((r: { json?: string; error?: string }) =>
        r.error ? { error: r.error } : { value: JSON.parse(r.json!) },
      ),
    });
  } catch (e) {
    python = undefined;
    reply({ type: "done", results: [], logs: [], fatal: `Python n'a pas pu démarrer : ${e}` });
  }
};
