/**
 * Game rules. Exact mirror of the `arena_*` SQL functions in the migrations;
 * tests/content.test.ts checks that both sides share the same catalogue.
 */
export const APP_NAME = "Clash of Devs";

export type Category = "bases" | "algo" | "data" | "api" | "pro";
export type Tier = 1 | 2 | 3 | 4;
export type Language = "javascript" | "python";

export const CATEGORIES: Category[] = ["bases", "algo", "data", "api", "pro"];

export const CATEGORY_INFO: Record<Category, { label: string; description: string }> = {
  bases: { label: "Fundamentals", description: "Conditions, loops, text and lists" },
  algo: { label: "Algorithms", description: "Searching, traversal and optimization" },
  data: { label: "Data systems", description: "Joins, aggregation and transactions" },
  api: { label: "APIs", description: "HTTP, routing, validation and retries" },
  pro: { label: "Pro standards", description: "Security, versioning, logs and access" },
};

export const TIER_LABEL: Record<Tier, string> = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
  4: "Professional",
};

export const LANGUAGE_LABEL: Record<Language, string> = {
  javascript: "JavaScript",
  python: "Python",
};

/** Length of a battle in seconds, by difficulty. */
export const TIER_SECONDS: Record<Tier, number> = { 1: 240, 2: 360, 3: 480, 4: 600 };

export const tierForLevel = (level: number): Tier =>
  Math.min(4, 1 + Math.floor((level - 1) / 3)) as Tier;

/** The specific battles to win in order to level up: one shield per battle. */
export const seriesForLevel = (level: number): Category[] =>
  Array.from({ length: Math.min(8, 2 + level) }, (_, i) => CATEGORIES[(i + level - 1) % 5]);

export type Outcome = "win" | "loss" | "draw";

export const trophyDelta = (outcome: Outcome, isBot: boolean) => {
  if (outcome === "draw") return 0;
  if (outcome === "win") return isBot ? 15 : 30;
  return isBot ? -5 : -10;
};

export const LEAGUES = [
  { min: 0, label: "Wooden Shield" },
  { min: 100, label: "Iron Shield" },
  { min: 300, label: "Steel Shield" },
  { min: 700, label: "Ruby Shield" },
  { min: 1500, label: "Obsidian Shield" },
];

export const leagueFor = (trophies: number) =>
  [...LEAGUES].reverse().find((l) => trophies >= l.min) ?? LEAGUES[0];

export interface Progress {
  level: number;
  trophies: number;
  /** Categories of the battles still to win at this level. */
  remaining: Category[];
  wins: number;
  losses: number;
  draws: number;
}

export const newProgress = (): Progress => ({
  level: 1,
  trophies: 0,
  remaining: seriesForLevel(1),
  wins: 0,
  losses: 0,
  draws: 0,
});

export interface Reward {
  delta: number;
  shield: boolean;
  levelUp: boolean;
}

export function applyResult(
  p: Progress,
  outcome: Outcome,
  category: Category,
  isBot: boolean,
): { progress: Progress; reward: Reward } {
  const trophies = Math.max(0, p.trophies + trophyDelta(outcome, isBot));
  const next: Progress = { ...p, trophies, remaining: [...p.remaining] };
  let shield = false;
  let levelUp = false;
  if (outcome === "win") {
    next.wins++;
    const i = next.remaining.indexOf(category);
    if (i >= 0) {
      shield = true;
      next.remaining.splice(i, 1);
      if (next.remaining.length === 0) {
        levelUp = true;
        next.level++;
        next.remaining = seriesForLevel(next.level);
      }
    }
  } else if (outcome === "loss") next.losses++;
  else next.draws++;
  return { progress: next, reward: { delta: trophies - p.trophies, shield, levelUp } };
}
