import { Link } from "react-router-dom";
import { sampleLessons } from "@/lib/sampleLessons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { BookOpen, Star, Timer, Trophy } from "lucide-react";

const Lessons = () => {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <SEO title="Java Lessons – Learn Programming with Adventure" description="Master Java programming through story-driven lessons. Each lesson teaches core concepts through engaging adventures and challenges." />
      
      <header className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold">📚 Learning Saga</h1>
        <p className="text-lg text-muted-foreground">
          Master Java through epic adventures. Each lesson unlocks new powers in your programming journey!
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {sampleLessons.map((lesson, index) => (
          <Card key={lesson.id} className="border-2 border-primary/20 transition-all hover:border-primary/40 hover:shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <BookOpen className="h-5 w-5" />
                  {lesson.title}
                </CardTitle>
                <Badge variant="outline" className="font-semibold">
                  <Star className="mr-1 h-3 w-3" />
                  {lesson.xp_reward} XP
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {lesson.story_text.slice(0, 120)}...
              </p>
              
              <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Timer className="h-3 w-3" />
                  ~15 min
                </div>
                <div className="flex items-center gap-1">
                  <Trophy className="h-3 w-3" />
                  Java Adventure
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-xs font-medium text-muted-foreground mb-2">What you'll master:</div>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs">
                    Programming Logic
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Problem Solving
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Java Syntax
                  </Badge>
                </div>
              </div>
              
              <Link to={`/lesson/${lesson.id}`}>
                <Button className="w-full" variant="hero">
                  Start Adventure
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
};

export default Lessons;
