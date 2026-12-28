import { Check, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Shield } from "@/components/game/Shield";
import { LanguagePicker } from "@/components/game/Workbench";
import { SEO } from "@/components/SEO";
import { useLanguage } from "@/hooks/use-language";
import { lessonKey, useTraining } from "@/hooks/use-training";
import { APP_NAME, LANGUAGE_LABEL, TIER_LABEL, type Tier } from "@/lib/arena/rules";
import { training } from "@/lib/training";

const Learn = () => {
  const [language, setLanguage] = useLanguage();
  const { done, isUnlocked } = useTraining();
  const count = training.filter((l) => done.has(lessonKey(language, l.id))).length;

  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-10">
      <SEO title={`Training | ${APP_NAME}`} description="Sixteen hands-on lessons in JavaScript and Python, from beginner to professional." />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl">Training</h1>
          <p className="mt-1 text-muted-foreground">{count} of {training.length} {LANGUAGE_LABEL[language]} lessons completed</p>
        </div>
        <LanguagePicker value={language} onChange={setLanguage} />
      </div>

      {([1, 2, 3, 4] as Tier[]).map((tier) => {
        const open = isUnlocked(language, tier);
        return (
          <section key={tier} className="mt-10">
            <div className="flex items-center gap-3">
              <Shield tone={open ? "red" : "empty"} className="w-10">
                {open ? <span className="text-lg text-white">{tier}</span> : <Lock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />}
              </Shield>
              <div>
                <h2 className="text-2xl">{TIER_LABEL[tier]}</h2>
                {!open && <p className="text-sm text-muted-foreground">Complete the {TIER_LABEL[(tier - 1) as Tier].toLowerCase()} tier to unlock</p>}
              </div>
            </div>
            <ul className="mt-4 divide-y rounded-md border bg-card">
              {training.filter((l) => l.tier === tier).map((l) => {
                const finished = done.has(lessonKey(language, l.id));
                const row = (
                  <>
                    <span>{l.title}</span>
                    {finished && <span className="flex items-center gap-1 text-sm text-win"><Check className="h-4 w-4" aria-hidden="true" /> Completed</span>}
                  </>
                );
                return (
                  <li key={l.id}>
                    {open ? (
                      <Link to={`/learn/${language}/${l.id}`} className="flex items-center justify-between gap-4 px-4 py-3.5 font-medium outline-none hover:bg-accent focus-visible:bg-accent">{row}</Link>
                    ) : (
                      <span className="flex items-center justify-between gap-4 px-4 py-3.5 text-muted-foreground">{row}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <p className="mt-10 text-sm text-muted-foreground">
        The original Java lessons are still available in the <Link to="/archive" className="underline underline-offset-4 hover:text-foreground">archive</Link>.
      </p>
    </main>
  );
};

export default Learn;
