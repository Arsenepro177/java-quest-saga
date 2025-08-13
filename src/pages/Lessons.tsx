import { Link } from "react-router-dom";
import { sampleLessons } from "@/lib/sampleLessons";
import { sampleQuests } from "@/lib/sampleQuests";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { ArrowRight, Sword } from "lucide-react";

const Lessons = () => {
  // For demo purposes, assume some lessons are completed
  const completedLessons = new Set(['L1', 'L2', 'L3']);
  
  const getUnlockedQuest = (lessonId: string) => {
    return sampleQuests.find(quest => quest.unlocked_after_lesson === lessonId);
  };
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <SEO title="Lessons – Java Quest Saga" description="Browse story-driven Java lessons and start your quest." />
      
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          📚 Learning Adventures
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Master Java through epic story-driven lessons. Complete each lesson to unlock challenging quests 
          that test your combined knowledge!
        </p>
      </div>
      
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sampleLessons.map((lesson) => {
          const isCompleted = completedLessons.has(lesson.id);
          const unlockedQuest = getUnlockedQuest(lesson.id);
          
          return (
            <div key={lesson.id} className="space-y-3">
              <Card className={`transition hover:shadow-md ${isCompleted ? 'border-green-500 bg-green-50/50 dark:bg-green-950/10' : ''}`}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {lesson.title}
                    {isCompleted && <Badge variant="outline" className="text-green-600 border-green-600">✓ Complete</Badge>}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{lesson.story_text}</p>
                  <div className="flex items-center justify-between text-sm">
                    <Badge variant="outline" className="font-bold text-blue-600">
                      {lesson.xp_reward} XP
                    </Badge>
                    <Button asChild size="sm" variant={isCompleted ? "outline" : "default"}>
                      <Link to={`/lesson/${lesson.id}`}>
                        {isCompleted ? "📖 Review" : "🚀 Start"}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Show unlocked quest after completed lesson */}
              {isCompleted && unlockedQuest && (
                <Card className="border-2 border-dashed border-primary/30 bg-primary/5">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Sword className="h-5 w-5 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium text-sm">Quest Unlocked!</div>
                        <div className="text-xs text-muted-foreground">{unlockedQuest.title}</div>
                      </div>
                      <Button asChild size="sm" variant="hero">
                        <Link to={`/quest/${unlockedQuest.id}`} className="flex items-center gap-1">
                          Take Quest <ArrowRight className="h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          );
        ))}
      </section>
      
      <div className="mt-12 text-center">
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Sword className="h-5 w-5" />
              Ready for More Challenge?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Complete lessons to unlock epic quests that combine multiple concepts and offer bonus XP rewards!
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/quests" className="flex items-center gap-2">
                ⚔️ View All Quests <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Lessons;
