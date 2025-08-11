import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const Index = () => {
  return (
    <main className="min-h-screen gradient-hero">
      <SEO title="Java Quest Saga – Learn Java with Story Quests" description="Story-driven Java lessons with instant feedback. Practice in your browser and level up with XP." />
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="mb-4 text-5xl font-extrabold tracking-tight">Embark on your Java Quest</h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Learn Java through bite-sized, story-driven quests. Code in-browser, get instant feedback, and earn XP.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button asChild variant="hero" size="lg"><Link to="/lessons">Start Learning</Link></Button>
          <Button asChild variant="subtle" size="lg"><Link to="/leaderboard">View Leaderboard</Link></Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
