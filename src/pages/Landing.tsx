import { Swords } from "lucide-react";
import { Link } from "react-router-dom";
import { DemoDuel } from "@/components/game/DemoDuel";
import { CATEGORY_ICON, SeriesBar, Shield } from "@/components/game/Shield";
import { Village } from "@/components/game/Village";
import { SEO } from "@/components/SEO";
import { useAuth } from "@/hooks/use-auth";
import { APP_NAME, CATEGORIES, CATEGORY_INFO, newProgress, seriesForLevel, TIER_LABEL, TIER_SECONDS, tierForLevel, type Tier } from "@/lib/arena/rules";
import { challenges } from "@/lib/arena/challenges";
import { training } from "@/lib/training";

const FAQ = [
  ["Do I need an account?", "No. You can take every lesson and fight the computer right away; your progress stays in your browser. Create an account to duel other players, appear on the leaderboard and keep your progress on any device."],
  ["What if nobody is online?", "Fight the computer. It plays by the same rules, it counts towards your level, and it gets faster as you improve."],
  ["Can a JavaScript player face a Python player?", "Yes. Every challenge works in both languages, and you can switch in the middle of a battle."],
  ["I have never written code. Where do I start?", "With the first lesson, Variables and functions. The beginner tier covers everything you need to win your first battles."],
  ["Is my code really executed?", "Yes, in your own browser, against real tests. If something breaks, you see the error and the line it came from."],
];

const Landing = () => {
  const { user } = useAuth();
  const example = { ...newProgress(), remaining: seriesForLevel(1).slice(1) };

  return (
    <main id="main">
      <SEO title={`${APP_NAME}: learn to code by winning battles`} description="Learn JavaScript and Python with hands-on lessons, then prove it in live code duels against players of your level." />

      <section className="relative isolate overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_50%,hsl(354_60%_18%),hsl(var(--background))_65%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[5fr_7fr] lg:py-0">
          <div>
            <h1 className="text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">Learn to code by winning battles</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Two players, one problem. The first to solve it in JavaScript or Python wins. Hands-on lessons take you from your first function to the skills professional teams expect.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to={user ? "/base" : "/arena"} className="btn-attack px-8 py-4 text-2xl"><Swords className="h-6 w-6" aria-hidden="true" /> {user ? "Go to my base" : "Fight now"}</Link>
              <Link to="/learn" className="btn-stone px-8 py-4 text-2xl">Start learning</Link>
            </div>
            {!user && <p className="mt-6 text-muted-foreground">No account needed to try. <Link to="/signup" className="text-foreground underline underline-offset-4 hover:text-ember">Create one</Link> to duel other players.</p>}
          </div>
          <Village level={9} className="w-full lg:scale-105" />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 lg:grid-cols-[3fr_2fr]">
        <DemoDuel />
        <div>
          <h2 className="text-4xl">Same problem, same clock</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The arena pairs you with someone online near your level. You both see the same challenge at the same moment, and you can watch your opponent's tests turn green while you type.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Pass every test first and the battle is yours. Nobody online? The computer is always ready.</p>
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl">One win is not a level</h2>
            <p className="mb-8 mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">Each level is a series of specific battles. Every category you conquer lights a shield. Light them all to level up, meet stronger opponents and see your base grow.</p>
            <SeriesBar progress={example} labels />
          </div>
          <table className="w-full self-center text-left">
            <caption className="sr-only">How battles get harder with your level</caption>
            <thead className="text-sm text-muted-foreground"><tr><th className="pb-3 font-medium">Level</th><th className="pb-3 font-medium">Difficulty</th><th className="pb-3 text-right font-medium">Shields</th><th className="pb-3 text-right font-medium">Battle time</th></tr></thead>
            <tbody className="divide-y border-y">
              {[1, 4, 7, 10].map((level) => (
                <tr key={level}>
                  <td className="py-3"><Shield tone="steel" className="w-9"><span className="text-white">{level}</span></Shield></td>
                  <td className="py-3 font-medium">{TIER_LABEL[tierForLevel(level)]}</td>
                  <td className="py-3 text-right font-display text-xl">{seriesForLevel(level).length}</td>
                  <td className="py-3 text-right font-display text-xl">{TIER_SECONDS[tierForLevel(level)] / 60} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl">Train before you fight</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{training.length} short lessons, each in JavaScript and Python: read the idea, study an example, then write code that has to pass real tests.</p>
        <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {([1, 2, 3, 4] as Tier[]).map((tier) => (
            <li key={tier}>
              <div className="flex items-center gap-3">
                <Shield className="w-9"><span className="text-white">{tier}</span></Shield>
                <h3 className="font-display text-2xl">{TIER_LABEL[tier]}</h3>
              </div>
              <ul className="mt-4 space-y-2 border-t pt-4 text-muted-foreground">
                {training.filter((l) => l.tier === tier).map((l) => <li key={l.id}>{l.title}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <Link to="/learn" className="btn-stone mt-10">See the lessons</Link>
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-4xl">What you will fight with</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{challenges.length} challenges in five categories, picked from what developers do at work: from summing a list to building a rate limiter.</p>
          </div>
          <ul className="divide-y border-y">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICON[category];
              return (
                <li key={category} className="flex items-center gap-5 py-4">
                  <Shield className="w-12"><Icon className="h-5 w-5 text-white" aria-hidden="true" /></Shield>
                  <div><h3 className="font-display text-2xl">{CATEGORY_INFO[category].label}</h3><p className="text-muted-foreground">{CATEGORY_INFO[category].description}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20">
        <h2 className="mb-6 text-4xl">Questions</h2>
        <div className="divide-y border-y">
          {FAQ.map(([question, answer]) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-medium outline-none hover:text-ember focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {question}<span className="font-display text-2xl text-ember transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t bg-[radial-gradient(ellipse_at_50%_120%,hsl(354_65%_24%),hsl(var(--background))_70%)]">
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h2 className="text-5xl">Your first battle takes four minutes</h2>
          <Link to="/arena" className="btn-attack mt-8 px-10 py-4 text-2xl"><Swords className="h-6 w-6" aria-hidden="true" /> Enter the arena</Link>
        </div>
      </section>
    </main>
  );
};

export default Landing;
