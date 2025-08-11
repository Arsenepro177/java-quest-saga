import { Link } from "react-router-dom";
import { sampleLessons } from "@/lib/sampleLessons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const Lessons = () => {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <SEO title="Lessons – Java Quest Saga" description="Browse story-driven Java lessons and start your quest." />
      <h1 className="mb-6 text-3xl font-bold">Lessons</h1>
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sampleLessons.map((l) => (
          <Card key={l.id} className="transition hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{l.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{l.story_text}</p>
              <div className="flex items-center justify-between text-sm">
                <span>{l.xp_reward} XP</span>
                <Button asChild size="sm"><Link to={`/lesson/${l.id}`}>Play</Link></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
};

export default Lessons;
