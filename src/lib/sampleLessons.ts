export type TestCase = { stdin: string; expected: string; timeoutMs?: number };

export type Lesson = {
  id: string;
  title: string;
  story_text: string;
  explanation: string;
  concept: string;
  examples: string[];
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
      "🏛️ Welcome, brave adventurer! You stand before the ancient Code Guild, its mystical doors sealed by an enchanted greeting rune. Legend says only those who can craft the perfect welcome message may enter and begin their Java quest. The gatekeeper awaits your first incantation...",
    explanation:
      "In Java, we use System.out.println() to display text on the screen. This is your primary way to communicate with users. The Scanner class helps us read input from users. String concatenation allows us to combine text with variables using the + operator.",
    concept: "Basic Input/Output",
    examples: [
      "System.out.println(\"Hello World!\"); // Prints text",
      "String name = \"Java\"; // Creates a string variable",
      "System.out.println(\"Hello \" + name); // Combines strings"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    String name = sc.nextLine();\n    // TODO: Cast the greeting spell: Welcome, <name>!\n  }\n}",
    tests: [
      { stdin: "Nova\n", expected: "Welcome, Nova!\n" },
      { stdin: "Ada\n", expected: "Welcome, Ada!\n" },
      { stdin: "JVM Knight\n", expected: "Welcome, JVM Knight!\n" },
    ],
    hints: [
      "🪄 Use System.out.println and string concatenation: \"Welcome, \" + name + \"!\"",
      "🎯 Ensure you read a full line (nextLine), not a token (next).",
      "✨ The greeting rune requires exact formatting - check your spacing and punctuation!",
    ],
    xp_reward: 50,
  },
  {
    id: "L2",
    title: "The Evenstone Trial",
    story_text:
      "⚡ Deep in the Crystal Caverns lies the legendary Evenstone, a mystical gem that pulses with blue light when presented with even numbers, but dims to darkness when faced with odd ones. As the cavern's guardian, you must determine the stone's reaction to help fellow adventurers navigate safely.",
    explanation:
      "The modulus operator (%) gives you the remainder after division. To check if a number is even, we divide by 2 and see if there's a remainder. If n % 2 equals 0, the number is even. If it equals 1, the number is odd. We use conditional statements (if/else) to make decisions in our code.",
    concept: "Conditional Logic & Modulus Operator",
    examples: [
      "int x = 10; // Declare an integer variable",
      "if (x % 2 == 0) { // Check if even",
      "  System.out.println(\"even\");",
      "} else {",
      "  System.out.println(\"odd\");",
      "}"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Reveal if the number awakens the stone: \"even\" or \"odd\"\n  }\n}",
    tests: [
      { stdin: "2\n", expected: "even\n" },
      { stdin: "7\n", expected: "odd\n" },
      { stdin: "0\n", expected: "even\n" },
    ],
    hints: [
      "🔮 Use the modulus operator: n % 2 == 0",
      "📝 The stone responds only to lowercase exactly: 'even' or 'odd'",
      "🧙‍♂️ Remember: zero is considered even in the magical realm!",
    ],
    xp_reward: 50,
  },
  {
    id: "L3",
    title: "The River Toll",
    story_text: 
      "🌊 You approach the ancient Bridge of Algorithms, where the River Keeper demands a toll calculated in an ancient way. To cross these mystical waters, you must pay exactly the sum of all numbers from 1 to n gold coins. The bridge spirits will only lower the drawbridge if your calculation is precise.",
    explanation:
      "Loops allow us to repeat code multiple times. A for loop is perfect for counting from one number to another. The syntax is: for(start; condition; increment). We can use a loop to add numbers together, or use the mathematical formula n*(n+1)/2 for the sum of numbers from 1 to n.",
    concept: "Loops & Mathematical Formulas",
    examples: [
      "int sum = 0; // Initialize sum to 0",
      "for (int i = 1; i <= n; i++) { // Loop from 1 to n",
      "  sum += i; // Add current number to sum",
      "}",
      "// Alternative: int sum = n * (n + 1) / 2;"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Calculate the ancient toll: sum of 1 to n\n  }\n}",
    tests: [
      { stdin: "1\n", expected: "1\n" },
      { stdin: "3\n", expected: "6\n" },
      { stdin: "10\n", expected: "55\n" },
    ],
    hints: [
      "🔄 Use a loop to add each number from 1 to n",
      "⚡ Or discover the ancient formula: n*(n+1)/2",
      "💰 The River Keeper accepts only integer coins - int type works perfectly",
      "🎲 Test your logic: 1+2+3 = 6, so input 3 should give output 6",
    ],
    xp_reward: 75,
  },
  {
    id: "L4",
    title: "The Dragon's Number Hoard",
    story_text:
      "🐉 In the depths of Mount Codius sleeps an ancient dragon who hoards not gold, but numbers! She awakens only when presented with the largest number from a collection. As a brave number-hunter, you must find the maximum value from her treasure pile to claim your reward.",
    explanation:
      "Finding the maximum value in a collection requires reading multiple inputs and comparing them. We first read how many numbers we'll receive, then use a loop to read each number. We keep track of the largest number seen so far, updating it whenever we find a bigger one. Be careful with initialization - start with the first actual number, not zero!",
    concept: "Arrays & Finding Maximum",
    examples: [
      "int count = sc.nextInt(); // Read how many numbers",
      "int max = sc.nextInt(); // Read first number as initial max",
      "for (int i = 1; i < count; i++) { // Read remaining numbers",
      "  int current = sc.nextInt();",
      "  if (current > max) { max = current; }",
      "}"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int count = sc.nextInt();\n    // TODO: Find the largest number among 'count' inputs\n  }\n}",
    tests: [
      { stdin: "3\n5\n2\n8\n", expected: "8\n" },
      { stdin: "4\n-1\n-5\n-2\n-10\n", expected: "-1\n" },
      { stdin: "1\n42\n", expected: "42\n" },
    ],
    hints: [
      "🔍 Read the count first, then use a loop to read that many numbers",
      "🏆 Keep track of the maximum as you read each number",
      "🎯 Initialize your max with the first number you read",
      "⚠️ Remember: the dragon's hoard might contain negative numbers too!",
    ],
    xp_reward: 100,
  },
  {
    id: "L5",
    title: "The Palindrome Oracle",
    story_text:
      "🔮 High atop the Tower of Mirrors stands the Palindrome Oracle, an ancient seer who speaks only in words that read the same forwards and backwards. She challenges you to determine if a given word possesses this mystical property. Only true palindromes can unlock her prophetic wisdom.",
    explanation:
      "A palindrome reads the same forwards and backwards. To check this, we can compare characters from both ends of the string moving toward the center. Strings in Java have methods like charAt() to access individual characters and length() to get the string size. We can also use two pointers - one starting from the beginning and one from the end.",
    concept: "String Manipulation & Two Pointers",
    examples: [
      "String word = \"racecar\";",
      "boolean isPalindrome = true;",
      "for (int i = 0; i < word.length() / 2; i++) {",
      "  if (word.charAt(i) != word.charAt(word.length() - 1 - i)) {",
      "    isPalindrome = false; break;",
      "  }",
      "}"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    String word = sc.nextLine().toLowerCase();\n    // TODO: Determine if the word is a palindrome\n  }\n}",
    tests: [
      { stdin: "racecar\n", expected: "true\n" },
      { stdin: "hello\n", expected: "false\n" },
      { stdin: "A\n", expected: "true\n" },
      { stdin: "Madam\n", expected: "true\n" },
    ],
    hints: [
      "🪞 Compare characters from both ends moving inward",
      "🔄 You could reverse the string and compare, or use two pointers",
      "📝 The input is already converted to lowercase for easier comparison",
      "🎯 A single character is always a palindrome",
    ],
    xp_reward: 125,
  },
  {
    id: "L6",
    title: "The Fibonacci Garden",
    story_text:
      "🌻 In the enchanted Fibonacci Garden, mystical flowers bloom in a pattern discovered by ancient mathematicians. Each flower represents a number that is the sum of the two preceding ones. The Garden Keeper asks you to find the nth flower in this magical sequence to help tend the eternal garden.",
    explanation:
      "The Fibonacci sequence is a famous mathematical pattern where each number is the sum of the two preceding ones: 0, 1, 1, 2, 3, 5, 8, 13... We can calculate this efficiently using iteration, keeping track of just the previous two numbers instead of calculating everything from scratch each time. This is much faster than recursion for large numbers.",
    concept: "Mathematical Sequences & Efficient Algorithms",
    examples: [
      "if (n <= 1) return n; // Base cases",
      "int prev1 = 0, prev2 = 1; // First two numbers",
      "for (int i = 2; i <= n; i++) {",
      "  int current = prev1 + prev2; // Sum of previous two",
      "  prev1 = prev2; // Move forward",
      "  prev2 = current;",
      "}"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Find the nth Fibonacci number (starting: 0, 1, 1, 2, 3, 5...)\n  }\n}",
    tests: [
      { stdin: "0\n", expected: "0\n" },
      { stdin: "1\n", expected: "1\n" },
      { stdin: "5\n", expected: "5\n" },
      { stdin: "7\n", expected: "13\n" },
    ],
    hints: [
      "🌱 The sequence starts: F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5...",
      "🔄 Use iteration with two variables to track the previous two numbers",
      "⚡ Avoid recursion for large numbers - it's too slow for the garden spirits!",
      "🎯 Handle the base cases n=0 and n=1 separately",
    ],
    xp_reward: 150,
  },
  {
    id: "L7",
    title: "The Grand Codex Challenge",
    story_text:
      "🏆 Congratulations, brave code warrior! You have mastered the fundamental arts of Java programming. Now comes your ultimate test - the Grand Codex Challenge. Create a complete program that demonstrates all your learned skills: input/output, conditionals, loops, arrays, and string manipulation. Complete this final quest to earn your official certificate as a Java Programming Initiate!",
    explanation:
      "This is your capstone project! You'll create a program that manages a simple student gradebook. Your program should read student names and grades, calculate averages, find the highest and lowest scores, and determine if students passed or failed. This combines all the concepts you've learned: I/O, arrays, loops, conditionals, and string operations.",
    concept: "Capstone Project - Student Gradebook System",
    examples: [
      "// Combine all concepts you've learned:",
      "Scanner sc = new Scanner(System.in); // Input/Output",
      "String[] names = new String[count]; // Arrays", 
      "for (int i = 0; i < count; i++) { // Loops",
      "  if (grade >= 60) { // Conditionals",
      "    System.out.println(name + \": PASS\"); // String manipulation",
      "  }",
      "}"
    ],
    starter_code:
      "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int studentCount = sc.nextInt();\n    sc.nextLine(); // consume newline\n    \n    // TODO: Create a complete gradebook system that:\n    // 1. Reads student names and grades\n    // 2. Calculates class average\n    // 3. Finds highest and lowest scores\n    // 4. Shows pass/fail status (60+ is passing)\n    // 5. Displays a summary report\n  }\n}",
    tests: [
      { 
        stdin: "3\nAlice\n85\nBob\n92\nCharlie\n58\n", 
        expected: "Alice: 85 - PASS\nBob: 92 - PASS\nCharlie: 58 - FAIL\nClass Average: 78.33\nHighest Score: 92 (Bob)\nLowest Score: 58 (Charlie)\n" 
      },
      { 
        stdin: "2\nDiana\n75\nEve\n88\n", 
        expected: "Diana: 75 - PASS\nEve: 88 - PASS\nClass Average: 81.50\nHighest Score: 88 (Eve)\nLowest Score: 75 (Diana)\n" 
      },
    ],
    hints: [
      "🎯 Use arrays to store both names and grades",
      "🔄 Use loops to read data and calculate totals",
      "📊 Calculate average as total/count, format to 2 decimal places",
      "🏆 Track best and worst scores with their associated names",
      "✅ Use conditionals to determine pass/fail (grade >= 60)",
    ],
    xp_reward: 300,
  },
];
