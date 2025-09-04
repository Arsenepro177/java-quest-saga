import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { expandedLessons } from "@/lib/expandedLessons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/SEO";

const fakeEvaluate = (lessonId: string, code: string) => {
  // Temporary heuristic grading to simulate judge
  const l = expandedLessons.find((x) => x.id === lessonId)!
  const rules: Record<string, (code: string) => boolean> = {
    L1: (c) => c.includes("Welcome,") && c.includes("println"),
    L2: (c) => c.includes("% 2") && (c.includes("even") || c.includes("odd")),
    L3: (c) => c.includes("for (") || c.includes("n*(n+1)/2"),
    L4: (c) => c.includes("max") && c.includes("nextInt"),
    L5: (c) => c.includes("charAt") || c.includes("toLowerCase"),
    L6: (c) => c.includes("prev") && (c.includes("current") || c.includes("fib")),
    L7: (c) => c.includes("average") && c.includes("highest") && c.includes("PASS"),
  };
  const pass = rules[lessonId]?.(code) ?? false;
  
  // Generate sample output based on lesson
  const sampleOutputs: Record<string, string> = {
    L1: "Welcome, Alice!",
    L2: code.includes("% 2") ? "even" : "odd", 
    L3: "55",
    L4: "8",
    L5: code.includes("racecar") ? "true" : "false",
    L6: "13",
    L7: "Alice: 85 - PASS\nBob: 92 - PASS\nCharlie: 58 - FAIL\nClass Average: 78.33\nHighest Score: 92 (Bob)\nLowest Score: 58 (Charlie)"
  };
  
  return {
    status: pass ? "passed" : "failed",
    tests_passed: pass ? l.tests.length : Math.max(0, Math.floor(l.tests.length / 2)),
    tests_total: l.tests.length,
    hint: pass ? undefined : l.hints[0],
    awarded_xp: pass ? l.xp_reward : 0,
    output: sampleOutputs[lessonId] || "Output will appear here..."
  };
};

const Lesson = () => {
  const { id } = useParams();
  const lesson = useMemo(() => expandedLessons.find((l) => l.id === id), [id]);
  const [code, setCode] = useState(lesson?.starter_code || "");
  const [result, setResult] = useState<ReturnType<typeof fakeEvaluate> | null>(null);
  const [output, setOutput] = useState<string>("");
  
  const currentLessonIndex = expandedLessons.findIndex(l => l.id === id);
  const nextLesson = currentLessonIndex < expandedLessons.length - 1 ? expandedLessons[currentLessonIndex + 1] : null;
  const prevLesson = currentLessonIndex > 0 ? expandedLessons[currentLessonIndex - 1] : null;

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
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>Lesson {currentLessonIndex + 1} • {currentLessonIndex + 1}/{expandedLessons.length}</span>
            <span className={`px-2 py-1 rounded text-xs ${
              lesson.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
              lesson.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
              lesson.difficulty === 'advanced' ? 'bg-orange-500/20 text-orange-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {lesson.difficulty.charAt(0).toUpperCase() + lesson.difficulty.slice(1)}
            </span>
            <span>~{lesson.estimated_time} min</span>
          </div>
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
                  onClick={() => {
                    const evalResult = fakeEvaluate(lesson.id, code);
                    setResult(evalResult);
                    setOutput(evalResult.output);
                  }}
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

            {/* Console Output */}
            <div className="game-card rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-primary-foreground">Console Output</span>
              </div>
              <div className="bg-gray-900 rounded p-4 font-mono text-sm min-h-[100px]">
                {output ? (
                  <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
                ) : (
                  <div className="text-gray-500 italic">Run your code to see output...</div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              {prevLesson && (
                <Button variant="outline" asChild className="flex-1">
                  <Link to={`/lesson/${prevLesson.id}`}>← Previous</Link>
                </Button>
              )}
              {nextLesson ? (
                <Button 
                  variant="game" 
                  asChild 
                  className="flex-1"
                  disabled={!result || result.status !== 'passed'}
                >
                  <Link to={`/lesson/${nextLesson.id}`}>
                    {result?.status === 'passed' ? 'Next Lesson →' : 'Complete to Continue →'}
                  </Link>
                </Button>
              ) : result?.status === 'passed' ? (
                <Button variant="game" asChild className="flex-1">
                  <Link to="/certificate">🎓 Get Certificate →</Link>
                </Button>
              ) : (
                <Button variant="outline" asChild className="flex-1">
                  <Link to="/lessons">Back to Courses</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
