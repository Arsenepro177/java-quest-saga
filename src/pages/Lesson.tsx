import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { sampleLessons } from "@/lib/sampleLessons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/SEO";

const fakeEvaluate = (lessonId: string, code: string) => {
  // Temporary heuristic grading to simulate judge
  const l = sampleLessons.find((x) => x.id === lessonId)!;
  const rules: Record<string, (code: string) => boolean> = {
    L1: (c) => c.includes("Welcome,") && c.includes("println"),
    L2: (c) => c.includes("% 2") && (c.includes("even") || c.includes("odd")),
    L3: (c) => c.includes("for (") || c.includes("n*(n+1)/2"),
  };
  const pass = rules[lessonId]?.(code) ?? false;
  return {
    status: pass ? "passed" : "failed",
    tests_passed: pass ? l.tests.length : Math.max(0, Math.floor(l.tests.length / 2)),
    tests_total: l.tests.length,
    hint: pass ? undefined : l.hints[0],
    awarded_xp: pass ? l.xp_reward : 0,
  };
};

const Lesson = () => {
  const { id } = useParams();
  const lesson = useMemo(() => sampleLessons.find((l) => l.id === id), [id]);
  const [code, setCode] = useState(lesson?.starter_code || "");
  const [result, setResult] = useState<ReturnType<typeof fakeEvaluate> | null>(null);

  if (!lesson) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p>Lesson not found. <Link to="/lessons" className="underline">Back to lessons</Link></p>
      </main>
    );
  }

  return (
    <div className="min-h-screen game-background">
      <SEO title={`${lesson.title} – Java Quest`} description={lesson.story_text.slice(0, 150)} />
      
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/lessons" className="text-muted-foreground hover:text-primary-foreground transition-colors">
              ← Back to Courses
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-primary-foreground mb-2">{lesson.title}</h1>
          <div className="text-muted-foreground">Lesson 2 Overview • 2/15</div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Panel - Content */}
          <div className="space-y-6">
            <div className="game-card rounded-lg p-6">
              <h2 className="text-2xl font-bold text-primary-foreground mb-4">🎯 {lesson.concept}</h2>
              
              <div className="prose prose-invert max-w-none mb-6">
                <p className="text-gray-300 leading-relaxed mb-4">
                  {lesson.story_text}
                </p>
                <div className="p-4 game-surface rounded-lg">
                  <h3 className="text-lg font-semibold text-primary-foreground mb-3">📚 Learn the Concept</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {lesson.explanation}
                  </p>
                  <div className="space-y-2">
                    <h4 className="text-md font-medium text-primary-foreground">Code Examples:</h4>
                    <div className="bg-gray-900 rounded p-3 font-mono text-sm">
                      {lesson.examples.map((example, index) => (
                        <div key={index} className="text-green-400">
                          {example}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-yellow-400">
                  <span className="text-sm">Reward:</span>
                  <span className="font-semibold">{lesson.xp_reward} XP</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Progress: {result?.tests_passed || 0}/{lesson.tests.length} tests passed
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                <Button onClick={() => setCode(lesson.starter_code)} variant="subtle">
                  Reset Code
                </Button>
                <Button
                  variant="game"
                  onClick={() => setResult(fakeEvaluate(lesson.id, code))}
                  className="flex-1"
                >
                  ✓ Check Answer
                </Button>
              </div>

              {result && (
                <div className="game-surface rounded-lg p-4">
                  <div className="mb-3">
                    <div className={`font-bold text-lg ${result.status === 'passed' ? 'text-green-400' : 'text-red-400'}`}>
                      {result.status === 'passed' ? '✅ PASSED' : '❌ FAILED'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {result.tests_passed}/{result.tests_total} tests passed
                    </div>
                  </div>
                  
                  {result.hint && (
                    <div className="mb-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-300 text-sm">
                      💡 Hint: {result.hint}
                    </div>
                  )}
                  
                  {result.awarded_xp > 0 && (
                    <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                      <span>🎉 +{result.awarded_xp} XP Earned!</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Editor */}
          <div className="space-y-6">
            <div className="game-card rounded-lg overflow-hidden">
              <div className="p-4 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-sm text-muted-foreground">Main.java</span>
                </div>
              </div>
              
              <div className="relative">
                <Editor
                  height="500px"
                  defaultLanguage="java"
                  value={code}
                  onChange={(v) => setCode(v || "")}
                  theme="vs-dark"
                  options={{ 
                    fontSize: 14, 
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    lineNumbers: "on",
                    glyphMargin: false,
                    folding: false,
                    lineDecorationsWidth: 0,
                    lineNumbersMinChars: 3
                  }}
                />
              </div>
            </div>

            <div className="text-center">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/lessons">Continue to Next Lesson →</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
