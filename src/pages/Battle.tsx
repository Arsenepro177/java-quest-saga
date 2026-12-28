import { Flag, Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Shield } from "@/components/game/Shield";
import { Examples, LanguagePicker, Prose, Workbench } from "@/components/game/Workbench";
import { SEO } from "@/components/SEO";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useArena } from "@/hooks/arena-context";
import { useLanguage } from "@/hooks/use-language";
import type { BattleView } from "@/lib/arena/backend";
import { challengeById } from "@/lib/arena/challenges";
import { APP_NAME, CATEGORY_INFO, TIER_LABEL } from "@/lib/arena/rules";
import { cn } from "@/lib/utils";

const POLL_MS = 1500;

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const Fighter = ({ name, level, passed, total, mine }: { name: string; level: number; passed: number; total: number; mine?: boolean }) => (
  <div className={cn("flex min-w-0 items-center gap-2 sm:gap-3", !mine && "flex-row-reverse text-right")}>
    <Shield tone={mine ? "red" : "steel"} className="w-9 sm:w-12"><span className="text-lg text-white sm:text-xl">{level}</span></Shield>
    <div className="min-w-0 flex-1">
      <p className="truncate font-display text-base sm:text-xl">{name}</p>
      <div role="progressbar" aria-label={`Tests réussis par ${name}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={passed} className={cn("mt-1 flex gap-1", !mine && "flex-row-reverse")}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("h-2 max-w-8 flex-1 rounded-sm transition-colors", i < passed ? (mine ? "bg-primary" : "bg-steel") : "bg-secondary")} />
        ))}
      </div>
    </div>
  </div>
);

const RESULT = {
  win: { title: "Victoire", text: "Tu as résolu le problème en premier." },
  loss: { title: "Défaite", text: "L'adversaire a été plus rapide cette fois." },
  draw: { title: "Match nul", text: "Personne n'a pris l'avantage avant la fin du temps." },
};

const Battle = () => {
  const { id = "" } = useParams();
  const { backend, mode, me, refresh } = useArena();
  const [language, setLanguage] = useLanguage();
  const [view, setView] = useState<BattleView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const best = useRef(0);
  const finished = useRef(false);

  const receive = useCallback((v: BattleView) => {
    // Une réponse en retard ne doit pas rouvrir un combat terminé.
    if (finished.current && !v.outcome) return;
    if (v.outcome) finished.current = true;
    setView({ ...v });
    setNow(Date.now());
    setError(null);
  }, []);

  const offset = useRef(0);
  useEffect(() => {
    if (view) offset.current = view.now - Date.now();
  }, [view]);

  useEffect(() => {
    if (mode === "loading") return;
    best.current = 0;
    finished.current = false;
    setView(null);
    let stopped = false;
    let timer: number;
    const poll = async () => {
      try {
        // Si un résultat n'est pas arrivé (réseau coupé), il est renvoyé ici.
        const v = best.current > 0 ? await backend.report(id, best.current) : await backend.battle(id);
        if (stopped) return;
        receive(v);
        if (v.outcome) return void refresh();
      } catch (e) {
        if (stopped) return;
        setError(e instanceof Error ? e.message : String(e));
      }
      timer = window.setTimeout(poll, POLL_MS);
    };
    void poll();
    const ticker = setInterval(() => setNow(Date.now()), 250);
    return () => {
      stopped = true;
      clearTimeout(timer);
      clearInterval(ticker);
    };
  }, [id, backend, mode, receive, refresh]);

  if (!view)
    return (
      <main className="grid min-h-[60vh] place-items-center px-4 text-center">
        {error ? (
          <div><p>{error}</p><Link to="/arena" className="btn-stone mt-4">Retour à l'arène</Link></div>
        ) : (
          <Loader2 className="h-8 w-8 animate-spin text-ember" aria-label="Chargement du combat" />
        )}
      </main>
    );

  const challenge = challengeById(view.challengeId);
  if (!challenge)
    return <main className="px-4 py-20 text-center">Ce défi n'existe pas dans cette version. Recharge la page.</main>;

  const total = challenge.tests.length;
  const refNow = now + offset.current;
  const countdown = Math.ceil((view.startedAt - refNow) / 1000);
  const remaining = view.endsAt - refNow;
  const myName = me?.name ?? "Toi";

  const act = async (call: Promise<BattleView>) => {
    try {
      receive(await call);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  if (countdown > 0 && !view.outcome)
    return (
      <main className="grid min-h-[80vh] place-items-center px-4 text-center">
        <div>
          <div className="flex items-center justify-center gap-6 sm:gap-12">
            <div className="w-28 sm:w-40"><Shield className="w-20 sm:w-28"><span className="text-4xl text-white">{me?.level ?? "?"}</span></Shield><p className="mt-2 truncate font-display text-xl">{myName}</p></div>
            <p className="font-display text-7xl text-ember" aria-live="assertive">{countdown}</p>
            <div className="w-28 sm:w-40"><Shield tone="steel" className="w-20 sm:w-28"><span className="text-4xl text-white">{view.opponent.level}</span></Shield><p className="mt-2 truncate font-display text-xl">{view.opponent.name}</p></div>
          </div>
          <p className="mt-10 text-muted-foreground">{CATEGORY_INFO[challenge.category].label}, {TIER_LABEL[challenge.tier].toLowerCase()}</p>
        </div>
      </main>
    );

  const result = view.outcome && RESULT[view.outcome];
  return (
    <main>
      <SEO title={`Combat : ${challenge.title} | ${APP_NAME}`} />
      <div className="sticky top-0 z-30 border-b bg-background">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2 sm:gap-6">
          <Fighter mine name={myName} level={me?.level ?? 1} passed={view.myPassed} total={total} />
          <p role="timer" aria-label="Temps restant" className={cn("font-display text-3xl tabular-nums sm:text-4xl", remaining < 30_000 && "text-ember")}>{view.outcome ? "Fin" : clock(remaining)}</p>
          <Fighter name={view.opponent.name} level={view.opponent.level} passed={view.opponentPassed} total={total} />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {result && (
          <section role="status" className={cn("mb-8 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-md border-2 bg-card p-5", view.outcome === "win" ? "border-primary" : "border-border")}>
            <div className="flex-1 basis-64">
              <h2 className="text-4xl">{result.title}</h2>
              <p className="text-muted-foreground">
                {view.outcome === "win" && view.myPassed < total ? "À la fin du temps, tu avais réussi plus de tests." : result.text}
              </p>
              {view.reward && (
                <p className="mt-2 font-medium">
                  <span className="text-trophy">{view.reward.delta > 0 ? "+" : ""}{view.reward.delta} trophées</span>
                  {view.reward.shield && `, bouclier « ${CATEGORY_INFO[challenge.category].label} » gagné`}
                </p>
              )}
              {view.reward?.levelUp && <p className="mt-1 font-display text-2xl text-ember">Série terminée : tu passes au niveau supérieur !</p>}
            </div>
            <div className="flex flex-wrap gap-4">
              {view.outcome !== "win" && <Link to="/formations" className="btn-stone">S'entraîner</Link>}
              <Link to="/arena" className="btn-attack">Nouveau combat</Link>
            </div>
          </section>
        )}
        {error && <p role="alert" className="mb-4 text-ember">Connexion à l'arène perdue, nouvel essai en cours… ({error})</p>}

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <section className="min-w-0">
            <p className="text-sm text-ember">{CATEGORY_INFO[challenge.category].label}, {TIER_LABEL[challenge.tier].toLowerCase()}</p>
            <h1 className="text-3xl">{challenge.title}</h1>
            <p className="my-4 text-lg leading-relaxed"><Prose>{challenge.prompt}</Prose></p>
            <Examples exercise={challenge} language={language} />
          </section>
          <Workbench
            exercise={challenge}
            language={language}
            draftKey={view.id}
            visibleTests={2}
            runLabel="Frapper"
            disabled={!!view.outcome}
            onReport={(r) => {
              if (r.passed <= best.current) return;
              best.current = r.passed;
              void act(backend.report(id, r.passed));
            }}
            toolbar={
              <>
                <LanguagePicker value={language} onChange={setLanguage} />
                {!view.outcome && (
                  <AlertDialog>
                    <AlertDialogTrigger className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><Flag className="h-4 w-4" aria-hidden="true" /> Abandonner</AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Abandonner le combat ?</AlertDialogTitle>
                        <AlertDialogDescription>Il comptera comme une défaite.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Continuer</AlertDialogCancel>
                        <AlertDialogAction onClick={() => void act(backend.forfeit(id))}>Abandonner</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </>
            }
          />
        </div>
      </div>
    </main>
  );
};

export default Battle;
