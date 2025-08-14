import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { sampleQuests } from "@/lib/sampleQuests";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { Sword, Shield, Zap, Crown } from "lucide-react";

const fakeEvaluateQuest = (questId: string, code: string) => {
  // Enhanced heuristic grading for quests
  const quest = sampleQuests.find((x) => x.id === questId)!;
  const rules: Record<string, (code: string) => boolean> = {
    BOSS1: (c) => c.includes("positive") && c.includes("Sum:") && c.includes("Vowels:"),
    BOSS2: (c) => c.includes("Sorted:") && c.includes("Second largest:") && c.includes("Factorial:"),
    Q1: (c) => c.includes("for") && c.includes("Welcome to the guild") && c.includes("adventurer #"),
    Q2: (c) => c.includes("% 2") && c.includes("Blue crystals") && c.includes("Red crystals"),
    Q3: (c) => c.includes("Bridge") && c.includes("gold") && c.includes("Total journey cost"),
    Q4: (c) => c.includes("Chest") && c.includes("Min=") && c.includes("Max=") && c.includes("Sum="),
    Q5: (c) => c.includes("Palindromes found") && c.includes("Longest palindrome"),
    Q6: (c) => c.includes("Range") && c.includes("Total of all ranges"),
  };
  
  const pass = rules[questId]?.(code) ?? false;
  return {
    status: pass ? "passed" : "failed",
    tests_passed: pass ? quest.tests.length : Math.max(0, Math.floor(quest.tests.length / 2)),
    tests_total: quest.tests.length,
    hint: pass ? undefined : quest.hints[0],
    awarded_xp: pass ? quest.xp_reward : 0,
  };
};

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

const Quest = () => {
  const { id } = useParams();
  const quest = useMemo(() => sampleQuests.find((q) => q.id === id), [id]);
  const [code, setCode] = useState(quest?.starter_code || "");
  const [result, setResult] = useState<ReturnType<typeof fakeEvaluateQuest> | null>(null);

  if (!quest) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p>Quest not found. <Link to="/quests" className="underline">Back to quests</Link></p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <SEO title={`${quest.title} – Java Quest Saga`} description={quest.story_text.slice(0, 150)} />
      
      <div className="mb-6">
        <Link to="/quests" className="text-sm text-muted-foreground hover:underline">
          ← Back to Quests
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className={`border-2 ${quest.difficulty === 'boss' ? 'border-red-500 bg-red-950/10' : 'border-primary/20'}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className={`text-xl ${quest.difficulty === 'boss' ? 'text-red-400' : ''}`}>{quest.title}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge className={`${getDifficultyColor(quest.difficulty)} text-white ${quest.difficulty === 'boss' ? 'animate-pulse' : ''}`}>
                  {getDifficultyIcon(quest.difficulty)}
                  <span className="ml-1 capitalize">{quest.difficulty}</span>
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <article className="prose prose-stone max-w-none dark:prose-invert mb-6">
              <p className="text-base leading-relaxed">{quest.story_text}</p>
            </article>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Quest Reward:</span>
                <Badge variant="outline" className="font-bold text-yellow-600">
                  {quest.xp_reward} XP
                </Badge>
              </div>
              
              <div className="text-sm">
                <span className="font-medium">Concepts Combined:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {quest.concepts_used.map((concept, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {concept}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mb-6">
              <Button onClick={() => setCode(quest.starter_code)} variant="subtle">
                Reset Code
              </Button>
              <Button
                variant="hero"
                onClick={() => setResult(fakeEvaluateQuest(quest.id, code))}
              >
                🧪 Run Quest Tests
              </Button>
            </div>
            
            {result && (
              <Card className={`border-2 ${result.status === 'passed' ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : 'border-red-500 bg-red-50 dark:bg-red-950/20'}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-bold text-lg">
                      {result.status === 'passed' ? '🎉 Quest Completed!' : '⚔️ Quest Failed'}
                    </div>
                    <Badge variant={result.status === 'passed' ? 'default' : 'destructive'}>
                      {result.tests_passed}/{result.tests_total} tests passed
                    </Badge>
                  </div>
                  
                  {result.hint && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-md border border-blue-200 dark:border-blue-800">
                      <div className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                        💡 Quest Hint:
                      </div>
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        {result.hint}
                      </div>
                    </div>
                  )}
                  
                  {result.awarded_xp > 0 && (
                    <div className="mt-3 text-center">
                      <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-lg px-4 py-2">
                        🏆 +{result.awarded_xp} XP Earned!
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>⚔️ Quest Code Editor</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Editor
              height="600px"
              defaultLanguage="java"
              value={code}
              onChange={(v) => setCode(v || "")}
              options={{ 
                fontSize: 14, 
                minimap: { enabled: false },
                theme: 'vs-dark',
                scrollBeyondLastLine: false,
                automaticLayout: true
              }}
            />
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Quest;