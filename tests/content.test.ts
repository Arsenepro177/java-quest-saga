import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { challenges, LEGACY_IDS } from "../src/lib/arena/challenges";
import { CATEGORIES, TIER_SECONDS, type Tier } from "../src/lib/arena/rules";
import { training } from "../src/lib/training";

describe("catalogue", () => {
  it("covers every category at every tier, without duplicate ids", () => {
    for (const category of CATEGORIES)
      for (const tier of [1, 2, 3, 4] as Tier[])
        expect(challenges.filter((c) => c.category === category && c.tier === tier).length, `${category}/${tier}`).toBeGreaterThanOrEqual(2);
    const ids = [...challenges, ...training].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("orders lessons from beginner to professional", () => {
    const tiers = training.map((l) => l.tier);
    expect(tiers).toEqual([...tiers].sort());
  });

  it("has expected results confirmed by a reference solution", () => {
    const out = execFileSync("python3", ["tests/solutions.py"], {
      input: JSON.stringify([...challenges, ...training]),
      encoding: "utf8",
    });
    expect(out.trim()).toBe("");
  });

  it("matches the database catalogue", () => {
    const dir = "supabase/migrations/";
    const sql = readdirSync(dir).map((f) => readFileSync(dir + f, "utf8")).join("\n");
    const renames = new Map([...sql.matchAll(/^\s+\('([\w-]+)', '([\w-]+)'\)/gm)].map((m) => [m[1], m[2]]));
    expect(Object.fromEntries(renames)).toEqual(LEGACY_IDS);
    const rows = [...sql.matchAll(/^\s+\('([\w-]+)', '(\w+)', (\d), (\d+), (\d+)\)/gm)].map((m) =>
      [renames.get(m[1]) ?? m[1], ...m.slice(2)].join(),
    );
    expect(rows.sort()).toEqual(
      challenges.map((c) => [c.id, c.category, c.tier, TIER_SECONDS[c.tier], c.tests.length].join()).sort(),
    );
  });
});
