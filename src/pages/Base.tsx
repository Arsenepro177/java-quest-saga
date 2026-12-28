import { GraduationCap, Swords, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Shield, SeriesBar } from "@/components/game/Shield";
import { Village } from "@/components/game/Village";
import { SEO } from "@/components/SEO";
import { useArena } from "@/hooks/arena-context";
import { useLanguage } from "@/hooks/use-language";
import { lessonKey, useTraining } from "@/hooks/use-training";
import { APP_NAME, leagueFor, newProgress } from "@/lib/arena/rules";
import { training } from "@/lib/training";

/** The player's home: status, the village, and what to do next. */
const Base = () => {
  const { me, mode } = useArena();
  const [language] = useLanguage();
  const { done } = useTraining();
  const progress = me ?? newProgress();
  const nextLesson = training.find((l) => !done.has(lessonKey(language, l.id)));

  return (
    <main id="main" className="relative isolate flex min-h-[calc(100svh-8rem)] flex-col overflow-hidden md:h-[calc(100svh-4rem)] md:min-h-[36rem]">
      <SEO title={`My base | ${APP_NAME}`} description="Your level, your series and your next battle." />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,hsl(354_55%_17%),hsl(var(--background))_70%)]" />

      <div className="mx-auto flex w-full max-w-6xl items-start justify-between gap-4 px-4 pt-4">
        <div className="flex min-w-0 items-start gap-3">
          <Shield className="w-14"><span className="text-2xl text-white">{progress.level}</span></Shield>
          <div className="min-w-0">
            <h1 className="truncate text-2xl leading-tight">{me?.name ?? "…"}</h1>
            <SeriesBar progress={progress} />
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="flex items-center justify-end gap-2 font-display text-2xl text-trophy"><Trophy className="h-5 w-5" aria-label="Trophies" /> {progress.trophies}</p>
          <p className="text-sm text-muted-foreground">{leagueFor(progress.trophies).label}</p>
        </div>
      </div>

      <div className="relative min-h-80 flex-1">
        <Village level={progress.level} className="absolute inset-0 h-full w-full" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-4 pb-6">
        <p className="max-w-sm text-muted-foreground">
          {mode === "guest" ? (
            <>You are playing as a guest. <Link to="/signup" className="text-foreground underline underline-offset-4 hover:text-ember">Create an account</Link> to duel other players and keep your progress.</>
          ) : me?.name.startsWith("Warrior-") ? (
            <>Other players see you as {me.name}. <Link to="/profile" className="text-foreground underline underline-offset-4 hover:text-ember">Choose your warrior name</Link>.</>
          ) : (
            <>{progress.remaining.length} more {progress.remaining.length === 1 ? "shield" : "shields"} to reach level {progress.level + 1}.</>
          )}
        </p>
        <div className="flex w-full flex-wrap gap-4 sm:w-auto">
          {nextLesson && <Link to={`/learn/${language}/${nextLesson.id}`} className="btn-stone flex-1 whitespace-nowrap py-4 sm:flex-none"><GraduationCap className="h-5 w-5" aria-hidden="true" /> Next: {nextLesson.title}</Link>}
          <Link to="/arena" className="btn-attack flex-1 px-10 py-4 text-2xl sm:flex-none"><Swords className="h-6 w-6" aria-hidden="true" /> Attack</Link>
        </div>
      </div>
    </main>
  );
};

export default Base;
