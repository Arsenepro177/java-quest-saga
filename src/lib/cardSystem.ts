export interface GameCard {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockLevel: number;
  imageUrl: string;
  abilities: string[];
  attackPower?: number;
  defensePower?: number;
  category: 'character' | 'spell' | 'artifact';
}

export const gameCards: GameCard[] = [
  {
    id: 'java-hero',
    name: 'Java Hero',
    description: 'A brave warrior who wields the power of object-oriented programming to vanquish bugs and errors.',
    rarity: 'common',
    unlockLevel: 1,
    imageUrl: '/src/assets/java-hero.jpg',
    abilities: ['System.out.println()', 'String Concatenation', 'Variable Declaration'],
    attackPower: 85,
    defensePower: 70,
    category: 'character'
  },
  {
    id: 'syntax-boss',
    name: 'Syntax Error Monster',
    description: 'A fearsome beast that feeds on coding mistakes and grows stronger with each semicolon forgotten.',
    rarity: 'rare',
    unlockLevel: 3,
    imageUrl: '/src/assets/syntax-boss.jpg',
    abilities: ['Syntax Terror', 'Compilation Chaos', 'Missing Bracket Attack'],
    attackPower: 120,
    defensePower: 95,
    category: 'character'
  },
  {
    id: 'algorithm-dragon',
    name: 'Algorithm Dragon',
    description: 'An ancient dragon that has mastered the art of efficient algorithms and data structures.',
    rarity: 'epic',
    unlockLevel: 5,
    imageUrl: '/src/assets/algorithm-dragon.jpg',
    abilities: ['Binary Search Breath', 'Sorting Storm', 'Time Complexity Mastery'],
    attackPower: 150,
    defensePower: 130,
    category: 'character'
  },
  {
    id: 'loop-guardian',
    name: 'Loop Guardian',
    description: 'A mystical guardian that protects the sacred knowledge of iteration and recursive thinking.',
    rarity: 'rare',
    unlockLevel: 4,
    imageUrl: '/src/assets/loop-guardian.jpg',
    abilities: ['Infinite Loop Shield', 'For Each Strike', 'While Loop Whirlwind'],
    attackPower: 110,
    defensePower: 140,
    category: 'character'
  },
  {
    id: 'method-mage',
    name: 'Method Mage',
    description: 'A wise sorcerer who has unlocked the secrets of modular programming and reusable code spells.',
    rarity: 'epic',
    unlockLevel: 7,
    imageUrl: '/src/assets/method-mage.jpg',
    abilities: ['Function Summoning', 'Parameter Passing', 'Return Value Mastery'],
    attackPower: 140,
    defensePower: 110,
    category: 'character'
  },
  // Spell Cards
  {
    id: 'debugging-spell',
    name: 'Debugging Spell',
    description: 'A powerful incantation that reveals hidden bugs and logical errors in your code.',
    rarity: 'common',
    unlockLevel: 2,
    imageUrl: '/src/assets/debugging-spell.jpg',
    abilities: ['Bug Detection', 'Stack Trace Vision', 'Error Highlight'],
    category: 'spell'
  },
  {
    id: 'refactor-ritual',
    name: 'Refactor Ritual',
    description: 'An ancient ritual that transforms messy code into clean, maintainable masterpieces.',
    rarity: 'rare',
    unlockLevel: 6,
    imageUrl: '/src/assets/refactor-ritual.jpg',
    abilities: ['Code Cleanup', 'Structure Optimization', 'Performance Boost'],
    category: 'spell'
  },
  // Artifact Cards
  {
    id: 'ide-throne',
    name: 'IDE Throne',
    description: 'The legendary development environment that enhances all coding abilities.',
    rarity: 'legendary',
    unlockLevel: 10,
    imageUrl: '/src/assets/ide-throne.jpg',
    abilities: ['Auto-complete Mastery', 'Syntax Highlighting', 'Instant Compilation'],
    category: 'artifact'
  },
  {
    id: 'stack-overflow-tome',
    name: 'Stack Overflow Tome',
    description: 'A mystical book containing the collective knowledge of developers worldwide.',
    rarity: 'epic',
    unlockLevel: 8,
    imageUrl: '/src/assets/stack-overflow-tome.jpg',
    abilities: ['Instant Answers', 'Code Examples', 'Community Wisdom'],
    category: 'artifact'
  }
];

export const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'common': return 'from-gray-400 to-gray-600 border-gray-500';
    case 'rare': return 'from-blue-400 to-blue-600 border-blue-500';
    case 'epic': return 'from-purple-400 to-purple-600 border-purple-500';
    case 'legendary': return 'from-yellow-400 to-yellow-600 border-yellow-500';
    default: return 'from-gray-400 to-gray-600 border-gray-500';
  }
};

export const getUnlockedCards = (userLevel: number) => {
  return gameCards.filter(card => card.unlockLevel <= userLevel);
};

export const getLockedCards = (userLevel: number) => {
  return gameCards.filter(card => card.unlockLevel > userLevel);
};