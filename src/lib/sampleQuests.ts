export type QuestTestCase = { stdin: string; expected: string; timeoutMs?: number };

export type Quest = {
  id: string;
  title: string;
  story_text: string;
  starter_code: string;
  tests: QuestTestCase[];
  hints: string[];
  xp_reward: number;
  unlocked_after_lesson: string; // Which lesson must be completed to unlock this quest
  difficulty: 'easy' | 'medium' | 'hard' | 'boss';
  concepts_used: string[]; // What concepts from previous lessons are combined
};

export const sampleQuests: Quest[] = [
  // Boss Battle after L2
  {
    id: "BOSS1",
    title: "👹 The Syntax Demon Boss Battle",
    story_text: "🔥 A fearsome Syntax Demon has emerged from the depths of the Code Realm! This ancient evil feeds on programming errors and grows stronger with each bug. Having mastered basic input/output and conditionals, you must now face your first true test. The demon challenges you to prove your worth by solving multiple programming trials in sequence. Only those who can demonstrate mastery over variables, loops, and conditionals can hope to defeat this beast!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // BOSS CHALLENGE: Complete all three trials to defeat the Syntax Demon!
    
    // Trial 1: Read a number and output if it's positive, negative, or zero
    // Format: "positive", "negative", or "zero"
    
    // Trial 2: Read 5 numbers and find their sum
    // Format: "Sum: <result>"
    
    // Trial 3: Read a word and count vowels (a,e,i,o,u)
    // Format: "Vowels: <count>"
  }
}`,
    tests: [
      { 
        stdin: "5\n1\n2\n3\n4\n5\nhello\n", 
        expected: "positive\nSum: 15\nVowels: 2\n" 
      },
      { 
        stdin: "-3\n10\n-2\n0\n8\n7\ncode\n", 
        expected: "negative\nSum: 23\nVowels: 2\n" 
      },
    ],
    hints: [
      "⚔️ Complete all three trials in sequence",
      "🔥 Trial 1: Check if number > 0, < 0, or == 0",
      "💪 Trial 2: Use a loop to sum 5 numbers",
      "🎯 Trial 3: Count vowels with charAt() and conditions",
    ],
    xp_reward: 300,
    unlocked_after_lesson: "L2",
    difficulty: 'boss',
    concepts_used: ['Input/Output', 'Conditionals', 'Loops', 'String operations']
  },
  {
    id: "Q1",
    title: "⚔️ The Gatekeeper's Challenge",
    story_text: "🏰 Having mastered the greeting rune, you now face the Guild's Gatekeeper - a mystical being who tests newcomers with personalized challenges. The Gatekeeper reads your name and presents a custom welcome message, but only if you can prove your worth by handling multiple adventurers at once. Read the number of adventurers, then greet each one personally!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int count = sc.nextInt();
    sc.nextLine(); // consume newline
    // TODO: Greet each adventurer personally
    // Format: "Welcome to the guild, <name>! You are adventurer #<number>."
  }
}`,
    tests: [
      { 
        stdin: "2\nAlex\nSara\n", 
        expected: "Welcome to the guild, Alex! You are adventurer #1.\nWelcome to the guild, Sara! You are adventurer #2.\n" 
      },
      { 
        stdin: "3\nKnight\nMage\nRogue\n", 
        expected: "Welcome to the guild, Knight! You are adventurer #1.\nWelcome to the guild, Mage! You are adventurer #2.\nWelcome to the guild, Rogue! You are adventurer #3.\n" 
      },
    ],
    hints: [
      "🎯 Use a for loop to process each adventurer",
      "📝 Remember to consume the newline after reading the count",
      "✨ Track the adventurer number starting from 1",
    ],
    xp_reward: 100,
    unlocked_after_lesson: "L1",
    difficulty: 'easy',
    concepts_used: ['Input/Output', 'Loops', 'String formatting']
  },
  {
    id: "Q2",
    title: "⚡ The Crystal Cavern Expedition",
    story_text: "🔮 The Evenstone has revealed its secrets, but deeper in the Crystal Caverns lies a chamber filled with magical numbers. As the expedition leader, you must analyze a series of mystical numbers and report how many are even (blue crystals) versus odd (red crystals). The cavern spirits need this count to maintain the magical balance!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int count = sc.nextInt();
    // TODO: Count even and odd numbers, then report the results
    // Format: "Blue crystals: <even_count>, Red crystals: <odd_count>"
  }
}`,
    tests: [
      { 
        stdin: "5\n2\n7\n4\n9\n6\n", 
        expected: "Blue crystals: 3, Red crystals: 2\n" 
      },
      { 
        stdin: "4\n1\n3\n5\n7\n", 
        expected: "Blue crystals: 0, Red crystals: 4\n" 
      },
    ],
    hints: [
      "🔢 Use counters for even and odd numbers",
      "🔄 Loop through all numbers and check each one",
      "⚡ Remember: n % 2 == 0 means even",
    ],
    xp_reward: 125,
    unlocked_after_lesson: "L2",
    difficulty: 'easy',
    concepts_used: ['Conditionals', 'Loops', 'Counters']
  },
  {
    id: "Q3",
    title: "🌊 The Bridge Master's Trial",
    story_text: "🏗️ Having paid the River Toll, you've earned the respect of the Bridge Keeper. Now the Bridge Master challenges you to a greater test: calculate the toll for multiple bridges! Each bridge requires a toll equal to the sum from 1 to n, but you must process several bridges in one journey. Prove your mathematical prowess to become a certified Bridge Walker!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int bridges = sc.nextInt();
    // TODO: Calculate toll for each bridge and show total journey cost
    // For each bridge, output: "Bridge <number>: <toll> gold"
    // Finally output: "Total journey cost: <sum> gold"
  }
}`,
    tests: [
      { 
        stdin: "3\n1\n3\n5\n", 
        expected: "Bridge 1: 1 gold\nBridge 2: 6 gold\nBridge 3: 15 gold\nTotal journey cost: 22 gold\n" 
      },
      { 
        stdin: "2\n4\n2\n", 
        expected: "Bridge 1: 10 gold\nBridge 2: 3 gold\nTotal journey cost: 13 gold\n" 
      },
    ],
    hints: [
      "🌉 Process each bridge individually using the sum formula",
      "💰 Keep a running total of all tolls",
      "📊 Use the formula n*(n+1)/2 for efficiency",
    ],
    xp_reward: 150,
    unlocked_after_lesson: "L3",
    difficulty: 'medium',
    concepts_used: ['Loops', 'Mathematical formulas', 'Accumulation']
  },
  {
    id: "Q4",
    title: "🐉 The Dragon's Treasure Vault",
    story_text: "💎 The ancient dragon is impressed by your number-hunting skills! She grants you access to her legendary treasure vault, but with a challenge: find not just the largest treasure, but also the smallest, and calculate the total value of her hoard. The dragon's collection spans multiple treasure chests, each containing various gems. Prove yourself worthy of her ultimate treasure!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int chests = sc.nextInt();
    // TODO: For each chest, find min, max, and sum of treasures
    // Output format for each chest: "Chest <number>: Min=<min>, Max=<max>, Sum=<sum>"
    // Finally: "Dragon's total hoard value: <total_sum>"
  }
}`,
    tests: [
      { 
        stdin: "2\n3\n5\n2\n8\n4\n10\n1\n15\n7\n", 
        expected: "Chest 1: Min=2, Max=8, Sum=15\nChest 2: Min=1, Max=15, Sum=33\nDragon's total hoard value: 48\n" 
      },
    ],
    hints: [
      "📦 Process each chest separately with its own min/max/sum",
      "🔍 Initialize min with a large value, max with a small value",
      "💎 Keep track of the grand total across all chests",
    ],
    xp_reward: 175,
    unlocked_after_lesson: "L4",
    difficulty: 'medium',
    concepts_used: ['Nested loops', 'Min/Max finding', 'Multiple accumulators']
  },
  {
    id: "Q5",
    title: "🔮 The Oracle's Word Sanctuary",
    story_text: "🏛️ The Palindrome Oracle is so impressed with your skills that she invites you to her sacred Word Sanctuary. Here, she challenges you to process an entire collection of mystical words and determine which ones possess the palindrome property. Count the palindromes and reveal the longest one - it holds the key to ancient wisdom!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int wordCount = sc.nextInt();
    sc.nextLine(); // consume newline
    // TODO: Process all words, count palindromes, find the longest palindrome
    // Output: "Palindromes found: <count>"
    // Output: "Longest palindrome: <word>" (if any found, otherwise "none")
  }
}`,
    tests: [
      { 
        stdin: "5\nracecar\nhello\nmadam\nworld\nlevel\n", 
        expected: "Palindromes found: 3\nLongest palindrome: racecar\n" 
      },
      { 
        stdin: "3\nhello\nworld\njava\n", 
        expected: "Palindromes found: 0\nLongest palindrome: none\n" 
      },
    ],
    hints: [
      "🔄 Create a helper method to check if a word is a palindrome",
      "📏 Track the longest palindrome found so far",
      "📊 Count palindromes as you process each word",
    ],
    xp_reward: 200,
    unlocked_after_lesson: "L5",
    difficulty: 'hard',
    concepts_used: ['String manipulation', 'Methods', 'Conditional logic', 'Collections']
  },
  {
    id: "Q6",
    title: "🌻 The Fibonacci Garden's Grand Challenge",
    story_text: "🌺 The Garden Keeper is amazed by your mastery of the Fibonacci sequence! As a final test, she presents the Grand Challenge: given multiple starting positions, calculate the sum of Fibonacci numbers within specific ranges. This ancient ritual will determine if you're worthy of becoming a Garden Guardian and unlocking the deepest secrets of mathematical nature!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int queries = sc.nextInt();
    // TODO: For each query, calculate sum of Fibonacci numbers from position start to end (inclusive)
    // Input format per query: start_position end_position
    // Output format: "Range <start>-<end>: <sum>"
    // Finally: "Total of all ranges: <grand_total>"
  }
}`,
    tests: [
      { 
        stdin: "2\n0 3\n5 7\n", 
        expected: "Range 0-3: 4\nRange 5-7: 31\nTotal of all ranges: 35\n" 
      },
    ],
    hints: [
      "🌱 Pre-calculate Fibonacci numbers up to a reasonable limit",
      "📊 For each range, sum the Fibonacci numbers in that range",
      "⚡ Store Fibonacci numbers in an array for quick access",
      "🎯 F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=13...",
    ],
    xp_reward: 250,
    unlocked_after_lesson: "L6",
    difficulty: 'boss',
    concepts_used: ['Fibonacci sequence', 'Range calculations', 'Array storage', 'Multiple queries']
  },
  // Boss Battle after L4
  {
    id: "BOSS2",
    title: "🐲 The Algorithm Dragon Final Battle", 
    story_text: "🌋 The legendary Algorithm Dragon has awakened from its thousand-year slumber! This ancient beast guards the secrets of advanced programming and will only yield to those who can demonstrate complete mastery over loops, arrays, and mathematical operations. The dragon presents three ultimate challenges that combine everything you've learned. Defeat this mighty foe to earn the title of Code Warrior and unlock the deepest programming mysteries!",
    starter_code: `import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    // DRAGON BATTLE: Complete all three ultimate trials!
    
    // Trial 1: Array sorting - Read N numbers and output them sorted
    // Format: "Sorted: <num1> <num2> <num3>..."
    
    // Trial 2: Find the second largest number in an array
    // Format: "Second largest: <number>"
    
    // Trial 3: Calculate factorial of a number using loops
    // Format: "Factorial: <result>"
  }
}`,
    tests: [
      { 
        stdin: "4\n3\n1\n4\n2\n5\n", 
        expected: "Sorted: 1 2 3 4\nSecond largest: 3\nFactorial: 120\n" 
      },
    ],
    hints: [
      "🐲 Use Arrays.sort() for trial 1",
      "🔥 For trial 2: find max, then find largest number less than max", 
      "⚡ Trial 3: factorial = 1*2*3*...*n using a loop",
    ],
    xp_reward: 500,
    unlocked_after_lesson: "L4", 
    difficulty: 'boss',
    concepts_used: ['Arrays', 'Sorting', 'Loops', 'Mathematical operations', 'Multiple algorithms']
  },
];