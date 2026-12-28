/**
 * Règles du jeu. Miroir exact des fonctions SQL `arena_*` de la migration :
 * tests/content.test.ts vérifie que le catalogue des deux côtés est identique.
 */
export const APP_NAME = "Clash of Devs";

export type Category = "bases" | "algo" | "data" | "api" | "pro";
export type Tier = 1 | 2 | 3 | 4;
export type Language = "javascript" | "python";

export const CATEGORIES: Category[] = ["bases", "algo", "data", "api", "pro"];

export const CATEGORY_INFO: Record<Category, { label: string; description: string }> = {
  bases: { label: "Bases", description: "Conditions, boucles, chaînes, listes" },
  algo: { label: "Algorithmes", description: "Recherche, parcours, optimisation" },
  data: { label: "Données & SI", description: "Jointures, agrégations, transactions" },
  api: { label: "API", description: "HTTP, routes, validation, résilience" },
  pro: { label: "Standards pro", description: "Sécurité, versions, journaux, droits" },
};

export const TIER_LABEL: Record<Tier, string> = {
  1: "Débutant",
  2: "Intermédiaire",
  3: "Avancé",
  4: "Professionnel",
};

export const LANGUAGE_LABEL: Record<Language, string> = {
  javascript: "JavaScript",
  python: "Python",
};

/** Durée d'un combat, en secondes, selon la difficulté. */
export const TIER_SECONDS: Record<Tier, number> = { 1: 240, 2: 360, 3: 480, 4: 600 };

export const tierForLevel = (level: number): Tier =>
  Math.min(4, 1 + Math.floor((level - 1) / 3)) as Tier;

/** Les combats précis à remporter pour franchir un niveau : un bouclier par combat. */
export const seriesForLevel = (level: number): Category[] =>
  Array.from({ length: Math.min(8, 2 + level) }, (_, i) => CATEGORIES[(i + level - 1) % 5]);

export type Outcome = "win" | "loss" | "draw";

export const trophyDelta = (outcome: Outcome, isBot: boolean) => {
  if (outcome === "draw") return 0;
  if (outcome === "win") return isBot ? 15 : 30;
  return isBot ? -5 : -10;
};

export const LEAGUES = [
  { min: 0, label: "Bouclier de bois" },
  { min: 100, label: "Bouclier de fer" },
  { min: 300, label: "Bouclier d'acier" },
  { min: 700, label: "Bouclier de rubis" },
  { min: 1500, label: "Bouclier d'obsidienne" },
];

export const leagueFor = (trophies: number) =>
  [...LEAGUES].reverse().find((l) => trophies >= l.min) ?? LEAGUES[0];

export interface Progress {
  level: number;
  trophies: number;
  /** Domaines des combats encore à gagner à ce niveau. */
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
