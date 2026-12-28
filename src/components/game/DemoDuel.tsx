import { useEffect, useState } from "react";
import { Shield } from "./Shield";
import { cn } from "@/lib/utils";

const TICK_MS = 50;
const TESTS = 4;

/** `start` and `speed` are in ticks and characters per tick; `passes` are the ticks at which tests turn green. */
const FIGHTERS = [
  {
    name: "Ada", language: "JavaScript", tone: "red", start: 10, speed: 0.55, passes: [112, 114, 116, 118],
    code: "function solution(ids) {\n  return [...new Set(ids)];\n}",
  },
  {
    name: "Linus", language: "Python", tone: "steel", start: 4, speed: 0.95, passes: [70, 72, Infinity, Infinity],
    code: "def solution(ids):\n    seen = []\n    for x in ids:\n        if x not in seen:\n            seen.append(x)\n    return seen",
  },
] as const;
const WIN_AT = 122;
const LOOP_AT = 210;

/** A scripted replay of a duel, for the landing page. */
export const DemoDuel = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setTick(WIN_AT);
    const timer = setInterval(() => document.visibilityState === "visible" && setTick((n) => (n + 1) % LOOP_AT), TICK_MS);
    return () => clearInterval(timer);
  }, []);
  const over = tick >= WIN_AT;
  const seconds = 240 - Math.floor(Math.min(tick, WIN_AT) / 1.6);

  return (
    <div role="img" aria-label="Example duel: Ada, coding in JavaScript, passes all four tests before Linus, coding in Python, and wins." className="overflow-hidden rounded-md border bg-card">
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-4 border-b px-4 py-3">
          <p className="text-sm text-muted-foreground sm:text-base">Example battle: remove the duplicates from <code className="font-mono text-foreground">ids</code></p>
          <p className="font-display text-2xl tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</p>
        </div>
        <div className="grid sm:grid-cols-2">
          {FIGHTERS.map((f, i) => {
            const typed = Math.max(0, Math.floor((Math.min(tick, WIN_AT) - f.start) * f.speed));
            const passed = f.passes.filter((p) => tick >= p).length;
            return (
              <div key={f.name} className={cn("p-4", i === 1 && "border-t sm:border-l sm:border-t-0")}>
                <div className="flex items-center gap-3">
                  <Shield tone={f.tone} className="w-9"><span className="text-white">1</span></Shield>
                  <div className="flex-1">
                    <p className="flex justify-between"><span className="font-display text-lg">{f.name}</span><span className="text-sm text-muted-foreground">{f.language}</span></p>
                    <div className="mt-1 flex gap-1">
                      {Array.from({ length: TESTS }, (_, n) => <span key={n} className={cn("h-2 flex-1 rounded-sm", n < passed ? (i ? "bg-steel" : "bg-primary") : "bg-secondary")} />)}
                    </div>
                  </div>
                </div>
                <pre className="mt-4 h-40 overflow-hidden font-mono text-[13px] leading-relaxed">{f.code.slice(0, typed)}{!over && <span className="text-ember">▍</span>}</pre>
                <p className={cn("font-display text-2xl transition-opacity", over ? "opacity-100" : "opacity-0", i ? "text-muted-foreground" : "text-ember")}>{i ? "Defeat" : "Victory, +30 trophies"}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
