import { Check, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CodeEditor } from "./CodeEditor";
import type { Exercise } from "@/lib/arena/challenges";
import { LANGUAGE_LABEL, type Language } from "@/lib/arena/rules";
import { runExercise, starterCode, warmUp, type RunReport } from "@/lib/runner";
import { cn } from "@/lib/utils";

/** Texte simple où `code` est mis en valeur. */
export const Prose = ({ children }: { children: string }) => (
  <>
    {children.split("`").map((part, i) =>
      i % 2 ? <code key={i} className="rounded bg-secondary px-1 py-0.5 font-mono text-[0.88em] text-foreground">{part}</code> : part,
    )}
  </>
);

/** Écrit une valeur comme on la taperait dans le langage choisi. */
const show = (v: unknown, language: Language): string => {
  if (v === undefined) return "rien";
  if (language === "python") {
    if (v === null) return "None";
    if (typeof v === "boolean") return v ? "True" : "False";
    if (Array.isArray(v)) return `[${v.map((x) => show(x, language)).join(", ")}]`;
    if (typeof v === "object") return `{${Object.entries(v!).map(([k, x]) => `${JSON.stringify(k)}: ${show(x, language)}`).join(", ")}}`;
  }
  return JSON.stringify(v);
};

export const LanguagePicker = ({ value, onChange }: { value: Language; onChange: (l: Language) => void }) => (
  <div role="radiogroup" aria-label="Langage" className="inline-flex rounded-md border bg-card p-1">
    {(Object.keys(LANGUAGE_LABEL) as Language[]).map((l) => (
      <button
        key={l}
        type="button"
        role="radio"
        aria-checked={value === l}
        onClick={() => onChange(l)}
        className={cn("rounded px-3 py-1.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring", value === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
      >
        {LANGUAGE_LABEL[l]}
      </button>
    ))}
  </div>
);

interface Props {
  exercise: Exercise;
  language: Language;
  /** Clé de sauvegarde du brouillon. */
  draftKey: string;
  /** Nombre de tests dont on montre le détail ; les autres sont cachés. */
  visibleTests?: number;
  runLabel: string;
  disabled?: boolean;
  onReport: (r: RunReport) => void;
  toolbar?: ReactNode;
}

/** Éditeur, exécution et résultats : commun aux formations et aux combats. */
export const Workbench = ({ exercise, language, draftKey, visibleTests = Infinity, runLabel, disabled, onReport, toolbar }: Props) => {
  const key = `draft:${draftKey}:${language}`;
  const [draft, setDraft] = useState({ key: "", code: "" });
  const [report, setReport] = useState<RunReport | null>(null);
  const [running, setRunning] = useState(false);
  const code = draft.key === key ? draft.code : sessionStorage.getItem(key) ?? starterCode(language, exercise.params);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    warmUp(language);
    setReport(null);
  }, [key, language]);

  const run = async () => {
    if (running || disabled) return;
    setRunning(true);
    const r = await runExercise(language, code, exercise);
    if (!alive.current) return;
    setReport(r);
    setRunning(false);
    onReport(r);
  };

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">{toolbar}</div>
      <CodeEditor
        language={language}
        value={code}
        readOnly={disabled}
        onRun={run}
        onChange={(v) => {
          sessionStorage.setItem(key, v);
          setDraft({ key, code: v });
        }}
      />
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="btn-attack" onClick={run} disabled={running || disabled}>
          {running && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
          {running ? "Exécution…" : runLabel}
        </button>
        <span className="hidden text-sm text-muted-foreground sm:inline">Ctrl + Entrée</span>
      </div>

      <div aria-live="polite">
        {report?.fatal && <p className="rounded-md border border-primary/60 bg-accent p-3 font-mono text-sm"><Prose>{report.fatal}</Prose></p>}
        {report && !report.fatal && (
          <>
            <p className="mb-2 font-medium">{report.passed} test{report.passed > 1 ? "s" : ""} réussi{report.passed > 1 ? "s" : ""} sur {exercise.tests.length}</p>
            <ul className="space-y-1.5">
              {report.results.map((r, i) => (
                <li key={i} className="flex gap-2 rounded-md bg-card px-3 py-2 text-sm">
                  {r.passed ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-win" aria-label="Réussi" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-label="Échoué" />}
                  <div className="min-w-0 break-words font-mono">
                    {i < visibleTests ? (
                      <>
                        <div>solution({exercise.tests[i].args.map((a) => show(a, language)).join(", ")})</div>
                        {!r.passed && (
                          <div className="text-muted-foreground">
                            attendu {show(exercise.tests[i].expected, language)}, {r.error ? <span className="text-ember"><Prose>{r.error}</Prose></span> : <>reçu <span className="text-ember">{show(r.value, language)}</span></>}
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="font-sans">Test caché {i + 1 - visibleTests}{r.error && <span className="font-mono text-ember"> : <Prose>{r.error}</Prose></span>}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        {report && report.logs.length > 0 && (
          <div className="mt-3">
            <p className="mb-1 text-sm text-muted-foreground">Affichage</p>
            <pre className="max-h-40 overflow-auto rounded-md border bg-card p-3 font-mono text-sm">{report.logs.join("\n")}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

/** Les premiers cas de test, présentés comme exemples. */
export const Examples = ({ exercise, language, count = 2 }: { exercise: Exercise; language: Language; count?: number }) => (
  <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-md border bg-card p-3 font-mono text-sm leading-relaxed">
    {exercise.tests.slice(0, count).map((x) => `solution(${x.args.map((a) => show(a, language)).join(", ")})\n→ ${show(x.expected, language)}`).join("\n\n")}
  </pre>
);
