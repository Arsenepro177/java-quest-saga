import { Link } from "react-router-dom";
import { sampleQuests } from "@/lib/sampleQuests";
import { expandedLessons } from "@/lib/expandedLessons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { Sword, Shield, Zap, Crown, Lock, CheckCircle } from "lucide-react";

const getDifficultyIcon = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return <Shield className="h-4 w-4" />;
    case 'medium': return <Sword className="h-4 w-4" />;
    case 'hard': return <Zap className="h-4 w-4" />;
    case 'boss': return <Crown className="h-4 w-4" />;
    default: return <Shield className="h-4 w-4" />;
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return "bg-green-500";
    case 'medium': return "bg-yellow-500";
    case 'hard': return "bg-orange-500";
    case 'boss': return "bg-red-500";
    default: return "bg-gray-500";
  }
};

const Quests = () => {
  // For demo purposes, assume all lessons are completed
  // In a real app, this would come from user progress data
  const completedLessons = new Set(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']);
  const completedQuests = new Set(['Q1', 'Q2']); // Demo: some quests completed

  const isQuestUnlocked = (quest: typeof sampleQuests[0]) => {
    return completedLessons.has(quest.unlocked_after_lesson);
  };

  const getRequiredLesson = (lessonId: string) => {
    return expandedLessons.find(l => l.id === lessonId);
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10">
      <SEO title="Epic Quests – Java Quest Saga" description="Take on challenging quests that combine concepts from multiple lessons. Earn bonus XP and prove your mastery!" />
      
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          ⚔️ Epic Quest Challenges
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Test your mastery with challenging quests that combine concepts from multiple lessons. 
          Each quest unlocks after completing its prerequisite lesson and offers bonus XP rewards!
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {sampleQuests.map((quest) => {
          const isUnlocked = isQuestUnlocked(quest);
          const isCompleted = completedQuests.has(quest.id);
          const requiredLesson = getRequiredLesson(quest.unlocked_after_lesson);

          return (
            <Card 
              key={quest.id} 
              className={`transition-all hover:shadow-lg ${
                isCompleted ? 'border-green-500 bg-green-50/50 dark:bg-green-950/10' :
                isUnlocked ? 'border-primary/20 hover:border-primary/40' : 
                'border-gray-300 bg-gray-50/50 dark:bg-gray-950/20 opacity-75'
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className={`text-lg ${!isUnlocked ? 'text-muted-foreground' : ''}`}>
                        {quest.title}
                      </CardTitle>
                      {isCompleted && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {!isUnlocked && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className={`${getDifficultyColor(quest.difficulty)} text-white`}>
                        {getDifficultyIcon(quest.difficulty)}
                        <span className="ml-1 capitalize">{quest.difficulty}</span>
                      </Badge>
                      <Badge variant="outline" className="font-bold text-yellow-600">
                        {quest.xp_reward} XP
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className={`mb-4 line-clamp-3 text-sm ${!isUnlocked ? 'text-muted-foreground' : ''}`}>
                  {quest.story_text}
                </p>
                
                <div className="space-y-3 mb-4">
                  <div className="text-xs">
                    <span className="font-medium">Concepts Combined:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {quest.concepts_used.map((concept, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Unlocks after:</span> {requiredLesson?.title || quest.unlocked_after_lesson}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  {isUnlocked ? (
                    <Button asChild size="sm" variant={isCompleted ? "outline" : "hero"}>
                      <Link to={`/quest/${quest.id}`}>
                        {isCompleted ? "🏆 Replay Quest" : "⚔️ Start Quest"}
                      </Link>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      <Lock className="h-3 w-3 mr-1" />
                      Complete {quest.unlocked_after_lesson} First
                    </Button>
                  )}
                  
                  <div className="text-right text-xs text-muted-foreground">
                    {quest.tests.length} test{quest.tests.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      <div className="mt-12 text-center">
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Sword className="h-5 w-5" />
              Quest Mastery Path
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Quests unlock progressively as you complete lessons. Each quest combines concepts from previous lessons 
              and offers bonus XP rewards for true mastery!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center justify-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Easy: +100-125 XP</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Sword className="h-4 w-4 text-yellow-500" />
                <span>Medium: +150-175 XP</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Zap className="h-4 w-4 text-orange-500" />
                <span>Hard: +200 XP</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Crown className="h-4 w-4 text-red-500" />
                <span>Boss: +250 XP</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Quests;