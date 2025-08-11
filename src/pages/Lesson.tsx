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
    <main className="mx-auto max-w-6xl px-6 py-10">
      <SEO title={`${lesson.title} – Java Quest`} description={lesson.story_text.slice(0, 150)} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{lesson.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <article className="prose prose-stone max-w-none dark:prose-invert">
              <p>{lesson.story_text}</p>
            </article>
            <div className="mt-4 text-sm text-muted-foreground">Reward: {lesson.xp_reward} XP</div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setCode(lesson.starter_code)} variant="subtle">Reset</Button>
              <Button
                variant="hero"
                onClick={() => setResult(fakeEvaluate(lesson.id, code))}
              >
                Run Tests
              </Button>
            </div>
            {result && (
              <div className="mt-6 rounded-md border p-4">
                <div className="mb-1 font-medium">Verdict: {result.status.toUpperCase()}</div>
                <div className="text-sm text-muted-foreground">
                  {result.tests_passed}/{result.tests_total} tests passed
                </div>
                {result.hint && (
                  <div className="mt-2 text-sm">Hint: {result.hint}</div>
                )}
                {result.awarded_xp ? (
                  <div className="mt-2 text-sm">+{result.awarded_xp} XP</div>
                ) : null}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Editor</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Editor
              height="500px"
              defaultLanguage="java"
              value={code}
              onChange={(v) => setCode(v || "")}
              options={{ fontSize: 14, minimap: { enabled: false } }}
            />
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 text-sm">
        <Link to="/lessons" className="underline">Back to lessons</Link>
      </div>
    </main>
  );
};

export default Lesson;
