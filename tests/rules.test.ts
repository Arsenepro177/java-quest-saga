import { describe, expect, it } from "vitest";
import { applyResult, newProgress, seriesForLevel, tierForLevel } from "../src/lib/arena/rules";
import { sameValue } from "../src/lib/runner";

describe("progression", () => {
  it("ne fait monter de niveau qu'à la fin de la série", () => {
    let progress = newProgress();
    const series = [...progress.remaining];
    series.forEach((category, i) => {
      const r = applyResult(progress, "win", category, true);
      expect(r.reward).toEqual({ delta: 15, shield: true, levelUp: i === series.length - 1 });
      progress = r.progress;
    });
    expect(progress.level).toBe(2);
    expect(progress.remaining).toEqual(seriesForLevel(2));
  });

  it("ne donne pas de bouclier pour une défaite ou un domaine déjà gagné", () => {
    const p = newProgress();
    expect(applyResult(p, "loss", "bases", false).reward).toEqual({ delta: 0, shield: false, levelUp: false });
    expect(applyResult(p, "win", "pro", false).reward).toEqual({ delta: 30, shield: false, levelUp: false });
  });

  it("allonge les séries et durcit les défis avec le niveau", () => {
    expect([1, 2, 6, 20].map((l) => seriesForLevel(l).length)).toEqual([3, 4, 8, 8]);
    expect([1, 3, 4, 7, 10, 50].map(tierForLevel)).toEqual([1, 1, 2, 3, 4, 4]);
  });
});

describe("comparaison des résultats", () => {
  it("compare en profondeur, sans confondre les types", () => {
    expect(sameValue({ a: [1, 2], b: null }, { b: null, a: [1, 2] })).toBe(true);
    expect(sameValue(0.1 + 0.2, 0.3)).toBe(true);
    expect(sameValue([1, 2], [2, 1])).toBe(false);
    expect(sameValue(true, 1)).toBe(false);
    expect(sameValue(null, {})).toBe(false);
    expect(sameValue([], {})).toBe(false);
  });
});
