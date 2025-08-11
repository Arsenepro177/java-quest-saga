export type TestCase = { stdin: string; expected: string; timeoutMs?: number };

export type Lesson = {
  id: string;
  title: string;
  story_text: string;
  starter_code: string;
  tests: TestCase[];
  hints: string[];
  xp_reward: number;
};

export const sampleLessons: Lesson[] = [
  {
    id: "L1",
    title: "Guild Initiation: The Greeting Rune",
    story_text:
      "You enter the Code Guild. The gatekeeper rune awakens only when greeted correctly.",
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    String name = sc.nextLine();\n    // TODO: Print: Welcome, <name>!\n  }\n}",
    tests: [
      { stdin: "Nova\n", expected: "Welcome, Nova!\n" },
      { stdin: "Ada\n", expected: "Welcome, Ada!\n" },
      { stdin: "JVM Knight\n", expected: "Welcome, JVM Knight!\n" },
    ],
    hints: [
      "Use System.out.println and string concatenation: \"Welcome, \" + name + \"!\"",
      "Ensure you read a full line (nextLine), not a token (next).",
    ],
    xp_reward: 50,
  },
  {
    id: "L2",
    title: "The Evenstone Trial",
    story_text:
      "The Evenstone glows when offered an even number, else it dims.",
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Print \"even\" or \"odd\"\n  }\n}",
    tests: [
      { stdin: "2\n", expected: "even\n" },
      { stdin: "7\n", expected: "odd\n" },
      { stdin: "0\n", expected: "even\n" },
    ],
    hints: ["Use the modulus operator: n % 2 == 0", "Output must be lowercase exactly"],
    xp_reward: 50,
  },
  {
    id: "L3",
    title: "The River Toll",
    story_text: "To cross the river, pay the sum of 1..n coins.",
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Compute sum of 1..n and print it\n  }\n}",
    tests: [
      { stdin: "1\n", expected: "1\n" },
      { stdin: "3\n", expected: "6\n" },
      { stdin: "10\n", expected: "55\n" },
    ],
    hints: [
      "Use a loop OR the formula n*(n+1)/2",
      "Be careful with integer types; int is fine for the given tests",
    ],
    xp_reward: 75,
  },
];
