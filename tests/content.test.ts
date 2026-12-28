import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { challenges } from "../src/lib/arena/challenges";
import { CATEGORIES, TIER_SECONDS, type Tier } from "../src/lib/arena/rules";
import { training } from "../src/lib/training";

describe("catalogue", () => {
  it("couvre chaque domaine à chaque palier, sans identifiant en double", () => {
    for (const category of CATEGORIES)
      for (const tier of [1, 2, 3, 4] as Tier[])
        expect(challenges.filter((c) => c.category === category && c.tier === tier).length, `${category}/${tier}`).toBeGreaterThanOrEqual(2);
    const ids = [...challenges, ...training].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("range les formations du débutant au professionnel", () => {
    const tiers = training.map((l) => l.tier);
    expect(tiers).toEqual([...tiers].sort());
  });

  it("a des résultats attendus confirmés par une solution de référence", () => {
    const out = execFileSync("python3", ["tests/solutions.py"], {
      input: JSON.stringify([...challenges, ...training]),
      encoding: "utf8",
    });
    expect(out.trim()).toBe("");
  });

  it("est identique au catalogue de la base de données", () => {
    const dir = "supabase/migrations/";
    const sql = readdirSync(dir).map((f) => readFileSync(dir + f, "utf8")).join("\n");
    const rows = [...sql.matchAll(/^\s+\('([\w-]+)', '(\w+)', (\d), (\d+), (\d+)\)/gm)].map((m) => m.slice(1).join());
    expect(rows.sort()).toEqual(
      challenges.map((c) => [c.id, c.category, c.tier, TIER_SECONDS[c.tier], c.tests.length].join()).sort(),
    );
  });
});
