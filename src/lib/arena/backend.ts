import { supabase } from "@/integrations/supabase/client";
import { challengeById, challenges } from "./challenges";
import { applyResult, newProgress, tierForLevel, TIER_SECONDS, type Outcome, type Progress, type Reward } from "./rules";

export interface Me extends Progress {
  name: string;
  online: number;
  activeBattle: string | null;
}

/** Un combat vu par le joueur courant. Les dates sont en millisecondes. */
export interface BattleView {
  id: string;
  challengeId: string;
  isBot: boolean;
  startedAt: number;
  endsAt: number;
  /** Horloge de l'arbitre, pour corriger celle de l'appareil. */
  now: number;
  myPassed: number;
  opponentPassed: number;
  opponent: { name: string; level: number };
  outcome: Outcome | null;
  reward: Reward | null;
}

export interface RankRow {
  user_id: string;
  name: string;
  level: number;
  trophies: number;
  wins: number;
}

export interface ArenaBackend {
  me(): Promise<Me>;
  /** À rappeler régulièrement : retourne l'identifiant du combat une fois l'adversaire trouvé. */
  search(): Promise<string | null>;
  leave(): Promise<void>;
  startBot(): Promise<string>;
  battle(id: string): Promise<BattleView>;
  report(id: string, passed: number): Promise<BattleView>;
  forfeit(id: string): Promise<BattleView>;
  history(): Promise<BattleView[]>;
}

/** La migration `arena` n'est pas encore appliquée sur le projet Supabase. */
export class ArenaNotInstalled extends Error {}

type Rpc = (
  name: string,
  args?: Record<string, unknown>,
) => PromiseLike<{ data: unknown; error: { code?: string; message: string } | null }>;

async function rpc<T>(name: string, args?: Record<string, unknown>): Promise<T> {
  const { data, error } = await (supabase.rpc.bind(supabase) as unknown as Rpc)(name, args);
  if (error?.code === "PGRST202") throw new ArenaNotInstalled();
  if (error) throw new Error(error.message);
  return data as T;
}

/** Arbitrage par la base de données : combats entre joueurs et progression officielle. */
export const onlineBackend: ArenaBackend = {
  me: () => rpc("arena_me"),
  search: async () => (await rpc<{ battle: string | null }>("arena_search")).battle,
  leave: () => rpc("arena_leave"),
  startBot: () => rpc("arena_start_bot"),
  battle: (id) => rpc("arena_battle", { p_battle: id }),
  report: (id, passed) => rpc("arena_report", { p_battle: id, p_passed: passed }),
  forfeit: (id) => rpc("arena_forfeit", { p_battle: id }),
  history: () => rpc("arena_history"),
};

export const fetchRanking = () => rpc<RankRow[]>("arena_ranking");

// ───────────── Invités : tout reste dans ce navigateur, contre l'ordinateur ─────────────

interface LocalBattle extends BattleView {
  botFinishAt: number;
}
interface LocalState {
  progress: Progress;
  battles: LocalBattle[];
}

const STORAGE_KEY = "arena-guest";
const BOT_NAMES = ["Golem Nul", "Le Segfaulteur", "Ogre Binaire", "Baron Kernel", "Dame Récursion"];
const pickOne = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

const load = (): LocalState => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved) return saved;
  } catch {
    // Sauvegarde illisible : on repart de zéro.
  }
  return { progress: newProgress(), battles: [] };
};
const save = (s: LocalState) => localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, battles: s.battles.slice(0, 20) }));

function settle(s: LocalState, b: LocalBattle, outcome: Outcome) {
  const { progress, reward } = applyResult(s.progress, outcome, challengeById(b.challengeId)!.category, true);
  s.progress = progress;
  b.outcome = outcome;
  b.reward = reward;
}

/** Fait avancer l'ordinateur et clôt le combat s'il a fini ou si le temps est écoulé. */
function advance(s: LocalState, b: LocalBattle) {
  b.now = Date.now();
  if (b.outcome) return;
  const total = challengeById(b.challengeId)!.tests.length;
  const at = Math.min(b.now, b.endsAt);
  if (at >= b.botFinishAt) {
    b.opponentPassed = total;
    return settle(s, b, "loss");
  }
  const ratio = (at - b.startedAt) / (b.botFinishAt - b.startedAt);
  b.opponentPassed = Math.min(total - 1, Math.max(0, Math.floor(total * ratio)));
  if (b.now >= b.endsAt)
    settle(s, b, b.myPassed > b.opponentPassed ? "win" : b.myPassed < b.opponentPassed ? "loss" : "draw");
}

/** Lit l'état, avance le combat, applique `change`, puis sauvegarde. */
function withBattle(id: string, change?: (s: LocalState, b: LocalBattle) => void): BattleView {
  const s = load();
  const b = s.battles.find((x) => x.id === id);
  if (!b) throw new Error("Combat introuvable");
  advance(s, b);
  if (!b.outcome) change?.(s, b);
  save(s);
  return b;
}

export const guestBackend: ArenaBackend = {
  async me() {
    const s = load();
    s.battles.forEach((b) => advance(s, b));
    save(s);
    return { ...s.progress, name: "Invité", online: 0, activeBattle: s.battles.find((b) => !b.outcome)?.id ?? null };
  },
  search: async () => null,
  leave: async () => undefined,
  async startBot() {
    const active = (await this.me()).activeBattle;
    if (active) return active;
    const s = load();
    const { level, remaining } = s.progress;
    const tier = tierForLevel(level);
    const pool = challenges.filter((c) => c.tier === tier && remaining.includes(c.category));
    const seen = (cid: string) => s.battles.filter((b) => b.challengeId === cid).length;
    const least = Math.min(...pool.map((c) => seen(c.id)));
    const challenge = pickOne(pool.filter((c) => seen(c.id) === least));
    const now = Date.now();
    const startedAt = now + 4000;
    const duration = TIER_SECONDS[tier] * 1000;
    const battle: LocalBattle = {
      id: crypto.randomUUID(),
      challengeId: challenge.id,
      isBot: true,
      startedAt,
      endsAt: startedAt + duration,
      now,
      botFinishAt: startedAt + duration * (Math.max(0.35, 0.8 - 0.04 * level) + Math.random() * 0.4),
      myPassed: 0,
      opponentPassed: 0,
      opponent: { name: pickOne(BOT_NAMES), level },
      outcome: null,
      reward: null,
    };
    s.battles.unshift(battle);
    save(s);
    return battle.id;
  },
  battle: async (id) => withBattle(id),
  report: async (id, passed) =>
    withBattle(id, (s, b) => {
      if (b.now < b.startedAt) return;
      b.myPassed = Math.max(b.myPassed, passed);
      if (passed >= challengeById(b.challengeId)!.tests.length) settle(s, b, "win");
    }),
  forfeit: async (id) => withBattle(id, (s, b) => settle(s, b, "loss")),
  history: async () => load().battles.filter((b) => b.outcome),
};
