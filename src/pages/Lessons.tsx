import { expandedLessons } from "@/lib/expandedLessons";
import { sampleQuests } from "@/lib/sampleQuests";
import { SEO } from "@/components/SEO";
import { GameLayout } from "@/components/GameLayout";
import { GameCard } from "@/components/GameCard";
import { CharacterCollection } from "@/components/CharacterCollection";
import { BattleArena } from "@/components/BattleArena";
import { Link } from "react-router-dom";
import { Trophy, Code, Target } from "lucide-react";

const Lessons = () => {
  // Simulate completed lessons for demo
  const completedLessons = new Set(["L1", "L2"]);
  
  const getBossQuest = (afterLesson: string) => {
    return sampleQuests.find(quest => quest.unlocked_after_lesson === afterLesson);
  };

  return (
    <GameLayout>
      <SEO title="Java Quest - Course Content" description="Learn Java programming through immersive coding adventures and boss battles." />
      
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold text-primary-foreground">Course Content</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          15 comprehensive lessons - Master Java programming from basics to advanced algorithms
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {expandedLessons.map((lesson, index) => {
          const isCompleted = completedLessons.has(lesson.id);
          const bossQuest = getBossQuest(lesson.id);
          const progressPercent = isCompleted ? 100 : 0;
          
          return (
            <div key={lesson.id} className="space-y-6">
              {/* Main Lesson Card */}
              <GameCard
                title={lesson.title}
                description={lesson.story_text}
                progress={progressPercent}
                xpReward={lesson.xp_reward}
                timeEstimate={`~${lesson.estimated_time} min`}
                difficulty={lesson.difficulty === 'beginner' ? 'easy' : 
                          lesson.difficulty === 'intermediate' ? 'medium' :
                          lesson.difficulty === 'advanced' ? 'hard' : 'easy'}
                isCompleted={isCompleted}
                onStart={() => window.location.href = `/lesson/${lesson.id}`}
              >
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                    <Code className="h-3 w-3" />
                    {lesson.concept}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
                    <Target className="h-3 w-3" />
                    Lesson {index + 1}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                    lesson.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                    lesson.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    lesson.difficulty === 'advanced' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {lesson.difficulty.charAt(0).toUpperCase() + lesson.difficulty.slice(1)}
                  </span>
                </div>
              </GameCard>

              {/* Boss Quest Card (if exists) */}
              {bossQuest && (
                <div className="ml-8 border-l-4 border-purple-500/50 pl-6">
                  <GameCard
                    title={`👹 ${bossQuest.title}`}
                    description={bossQuest.story_text}
                    xpReward={bossQuest.xp_reward}
                    timeEstimate="~30 min"
                    difficulty="boss"
                    isLocked={!isCompleted}
                    onStart={() => window.location.href = `/quest/${bossQuest.id}`}
                  >
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-red-400">⚔️ BOSS BATTLE</div>
                      <div className="flex flex-wrap gap-1">
                        {bossQuest.concepts_used.map(concept => (
                          <span key={concept} className="px-2 py-1 rounded-full text-xs bg-purple-500/20 text-purple-400 border border-purple-500/30">
                            {concept}
                          </span>
                        ))}
                      </div>
                      {!isCompleted && (
                        <div className="text-xs text-muted-foreground">
                          Complete {lesson.title} to unlock this boss battle
                        </div>
                      )}
                    </div>
                  </GameCard>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Character Collection Section */}
      <div className="mt-16">
        <CharacterCollection />
      </div>

      {/* Battle Arena Demo */}
      <div className="mt-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary-foreground mb-2">Battle Arena</h2>
          <p className="text-muted-foreground">Experience epic coding battles in our interactive arena</p>
        </div>
        <BattleArena />
      </div>
    </GameLayout>
  );
};

export default Lessons;