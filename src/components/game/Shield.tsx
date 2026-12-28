import { Code2, Database, Plug, Route, ShieldCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CATEGORY_INFO, seriesForLevel, type Category, type Progress } from "@/lib/arena/rules";

export const CATEGORY_ICON: Record<Category, LucideIcon> = {
  bases: Code2,
  algo: Route,
  data: Database,
  api: Plug,
  pro: ShieldCheck,
};

const PATH = "M20 1 38 7v17c0 11-8 18-18 23C10 42 2 35 2 24V7Z";

interface ShieldProps {
  tone?: "red" | "steel" | "empty";
  className?: string;
  children?: ReactNode;
}

/** L'écu : porte le niveau, un domaine, ou un combat à gagner. */
export const Shield = ({ tone = "red", className, children }: ShieldProps) => (
  <span className={cn("relative inline-grid aspect-[5/6] w-10 shrink-0 place-items-center", className)}>
    <svg viewBox="0 0 40 48" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {tone === "empty" ? (
        <path d={PATH} fill="hsl(352 10% 12%)" stroke="hsl(352 8% 36%)" strokeWidth="1.5" strokeDasharray="3 3" />
      ) : (
        <>
          <path d={PATH} fill={tone === "red" ? "hsl(354 72% 28%)" : "hsl(215 7% 30%)"} stroke="hsl(215 10% 78%)" strokeWidth="2" />
          <path d="M20 5v37c8-4 14-10 14-19V10Z" fill={tone === "red" ? "hsl(356 74% 44%)" : "hsl(215 7% 40%)"} />
        </>
      )}
    </svg>
    <span className="relative -mt-[8%] grid place-items-center font-display leading-none">{children}</span>
  </span>
);

/** Barre de progression du niveau : un bouclier par combat précis à gagner. */
export const SeriesBar = ({ progress, labels = false }: { progress: Progress; labels?: boolean }) => {
  const series = seriesForLevel(progress.level);
  const left = [...progress.remaining];
  // Les combats restants occupent la fin de la barre ; les gagnés, le début.
  const slots = [...series]
    .reverse()
    .map((category) => {
      const i = left.indexOf(category);
      if (i >= 0) left.splice(i, 1);
      return { category, won: i < 0 };
    })
    .reverse()
    .sort((a, b) => Number(b.won) - Number(a.won));
  const won = slots.filter((s) => s.won).length;
  return (
    <div>
      <div
        role="progressbar"
        aria-label={`Série du niveau ${progress.level}`}
        aria-valuemin={0}
        aria-valuemax={slots.length}
        aria-valuenow={won}
        aria-valuetext={`${won} combats gagnés sur ${slots.length}`}
        className="flex flex-wrap gap-1.5"
      >
        {slots.map(({ category, won }, i) => {
          const Icon = CATEGORY_ICON[category];
          return (
            <span key={i} className="flex flex-col items-center gap-1" title={`${CATEGORY_INFO[category].label} : ${won ? "gagné" : "à gagner"}`}>
              <Shield tone={won ? "red" : "empty"} className={labels ? "w-12" : "w-7"}>
                <Icon className={cn(labels ? "h-5 w-5" : "h-3 w-3", won ? "text-white" : "text-muted-foreground")} aria-hidden="true" />
              </Shield>
              {labels && <span className="w-16 text-center text-xs leading-tight text-muted-foreground">{CATEGORY_INFO[category].label}</span>}
            </span>
          );
        })}
      </div>
    </div>
  );
};
