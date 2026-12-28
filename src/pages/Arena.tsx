import { Bot, Loader2, Swords, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, SeriesBar } from "@/components/game/Shield";
import { SEO } from "@/components/SEO";
import { useArena } from "@/hooks/arena-context";
import { APP_NAME, seriesForLevel, TIER_LABEL, TIER_SECONDS, tierForLevel } from "@/lib/arena/rules";

const POLL_MS = 2000;
/** After this long, the computer becomes the main suggestion. */
const PATIENCE_S = 20;

const Arena = () => {
  const { me, mode, error, backend, refresh } = useArena();
  const navigate = useNavigate();
  const [searching, setSearching] = useState(false);
  const [waited, setWaited] = useState(0);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const go = useRef(navigate);
  go.current = navigate;

  useEffect(() => void refresh(), [refresh]);

  useEffect(() => {
    if (!searching) return;
    let stopped = false;
    let timer: number;
    const start = Date.now();
    const tick = async () => {
      try {
        const battle = await backend.search();
        if (stopped) {
          // The search was cancelled during the call: do not stay in the queue.
          if (!battle) void backend.leave().catch(() => undefined);
          return;
        }
        if (battle) return go.current(`/battle/${battle}`);
        setProblem(null);
      } catch (e) {
        if (stopped) return;
        setProblem(e instanceof Error ? e.message : String(e));
      }
      setWaited(Math.floor((Date.now() - start) / 1000));
      timer = window.setTimeout(tick, POLL_MS);
    };
    setWaited(0);
    void tick();
    return () => {
      stopped = true;
      clearTimeout(timer);
      void backend.leave().catch(() => undefined);
    };
  }, [searching, backend]);

  const fightBot = async () => {
    setBusy(true);
    setSearching(false);
    try {
      navigate(`/battle/${await backend.startBot()}`);
    } catch (e) {
      setProblem(e instanceof Error ? e.message : String(e));
      setBusy(false);
    }
  };

  if (!me)
    return (
      <main id="main" className="grid min-h-[60vh] place-items-center px-4 text-center">
        {error ? (
          <div>
            <p>The arena is not responding: {error}</p>
            <button type="button" onClick={() => void refresh()} className="btn-stone mt-4">Try again</button>
          </div>
        ) : (
          <Loader2 className="h-8 w-8 animate-spin text-ember" aria-label="Loading" />
        )}
      </main>
    );

  const tier = tierForLevel(me.level);
  const left = me.remaining.length;
  const botButton = (
    <button type="button" onClick={fightBot} disabled={busy} className={(searching ? waited >= PATIENCE_S : mode !== "online") ? "btn-attack" : "btn-stone"}>
      <Bot className="h-5 w-5" aria-hidden="true" /> Fight the computer
    </button>
  );

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-10">
      <SEO title={`Arena | ${APP_NAME}`} description="Live code duels: the first to solve the problem wins." />

      <section className="flex flex-col items-center text-center">
        <Shield className="w-28"><span className="text-6xl text-white">{me.level}</span></Shield>
        <h1 className="mt-4 text-4xl">{searching ? "Looking for an opponent" : "Arena"}</h1>
        <p className="mt-1 text-muted-foreground">
          {TIER_LABEL[tier]} difficulty, {TIER_SECONDS[tier] / 60} minutes per battle
          {mode === "online" && <>, {me.online === 0 ? "no other player online" : me.online === 1 ? "1 other player online" : `${me.online} other players online`}</>}
        </p>

        {me.activeBattle && !searching ? (
          <div className="mt-8">
            <p className="mb-4">You have a battle in progress.</p>
            <Link to={`/battle/${me.activeBattle}`} className="btn-attack"><Swords className="h-5 w-5" aria-hidden="true" /> Resume battle</Link>
          </div>
        ) : searching ? (
          <div className="mt-8 flex flex-col items-center gap-5" aria-live="polite">
            <Loader2 className="h-10 w-10 animate-spin text-ember" aria-hidden="true" />
            <p className="max-w-sm text-muted-foreground">
              {waited < PATIENCE_S ? `Searching for a warrior around level ${me.level}…` : "Nobody at your level right now. The computer is ready if you are. We'll keep searching."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {botButton}
              <button type="button" onClick={() => setSearching(false)} className="px-4 py-2 text-muted-foreground underline underline-offset-4 hover:text-foreground">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {mode === "online" && (
              <button type="button" onClick={() => setSearching(true)} disabled={busy} className="btn-attack"><Swords className="h-5 w-5" aria-hidden="true" /> Find an opponent</button>
            )}
            {botButton}
            {mode === "guest" && <Link to="/login?next=/arena" className="btn-stone"><Swords className="h-5 w-5" aria-hidden="true" /> Sign in for a live duel</Link>}
          </div>
        )}
        {mode === "guest" && <p className="mt-5 max-w-md text-sm text-muted-foreground">Without an account, you fight the computer and your progress stays in this browser.</p>}
        {mode === "offline" && <p className="mt-5 max-w-md text-sm text-muted-foreground">Duels between players are not open on this server yet. Until then, your progress stays in this browser.</p>}
        {(problem || error) && <p role="alert" className="mt-5 text-ember">{problem ?? error}</p>}
      </section>

      <section className="mt-14 border-t pt-8">
        <h2 className="text-2xl">Level {me.level} series</h2>
        <p className="mb-5 mt-1 text-muted-foreground">
          Win {left} more of {seriesForLevel(me.level).length} shields to reach level {me.level + 1}. Only a victory in a missing category earns one.
        </p>
        <SeriesBar progress={me} labels />
        <dl className="mt-10 grid max-w-md grid-cols-[1fr_auto_auto] gap-x-8 gap-y-2">
          <dt className="col-start-1 flex items-center gap-2 text-muted-foreground"><Trophy className="h-4 w-4 text-trophy" aria-hidden="true" /> Trophies</dt>
          <dd className="text-right text-sm text-muted-foreground">Win</dd>
          <dd className="text-right text-sm text-muted-foreground">Loss</dd>
          <dt>Against a player</dt><dd className="text-right font-display text-xl text-win">+30</dd><dd className="text-right font-display text-xl text-ember">−10</dd>
          <dt>Against the computer</dt><dd className="text-right font-display text-xl text-win">+15</dd><dd className="text-right font-display text-xl text-ember">−5</dd>
        </dl>
      </section>
    </main>
  );
};

export default Arena;
