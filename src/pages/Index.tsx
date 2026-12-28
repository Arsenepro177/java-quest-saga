import { Swords, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Shield, SeriesBar } from "@/components/game/Shield";
import { Village } from "@/components/game/Village";
import { SEO } from "@/components/SEO";
import { useArena } from "@/hooks/arena-context";
import { APP_NAME, leagueFor, newProgress, TIER_LABEL, type Tier } from "@/lib/arena/rules";
import { training } from "@/lib/training";

const Index = () => {
  const { me, mode } = useArena();
  const progress = me ?? newProgress();

  return (
    <main>
      <SEO title={`${APP_NAME} : apprends à coder en combattant`} description="Formations JavaScript et Python du débutant au professionnel, et duels de code en direct." />

      <section className="relative isolate flex min-h-[calc(100svh-8rem)] flex-col overflow-hidden md:h-[calc(100svh-4rem)] md:min-h-[36rem]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,hsl(354_55%_17%),hsl(var(--background))_70%)]" />

        <div className="mx-auto flex w-full max-w-6xl items-start justify-between gap-4 px-4 pt-4">
          <div className="flex min-w-0 items-start gap-3">
            <Shield className="w-14"><span className="text-2xl text-white">{progress.level}</span></Shield>
            <div className="min-w-0">
              <p className="truncate font-display text-xl">{me?.name ?? "…"}</p>
              <SeriesBar progress={progress} />
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="flex items-center justify-end gap-2 font-display text-2xl text-trophy">
              <Trophy className="h-5 w-5" aria-label="Trophées" /> {progress.trophies}
            </p>
            <p className="text-sm text-muted-foreground">{leagueFor(progress.trophies).label}</p>
          </div>
        </div>

        <div className="relative min-h-80 flex-1">
          <Village level={progress.level} className="absolute inset-0 h-full w-full" />
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-4 pb-6">
          <div className="max-w-md">
            <h1 className="text-3xl md:text-4xl">Code plus vite que l'ennemi</h1>
            <p className="mt-1 text-muted-foreground">
              Un problème, deux guerriers. Le premier qui le résout en JavaScript ou en Python gagne.
              {mode === "guest" && <> <Link to="/auth" className="text-ember underline underline-offset-4">Connecte-toi</Link> pour affronter d'autres joueurs.</>}
            </p>
          </div>
          <Link to="/arena" className="btn-attack w-full px-10 py-4 text-2xl sm:w-auto"><Swords className="h-6 w-6" aria-hidden="true" /> Attaquer</Link>
        </div>
      </section>

      <section className="border-t bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl">Du premier « return » au métier de développeur</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Les formations te donnent les armes, les combats t'apprennent à t'en servir. La difficulté des deux monte par paliers.</p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {([1, 2, 3, 4] as Tier[]).map((tier) => (
              <li key={tier}>
                <div className="flex items-center gap-3">
                  <Shield tone="steel" className="w-9"><span className="text-white">{tier}</span></Shield>
                  <h3 className="font-display text-xl">{TIER_LABEL[tier]}</h3>
                </div>
                <ul className="mt-3 space-y-1 text-muted-foreground">
                  {training.filter((l) => l.tier === tier).map((l) => <li key={l.id}>{l.title}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <Link to="/formations" className="btn-stone mt-10">Commencer une formation</Link>
        </div>
      </section>
    </main>
  );
};

export default Index;
