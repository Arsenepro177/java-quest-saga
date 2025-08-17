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
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  prerequisites?: string[];
  estimated_time: number; // in minutes
};

export const expandedLessons: Lesson[] = [
  // BEGINNER LEVEL - Basic I/O and Fundamentals
  {
    id: "L1",
    title: "Guild Initiation: The Greeting Rune",
    story_text: "🏛️ Welcome, brave adventurer! You stand before the ancient Code Guild, its mystical doors sealed by an enchanted greeting rune. Legend says only those who can craft the perfect welcome message may enter and begin their Java quest. The gatekeeper awaits your first incantation...",
    explanation: "In Java, we use System.out.println() to display text on the screen. This is your primary way to communicate with users. The Scanner class helps us read input from users. String concatenation allows us to combine text with variables using the + operator.",
    concept: "Basic Input/Output",
    examples: [
      "System.out.println(\"Hello World!\"); // Prints text",
      "String name = \"Java\"; // Creates a string variable",
      "System.out.println(\"Hello \" + name); // Combines strings"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    String name = sc.nextLine();\n    // TODO: Cast the greeting spell: Welcome, <name>!\n  }\n}",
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
    difficulty: 'beginner',
    estimated_time: 15
  },

  {
    id: "L2",
    title: "The Evenstone Trial",
    story_text: "⚡ Deep in the Crystal Caverns lies the legendary Evenstone, a mystical gem that pulses with blue light when presented with even numbers, but dims to darkness when faced with odd ones. As the cavern's guardian, you must determine the stone's reaction to help fellow adventurers navigate safely.",
    explanation: "The modulus operator (%) gives you the remainder after division. To check if a number is even, we divide by 2 and see if there's a remainder. If n % 2 equals 0, the number is even. If it equals 1, the number is odd. We use conditional statements (if/else) to make decisions in our code.",
    concept: "Conditionals & Modulus Operator",
    examples: [
      "int x = 10; // Declare an integer variable",
      "if (x % 2 == 0) { // Check if even",
      "  System.out.println(\"even\");",
      "} else {",
      "  System.out.println(\"odd\");",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Reveal if the number awakens the stone: \"even\" or \"odd\"\n  }\n}",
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
    difficulty: 'beginner',
    estimated_time: 20
  },

  {
    id: "L3",
    title: "The River Toll - Basic Loops",
    story_text: "🌊 You approach the ancient Bridge of Algorithms, where the River Keeper demands a toll calculated in an ancient way. To cross these mystical waters, you must pay exactly the sum of all numbers from 1 to n gold coins. The bridge spirits will only lower the drawbridge if your calculation is precise.",
    explanation: "Loops allow us to repeat code multiple times. A for loop is perfect for counting from one number to another. The syntax is: for(start; condition; increment). We can use a loop to add numbers together, or use the mathematical formula n*(n+1)/2 for the sum of numbers from 1 to n.",
    concept: "Basic Loops & Mathematical Formulas",
    examples: [
      "int sum = 0; // Initialize sum to 0",
      "for (int i = 1; i <= n; i++) { // Loop from 1 to n",
      "  sum += i; // Add current number to sum",
      "}",
      "// Alternative: int sum = n * (n + 1) / 2;"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Calculate the ancient toll: sum of 1 to n\n  }\n}",
    tests: [
      { stdin: "1\n", expected: "1\n" },
      { stdin: "3\n", expected: "6\n" },
      { stdin: "10\n", expected: "55\n" },
    ],
    hints: [
      "🔄 Use a loop to add each number from 1 to n",
      "⚡ Or discover the ancient formula: n*(n+1)/2",
      "💰 The River Keeper accepts only integer coins - int type works perfectly",
    ],
    xp_reward: 75,
    difficulty: 'beginner',
    prerequisites: ["L2"],
    estimated_time: 25
  },

  {
    id: "L4",
    title: "String Formatting Mastery",
    story_text: "📜 The Ancient Scribes of the Code Temple have tasked you with creating perfectly formatted scrolls. These mystical documents must display information in precise patterns, combining text and numbers with mathematical precision. Master the art of string formatting to unlock the secrets of the temple!",
    explanation: "String formatting in Java allows us to create well-structured output. We can use printf() for formatted output, or combine strings with variables using concatenation. Format specifiers like %d for integers, %f for floats, and %s for strings help create professional-looking output.",
    concept: "String Formatting & Output Control",
    examples: [
      "System.out.printf(\"Name: %s, Age: %d%n\", name, age);",
      "System.out.printf(\"Price: $%.2f%n\", price); // 2 decimal places",
      "String formatted = String.format(\"Score: %03d\", score); // Zero-padded"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    String name = sc.nextLine();\n    int score = sc.nextInt();\n    double average = sc.nextDouble();\n    // TODO: Format output as \"Player: <name> | Score: <score> | Average: <average with 2 decimals>\"\n  }\n}",
    tests: [
      { stdin: "Alice\n95\n87.5\n", expected: "Player: Alice | Score: 95 | Average: 87.50\n" },
      { stdin: "Bob\n78\n92.33\n", expected: "Player: Bob | Score: 78 | Average: 92.33\n" },
    ],
    hints: [
      "📝 Use printf or String.format for precise formatting",
      "🎯 %.2f formats doubles to 2 decimal places",
      "✨ Pay attention to exact spacing and punctuation",
    ],
    xp_reward: 75,
    difficulty: 'beginner',
    prerequisites: ["L1"],
    estimated_time: 20
  },

  // INTERMEDIATE LEVEL - Arrays and Advanced Loops
  {
    id: "L5",
    title: "The Dragon's Number Hoard - Arrays & Min/Max",
    story_text: "🐉 In the depths of Mount Codius sleeps an ancient dragon who hoards not gold, but numbers! She awakens only when presented with the largest and smallest numbers from her treasure pile. As a brave number-hunter, you must find both the maximum and minimum values to claim your reward.",
    explanation: "Finding the maximum and minimum values in a collection requires reading multiple inputs and comparing them. We use arrays to store multiple values, then iterate through them to find the extremes. Initialize max with the smallest possible value and min with the largest, or use the first element as both initial values.",
    concept: "Arrays & Min/Max Finding",
    examples: [
      "int[] numbers = new int[count];",
      "for (int i = 0; i < count; i++) {",
      "  numbers[i] = sc.nextInt();",
      "}",
      "int max = numbers[0], min = numbers[0];",
      "for (int num : numbers) {",
      "  if (num > max) max = num;",
      "  if (num < min) min = num;",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int count = sc.nextInt();\n    // TODO: Find both the largest and smallest numbers\n    // Output format: \"Max: <max>, Min: <min>\"\n  }\n}",
    tests: [
      { stdin: "5\n3\n7\n1\n9\n4\n", expected: "Max: 9, Min: 1\n" },
      { stdin: "3\n-5\n-2\n-8\n", expected: "Max: -2, Min: -8\n" },
    ],
    hints: [
      "🏆 Store all numbers in an array first",
      "🔍 Initialize max and min with the first number",
      "⚠️ Handle negative numbers correctly",
    ],
    xp_reward: 100,
    difficulty: 'intermediate',
    prerequisites: ["L3"],
    estimated_time: 30
  },

  {
    id: "L6",
    title: "Accumulation Mastery - Multiple Counters",
    story_text: "⚖️ The Balance Keepers of the Mystic Scales need your help to categorize and count various magical elements. You must track multiple types of items simultaneously - positive energies, negative forces, and neutral elements. Master the art of multiple accumulation to restore balance to the realm!",
    explanation: "Accumulation involves keeping running totals or counts as we process data. Multiple accumulators allow us to track different categories simultaneously. This is essential for statistics, categorization, and complex data analysis. Each accumulator serves a specific purpose and updates based on different conditions.",
    concept: "Accumulation & Multiple Accumulators",
    examples: [
      "int positiveCount = 0, negativeCount = 0, zeroCount = 0;",
      "int positiveSum = 0, negativeSum = 0;",
      "for (int i = 0; i < count; i++) {",
      "  int num = sc.nextInt();",
      "  if (num > 0) { positiveCount++; positiveSum += num; }",
      "  else if (num < 0) { negativeCount++; negativeSum += num; }",
      "  else zeroCount++;",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int count = sc.nextInt();\n    // TODO: Count and sum positive, negative, and zero numbers separately\n    // Output: \"Positive: <count> (sum: <sum>), Negative: <count> (sum: <sum>), Zeros: <count>\"\n  }\n}",
    tests: [
      { stdin: "6\n5\n-3\n0\n8\n-1\n0\n", expected: "Positive: 2 (sum: 13), Negative: 2 (sum: -4), Zeros: 2\n" },
    ],
    hints: [
      "📊 Use separate variables for each category",
      "🔢 Track both counts and sums where needed",
      "⚖️ Handle zero as a special case",
    ],
    xp_reward: 125,
    difficulty: 'intermediate',
    prerequisites: ["L5"],
    estimated_time: 35
  },

  {
    id: "L7",
    title: "Nested Loops - The Matrix Challenge",
    story_text: "🌐 Deep within the Digital Fortress lies the Matrix of Numbers, a mystical grid that holds the secrets of two-dimensional thinking. The Matrix Guardian challenges you to navigate both rows and columns, processing data in a grid pattern. Only those who master nested loops can unlock the matrix's power!",
    explanation: "Nested loops allow us to work with two-dimensional data structures like matrices or grids. The outer loop typically handles rows, while the inner loop processes columns. This pattern is essential for processing tables, grids, and performing operations that require examining every combination of two sets.",
    concept: "Nested Loops & 2D Data Processing",
    examples: [
      "for (int row = 0; row < rows; row++) {",
      "  for (int col = 0; col < cols; col++) {",
      "    int value = sc.nextInt();",
      "    matrix[row][col] = value;",
      "    System.out.print(value + \" \");",
      "  }",
      "  System.out.println(); // New line after each row",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int rows = sc.nextInt();\n    int cols = sc.nextInt();\n    // TODO: Read a matrix and find the sum of all elements\n    // Output: \"Matrix sum: <total>\"\n  }\n}",
    tests: [
      { stdin: "2\n3\n1\n2\n3\n4\n5\n6\n", expected: "Matrix sum: 21\n" },
      { stdin: "3\n2\n10\n20\n30\n40\n50\n60\n", expected: "Matrix sum: 210\n" },
    ],
    hints: [
      "🔄 Use nested for loops: outer for rows, inner for columns",
      "📊 Keep a running sum as you read each element",
      "🎯 Process elements row by row",
    ],
    xp_reward: 150,
    difficulty: 'intermediate',
    prerequisites: ["L6"],
    estimated_time: 40
  },

  // ADVANCED LEVEL - String Manipulation and Complex Algorithms
  {
    id: "L8",
    title: "The Palindrome Oracle - String Manipulation",
    story_text: "🔮 High atop the Tower of Mirrors stands the Palindrome Oracle, an ancient seer who speaks only in words that read the same forwards and backwards. She challenges you to determine if a given word possesses this mystical property and count how many palindromic words exist in her sacred texts.",
    explanation: "String manipulation involves working with text data - accessing individual characters, comparing strings, and transforming text. Palindromes read the same forwards and backwards. We can check this by comparing characters from both ends moving toward the center, or by reversing the string and comparing it to the original.",
    concept: "String Manipulation & Character Processing",
    examples: [
      "String word = text.toLowerCase();",
      "boolean isPalindrome = true;",
      "for (int i = 0; i < word.length() / 2; i++) {",
      "  if (word.charAt(i) != word.charAt(word.length() - 1 - i)) {",
      "    isPalindrome = false;",
      "    break;",
      "  }",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int wordCount = sc.nextInt();\n    sc.nextLine(); // consume newline\n    // TODO: Count how many words are palindromes\n    // Output: \"Palindromes found: <count>\"\n  }\n}",
    tests: [
      { stdin: "4\nracecar\nhello\nmadam\nlevel\n", expected: "Palindromes found: 3\n" },
      { stdin: "3\ntest\nworld\njava\n", expected: "Palindromes found: 0\n" },
    ],
    hints: [
      "🪞 Compare characters from both ends moving inward",
      "🔄 Convert to lowercase for case-insensitive comparison",
      "📊 Count palindromes as you check each word",
    ],
    xp_reward: 150,
    difficulty: 'advanced',
    prerequisites: ["L4"],
    estimated_time: 35
  },

  {
    id: "L9",
    title: "Method Mastery - The Function Forge",
    story_text: "🔨 Welcome to the Function Forge, where code warriors learn to craft reusable spells called methods! The Master Smith challenges you to create powerful functions that can be called upon repeatedly. Learn to break complex problems into smaller, manageable pieces using the ancient art of method creation.",
    explanation: "Methods (functions) allow us to organize code into reusable blocks. They help avoid repetition, make code more readable, and enable modular programming. Methods can take parameters (inputs) and return values (outputs). The syntax includes access modifier, return type, method name, and parameters.",
    concept: "Methods & Modular Programming",
    examples: [
      "public static int calculateSum(int a, int b) {",
      "  return a + b;",
      "}",
      "public static boolean isPrime(int n) {",
      "  if (n < 2) return false;",
      "  for (int i = 2; i <= Math.sqrt(n); i++) {",
      "    if (n % i == 0) return false;",
      "  }",
      "  return true;",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  // TODO: Create a method to check if a number is perfect\n  // A perfect number equals the sum of its proper divisors\n  // Example: 6 = 1 + 2 + 3 (divisors of 6 excluding 6 itself)\n  \n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    // TODO: Use your method to check if n is perfect\n    // Output: \"perfect\" or \"not perfect\"\n  }\n}",
    tests: [
      { stdin: "6\n", expected: "perfect\n" },
      { stdin: "28\n", expected: "perfect\n" },
      { stdin: "12\n", expected: "not perfect\n" },
    ],
    hints: [
      "🔧 Create a method that takes an int parameter and returns boolean",
      "➕ Find all divisors less than n and sum them",
      "✅ Compare the sum to the original number",
    ],
    xp_reward: 175,
    difficulty: 'advanced',
    prerequisites: ["L7"],
    estimated_time: 45
  },

  {
    id: "L10",
    title: "Advanced Conditional Logic - The Decision Tree",
    story_text: "🌳 In the Grove of Decisions stands the ancient Decision Tree, whose branches represent all possible paths of logic. The Tree Keeper challenges you to navigate complex conditional statements, handling multiple conditions and nested logic. Master this art to become a true logic wizard!",
    explanation: "Advanced conditional logic involves complex decision-making with multiple conditions, nested if-else statements, and logical operators (&&, ||, !). Switch statements provide clean alternatives for multiple discrete choices. Understanding operator precedence and boolean logic is crucial for complex conditions.",
    concept: "Advanced Conditional Logic & Boolean Operations",
    examples: [
      "if (score >= 90 && attendance >= 80) {",
      "  grade = 'A';",
      "} else if (score >= 80 || (score >= 70 && attendance >= 90)) {",
      "  grade = 'B';",
      "} else {",
      "  grade = 'C';",
      "}",
      "// Switch statement alternative",
      "switch (dayOfWeek) {",
      "  case 1: case 7: System.out.println(\"Weekend\"); break;",
      "  default: System.out.println(\"Weekday\");",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int temperature = sc.nextInt();\n    int humidity = sc.nextInt();\n    boolean isRaining = sc.nextBoolean();\n    // TODO: Determine weather condition based on complex rules:\n    // Hot: temp > 30 AND humidity < 60 AND not raining\n    // Humid: temp > 25 AND humidity > 70\n    // Rainy: isRaining is true\n    // Cold: temp < 10\n    // Pleasant: everything else\n    // Output the condition\n  }\n}",
    tests: [
      { stdin: "35\n50\nfalse\n", expected: "Hot\n" },
      { stdin: "28\n75\nfalse\n", expected: "Humid\n" },
      { stdin: "20\n60\ntrue\n", expected: "Rainy\n" },
      { stdin: "5\n40\nfalse\n", expected: "Cold\n" },
      { stdin: "22\n55\nfalse\n", expected: "Pleasant\n" },
    ],
    hints: [
      "🌡️ Check conditions in order of priority",
      "🔗 Use logical operators: && (AND), || (OR), ! (NOT)",
      "☔ Rainy condition overrides temperature-based conditions",
    ],
    xp_reward: 175,
    difficulty: 'advanced',
    prerequisites: ["L2"],
    estimated_time: 40
  },

  // EXPERT LEVEL - Collections and Advanced Algorithms
  {
    id: "L11",
    title: "Collections Mastery - The Data Vault",
    story_text: "🗃️ Deep within the Data Vault lie the Collections - powerful containers that can hold and organize vast amounts of information. The Vault Keeper teaches you to use ArrayLists, HashMaps, and other dynamic structures. Master these tools to handle data that grows and changes during runtime!",
    explanation: "Collections in Java provide dynamic data structures that can grow and shrink during program execution. ArrayList is like a resizable array, HashMap stores key-value pairs, and HashSet contains unique elements. These structures offer powerful methods for adding, removing, and searching data efficiently.",
    concept: "Collections & Dynamic Data Structures",
    examples: [
      "ArrayList<String> names = new ArrayList<>();",
      "names.add(\"Alice\");",
      "names.add(\"Bob\");",
      "HashMap<String, Integer> scores = new HashMap<>();",
      "scores.put(\"Alice\", 95);",
      "scores.put(\"Bob\", 87);",
      "for (String name : names) {",
      "  System.out.println(name + \": \" + scores.get(name));",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    sc.nextLine();\n    // TODO: Use ArrayList to store student names and HashMap for their grades\n    // Read n students with name and grade, then output them sorted by grade (highest first)\n    // Format: \"<name>: <grade>\"\n  }\n}",
    tests: [
      { stdin: "3\nAlice 95\nBob 87\nCharlie 92\n", expected: "Alice: 95\nCharlie: 92\nBob: 87\n" },
    ],
    hints: [
      "📋 Use ArrayList<String> for names and HashMap<String, Integer> for grades",
      "🔄 Sort by creating a list of entries and using a custom comparator",
      "📊 Output in descending order of grades",
    ],
    xp_reward: 200,
    difficulty: 'expert',
    prerequisites: ["L9"],
    estimated_time: 50
  },

  {
    id: "L12",
    title: "The Fibonacci Garden - Sequence Mastery",
    story_text: "🌻 In the enchanted Fibonacci Garden, mystical flowers bloom in a pattern discovered by ancient mathematicians. Each flower represents a number that is the sum of the two preceding ones. The Garden Keeper asks you to calculate ranges of Fibonacci numbers and understand their mathematical beauty.",
    explanation: "The Fibonacci sequence is a famous mathematical pattern where each number is the sum of the two preceding ones: 0, 1, 1, 2, 3, 5, 8, 13... We can calculate this efficiently using iteration or dynamic programming. Understanding sequences helps with algorithm optimization and mathematical problem-solving.",
    concept: "Fibonacci Sequence & Mathematical Patterns",
    examples: [
      "// Iterative approach",
      "public static long fibonacci(int n) {",
      "  if (n <= 1) return n;",
      "  long prev1 = 0, prev2 = 1;",
      "  for (int i = 2; i <= n; i++) {",
      "    long current = prev1 + prev2;",
      "    prev1 = prev2;",
      "    prev2 = current;",
      "  }",
      "  return prev2;",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  // TODO: Create a method to calculate Fibonacci numbers efficiently\n  \n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int start = sc.nextInt();\n    int end = sc.nextInt();\n    // TODO: Calculate sum of Fibonacci numbers from position start to end (inclusive)\n    // Output: \"Sum: <result>\"\n  }\n}",
    tests: [
      { stdin: "0\n5\n", expected: "Sum: 12\n" }, // F(0)+F(1)+F(2)+F(3)+F(4)+F(5) = 0+1+1+2+3+5 = 12
      { stdin: "3\n7\n", expected: "Sum: 33\n" }, // F(3)+F(4)+F(5)+F(6)+F(7) = 2+3+5+8+13 = 31
    ],
    hints: [
      "🌱 Use iteration instead of recursion for efficiency",
      "📊 Calculate each Fibonacci number once and sum them",
      "⚡ Store previous values to avoid recalculation",
    ],
    xp_reward: 200,
    difficulty: 'expert',
    prerequisites: ["L9"],
    estimated_time: 45
  },

  {
    id: "L13",
    title: "Range Calculations & Array Storage",
    story_text: "📊 The Data Analysts of the Crystal Observatory need your help processing vast datasets with range-based queries. You must efficiently store data in arrays and answer multiple questions about different ranges. Master the art of preprocessing and range calculations to unlock the observatory's secrets!",
    explanation: "Range calculations involve processing queries on subarrays or sublists efficiently. Techniques include prefix sums for range sum queries, and preprocessing data to answer multiple queries quickly. Array storage strategies and indexing are crucial for performance when dealing with large datasets.",
    concept: "Range Calculations & Efficient Array Storage",
    examples: [
      "// Prefix sum array for range sum queries",
      "int[] prefixSum = new int[arr.length + 1];",
      "for (int i = 0; i < arr.length; i++) {",
      "  prefixSum[i + 1] = prefixSum[i] + arr[i];",
      "}",
      "// Range sum from index l to r (inclusive)",
      "int rangeSum = prefixSum[r + 1] - prefixSum[l];"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] arr = new int[n];\n    for (int i = 0; i < n; i++) {\n      arr[i] = sc.nextInt();\n    }\n    int queries = sc.nextInt();\n    // TODO: Answer range sum queries efficiently\n    // For each query, read start and end indices, output sum of elements in that range\n    // Format: \"Range <start>-<end>: <sum>\"\n  }\n}",
    tests: [
      { stdin: "5\n1\n2\n3\n4\n5\n2\n0\n2\n1\n4\n", expected: "Range 0-2: 6\nRange 1-4: 14\n" },
    ],
    hints: [
      "📈 Use prefix sums for efficient range queries",
      "🔢 Preprocess the array once, then answer queries in O(1)",
      "📊 Range sum = prefixSum[end+1] - prefixSum[start]",
    ],
    xp_reward: 225,
    difficulty: 'expert',
    prerequisites: ["L11"],
    estimated_time: 50
  },

  {
    id: "L14",
    title: "Multiple Query Processing - The Oracle Engine",
    story_text: "🔮 The Grand Oracle receives thousands of questions daily from adventurers across the realm. Each query requires different types of analysis - some ask for sums, others for maximums, and some for complex calculations. Build an efficient query processing system to handle multiple types of requests simultaneously!",
    explanation: "Multiple query processing involves handling different types of questions on the same dataset efficiently. This requires understanding various algorithms, data preprocessing, and choosing the right approach for each query type. Efficient query processing is fundamental to database systems and competitive programming.",
    concept: "Multiple Query Processing & Algorithm Selection",
    examples: [
      "// Handle different query types",
      "switch (queryType) {",
      "  case \"SUM\":",
      "    result = rangeSum(start, end);",
      "    break;",
      "  case \"MAX\":",
      "    result = rangeMax(start, end);",
      "    break;",
      "  case \"COUNT\":",
      "    result = countInRange(start, end, value);",
      "    break;",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int[] arr = new int[n];\n    for (int i = 0; i < n; i++) {\n      arr[i] = sc.nextInt();\n    }\n    int queries = sc.nextInt();\n    // TODO: Handle multiple query types:\n    // \"SUM start end\" - sum of elements from start to end\n    // \"MAX start end\" - maximum element from start to end\n    // \"COUNT start end value\" - count occurrences of value from start to end\n  }\n}",
    tests: [
      { stdin: "5\n3\n1\n4\n1\n5\n3\nSUM 0 2\nMAX 1 4\nCOUNT 0 4 1\n", expected: "8\n5\n2\n" },
    ],
    hints: [
      "🔄 Use different algorithms for different query types",
      "📊 Preprocess data where possible for efficiency",
      "🎯 Handle each query type with appropriate logic",
    ],
    xp_reward: 250,
    difficulty: 'expert',
    prerequisites: ["L13"],
    estimated_time: 60
  },

  {
    id: "L15",
    title: "The Grand Algorithm Mastery - Final Challenge",
    story_text: "🏆 Congratulations, brave code warrior! You have journeyed through the realms of basic I/O, conquered conditional logic, mastered loops and arrays, and unlocked the secrets of advanced algorithms. Now comes your ultimate test - the Grand Algorithm Challenge. Combine all your learned skills to create a comprehensive program that demonstrates true mastery of Java programming!",
    explanation: "This capstone project combines all concepts learned: I/O operations, conditionals, loops, arrays, string manipulation, methods, collections, and advanced algorithms. You'll create a complete student management system that processes data, performs calculations, handles multiple query types, and demonstrates algorithmic thinking.",
    concept: "Comprehensive Algorithm Integration & System Design",
    examples: [
      "// Combine all concepts learned:",
      "public class StudentManager {",
      "  private ArrayList<Student> students;",
      "  private HashMap<String, Double> gradeStats;",
      "  ",
      "  public void processStudents() {",
      "    // Use loops, conditionals, methods, collections",
      "  }",
      "}"
    ],
    starter_code: "import java.util.*;\npublic class Main {\n  // TODO: Create a comprehensive student management system that:\n  // 1. Reads student data (name, grades for multiple subjects)\n  // 2. Calculates statistics (average, min, max, standard deviation)\n  // 3. Handles multiple query types (student lookup, subject analysis, ranking)\n  // 4. Uses methods for code organization\n  // 5. Implements efficient data storage and retrieval\n  \n  public static void main(String[] args){\n    Scanner sc = new Scanner(System.in);\n    // Your comprehensive solution here\n  }\n}",
    tests: [
      { 
        stdin: "3\nAlice\n3\n85\n92\n78\nBob\n3\n90\n88\n95\nCharlie\n3\n76\n82\n89\n2\nRANKING\nSTUDENT Alice\n", 
        expected: "1. Bob: 91.00\n2. Alice: 85.00\n3. Charlie: 82.33\nAlice: Average=85.00, Min=78, Max=92\n" 
      },
    ],
    hints: [
      "🎯 Use classes/methods to organize your code",
      "📊 Implement multiple data processing algorithms",
      "🔍 Handle different query types efficiently",
      "🏆 Demonstrate mastery of all learned concepts",
    ],
    xp_reward: 500,
    difficulty: 'expert',
    prerequisites: ["L14"],
    estimated_time: 90
  }
];