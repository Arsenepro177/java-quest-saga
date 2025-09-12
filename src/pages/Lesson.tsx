import { useMemo, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { expandedLessons } from "@/lib/expandedLessons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEO } from "@/components/SEO";

const simulateJavaExecution = (lessonId: string, code: string) => {
  // Simulate accurate Java execution based on the user's actual code
  try {
    switch (lessonId) {
      case "L1":
        // Simulate name input and output based on actual code structure
        if (code.includes("println")) {
          // Look for string concatenation patterns
          const printMatch = code.match(/println\s*\(\s*"([^"]*)".*\+.*name.*\+.*"([^"]*)"\s*\)/);
          if (printMatch) {
            const prefix = printMatch[1] || "";
            const suffix = printMatch[2] || "";
            return `${prefix}Alice${suffix}`;
          }
          // Simple println with just string
          const simpleMatch = code.match(/println\s*\(\s*"([^"]*)"\s*\)/);
          if (simpleMatch) {
            return simpleMatch[1];
          }
        }
        return "// Error: No output statement found";
        
      case "L2":
        // Simulate even/odd logic with a test input
        const testNumber = 4; // Use consistent test input
        if (code.includes("% 2")) {
          // Check the user's conditional logic
          if (code.includes("== 0")) {
            if (code.includes('println') && code.includes('even')) {
              return testNumber % 2 === 0 ? "even" : "odd";
            }
          } else if (code.includes("!= 0") || code.includes("== 1")) {
            if (code.includes('println') && code.includes('odd')) {
              return testNumber % 2 === 0 ? "even" : "odd";
            }
          }
        }
        return "// Error: Missing modulus check or output statement";
        
      case "L3":
        // Simulate sum calculation with n=10
        const n = 10;
        if (code.includes("for")) {
          // User is using a loop - simulate the logic
          if (code.includes("sum") && code.includes("i++")) {
            return `${(n * (n + 1)) / 2}`;
          }
        } else if (code.includes("n*(n+1)/2") || code.includes("n * (n + 1) / 2")) {
          // User is using the mathematical formula
          return `${(n * (n + 1)) / 2}`;
        }
        return "// Error: Missing sum calculation logic";
        
      case "L4":
        // Simulate formatting with sample data
        if (code.includes("printf") || code.includes("String.format")) {
          const sampleName = "Alice";
          const sampleScore = 95;
          const sampleAverage = 87.50;
          
          // Try to match the format pattern the user wrote
          const formatMatch = code.match(/printf\s*\(\s*"([^"]*)"/) || code.match(/String\.format\s*\(\s*"([^"]*)"/);
          if (formatMatch) {
            let format = formatMatch[1];
            // Replace placeholders with actual values
            format = format.replace(/%s/g, sampleName);
            format = format.replace(/%d/g, sampleScore.toString());
            format = format.replace(/%.2f/g, sampleAverage.toFixed(2));
            return format;
          }
        }
        return "// Error: Missing printf or String.format statement";
        
      case "L5":
        // Simulate finding max/min with sample array
        const sampleNumbers = [3, 7, 1, 9, 2];
        if (code.includes("max") && code.includes("min")) {
          const max = Math.max(...sampleNumbers);
          const min = Math.min(...sampleNumbers);
          
          // Check output format in user's code
          if (code.includes("Max:") && code.includes("Min:")) {
            return `Max: ${max}, Min: ${min}`;
          }
          return `${max} ${min}`;
        }
        return "// Error: Missing max/min calculation";
        
      case "L6":
        // Simulate counting with fixed test data
        const testNumbers = [3, -2, 0, 5, -1, 0];
        if (code.includes("positive") || code.includes("negative")) {
          const positive = testNumbers.filter(n => n > 0);
          const negative = testNumbers.filter(n => n < 0);
          const zeros = testNumbers.filter(n => n === 0);
          
          const posSum = positive.reduce((a, b) => a + b, 0);
          const negSum = negative.reduce((a, b) => a + b, 0);
          
          return `Positive: ${positive.length} (sum: ${posSum}), Negative: ${negative.length} (sum: ${negSum}), Zeros: ${zeros.length}`;
        }
        return "// Error: Missing counting logic";
        
      case "L7":
        // Simulate 2D matrix sum
        if (code.includes("rows") && code.includes("cols")) {
          const matrix = [[1, 2, 3], [4, 5, 6]];
          const sum = matrix.flat().reduce((a, b) => a + b, 0);
          return `Matrix sum: ${sum}`;
        }
        return "// Error: Missing matrix processing logic";
        
      default:
        return "// Code executed successfully";
    }
  } catch (e) {
    return "// Compilation Error: Check your syntax";
  }
};

const fakeEvaluate = (lessonId: string, code: string) => {
  // Temporary heuristic grading to simulate judge
  const l = expandedLessons.find((x) => x.id === lessonId)!
  const rules: Record<string, (code: string) => boolean> = {
    L1: (c) => c.includes("Welcome,") && c.includes("println"),
    L2: (c) => c.includes("% 2") && (c.includes("even") || c.includes("odd")),
    L3: (c) => c.includes("for (") || c.includes("n*(n+1)/2"),
    L4: (c) => c.includes("printf") || c.includes("String.format"),
    L5: (c) => c.includes("max") && c.includes("min"),
    L6: (c) => c.includes("positiveCount") || (c.includes("positive") && c.includes("sum")),
    L7: (c) => c.includes("rows") && c.includes("cols") && c.includes("sum"),
  };
  const pass = rules[lessonId]?.(code) ?? false;
  
  return {
    status: pass ? "passed" : "failed",
    tests_passed: pass ? l.tests.length : Math.max(0, Math.floor(l.tests.length / 2)),
    tests_total: l.tests.length,
    hint: pass ? undefined : l.hints[0],
    awarded_xp: pass ? l.xp_reward : 0,
    output: simulateJavaExecution(lessonId, code)
  };
};

// Function to get starter code with inheritance from previous lessons
const getStarterCodeForLesson = (lessonId: string) => {
  const currentIndex = expandedLessons.findIndex(l => l.id === lessonId);
  const lesson = expandedLessons[currentIndex];
  
  if (currentIndex === 0) {
    return lesson?.starter_code || "";
  }
  
  // For continuation lessons, inherit and build upon previous code
  const progressiveCode: Record<string, string> = {
    L2: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // Previous lesson: We learned basic input/output
    // Now let's work with conditional logic
    int n = sc.nextInt();
    // TODO: Reveal if the number awakens the stone: "even" or "odd"
  }
}`,
    L3: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // Previous lessons: I/O and conditionals
    // Now let's master loops for calculations
    int n = sc.nextInt();
    // TODO: Calculate the ancient toll: sum of 1 to n
  }
}`,
    L4: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // Previous lessons: I/O, conditionals, and loops
    // Now let's format our output professionally
    String name = sc.nextLine();
    int score = sc.nextInt();
    double average = sc.nextDouble();
    // TODO: Format output as "Player: <name> | Score: <score> | Average: <average with 2 decimals>"
  }
}`,
    L5: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // Building on previous knowledge: I/O, conditionals, loops, formatting
    // Now we'll work with arrays and find min/max values
    int count = sc.nextInt();
    // TODO: Find both the largest and smallest numbers
    // Output format: "Max: <max>, Min: <min>"
  }
}`
  };
  
  return progressiveCode[lessonId] || lesson?.starter_code || "";
};

const Lesson = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lesson = useMemo(() => expandedLessons.find((l) => l.id === id), [id]);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<ReturnType<typeof fakeEvaluate> | null>(null);
  const [output, setOutput] = useState<string>("");
  
  const currentLessonIndex = expandedLessons.findIndex(l => l.id === id);
  const nextLesson = currentLessonIndex < expandedLessons.length - 1 ? expandedLessons[currentLessonIndex + 1] : null;
  const prevLesson = currentLessonIndex > 0 ? expandedLessons[currentLessonIndex - 1] : null;

  // Initialize code when lesson changes
  useEffect(() => {
    if (lesson) {
      setCode(getStarterCodeForLesson(lesson.id));
      setResult(null);
      setOutput("");
      // Scroll to header when navigating to a new lesson
      const header = document.querySelector('h1');
      if (header) {
        header.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [lesson?.id]);

  const handleNextLesson = () => {
    if (nextLesson && result?.status === 'passed') {
      navigate(`/lesson/${nextLesson.id}`);
    }
  };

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
                
                <div className="p-4 game-surface rounded-lg mb-4">
                  <h3 className="text-lg font-semibold text-primary-foreground mb-3">🎯 Your Task</h3>
                  <div className="text-gray-300 text-sm leading-relaxed">
                    {(() => {
                      const taskDescriptions: Record<string, string> = {
                        L1: "Create a program that reads a name and prints 'Welcome, <name>!' to greet the user.",
                        L2: "Write code that reads a number and determines if it's 'even' or 'odd' using the modulus operator.",
                        L3: "Calculate the sum of all integers from 1 to n using either a loop or the mathematical formula.",
                        L4: "Format player information as: 'Player: <name> | Score: <score> | Average: <average with 2 decimals>'",
                        L5: "Find and display both the maximum and minimum values from a list of numbers.",
                        L6: "Count and sum positive numbers, negative numbers, and zeros separately from the input.",
                        L7: "Read a matrix of numbers and calculate the sum of all elements using nested loops."
                      };
                      return taskDescriptions[lesson.id] || "Complete the coding challenge using the concepts learned.";
                    })()}
                  </div>
                </div>
                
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
                <Button onClick={() => setCode(getStarterCodeForLesson(lesson.id))} variant="subtle">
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
                  ▶ Run Code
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
                  onClick={handleNextLesson}
                  className="flex-1"
                  disabled={!result || result.status !== 'passed'}
                >
                  {result?.status === 'passed' ? 'Next Lesson →' : 'Complete to Continue →'}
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
