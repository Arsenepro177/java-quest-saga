import javaHero from "@/assets/java-hero.jpg";
import syntaxBoss from "@/assets/syntax-boss.jpg";
import algorithmDragon from "@/assets/algorithm-dragon.jpg";
import loopGuardian from "@/assets/loop-guardian.jpg";
import methodMage from "@/assets/method-mage.jpg";

interface CharacterCardProps {
  name: string;
  image: string;
  level?: number;
  type: "hero" | "boss" | "companion" | "mage";
  health?: number;
  power?: number;
  description: string;
  isOwned?: boolean;
  onClick?: () => void;
}

export const CharacterCard = ({
  name,
  image,
  level = 1,
  type,
  health,
  power,
  description,
  isOwned = false,
  onClick
}: CharacterCardProps) => {
  const getCardBorder = () => {
    switch (type) {
      case "hero": return "border-blue-400/50 bg-gradient-to-b from-blue-900/30 to-blue-800/20";
      case "boss": return "border-red-400/50 bg-gradient-to-b from-red-900/30 to-red-800/20";
      case "companion": return "border-green-400/50 bg-gradient-to-b from-green-900/30 to-green-800/20";
      case "mage": return "border-purple-400/50 bg-gradient-to-b from-purple-900/30 to-purple-800/20";
      default: return "border-gray-400/50 bg-gradient-to-b from-gray-900/30 to-gray-800/20";
    }
  };

  return (
    <div 
      className={`relative w-48 h-72 rounded-lg border-2 ${getCardBorder()} game-card cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl ${isOwned ? '' : 'opacity-60'}`}
      onClick={onClick}
    >
      {/* Character Image */}
      <div className="relative h-40 overflow-hidden rounded-t-md">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
        
        {/* Level Badge */}
        <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">
          LV {level}
        </div>
        
        {/* Owned Status */}
        {isOwned && (
          <div className="absolute top-2 right-2 bg-green-400 text-black text-xs font-bold px-2 py-1 rounded-full">
            ✓
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-primary-foreground text-center">{name}</h3>
        
        {/* Stats */}
        {(health || power) && (
          <div className="flex justify-between text-sm">
            {health && (
              <div className="flex items-center gap-1 text-red-400">
                <span>❤️</span>
                <span>{health}</span>
              </div>
            )}
            {power && (
              <div className="flex items-center gap-1 text-yellow-400">
                <span>⚡</span>
                <span>{power}</span>
              </div>
            )}
          </div>
        )}
        
        <p className="text-xs text-muted-foreground text-center leading-tight">
          {description}
        </p>
      </div>
      
      {/* Card Frame Effect */}
      <div className="absolute inset-0 rounded-lg pointer-events-none">
        <div className="absolute inset-1 rounded-md border border-yellow-400/20"></div>
      </div>
    </div>
  );
};

export const CharacterCollection = () => {
  const characters = [
    {
      name: "Java Hero",
      image: javaHero,
      type: "hero" as const,
      level: 5,
      health: 100,
      power: 85,
      description: "Master of object-oriented programming. Wields the power of polymorphism and inheritance.",
      isOwned: true
    },
    {
      name: "Loop Guardian",
      image: loopGuardian,
      type: "companion" as const,
      level: 3,
      health: 60,
      power: 40,
      description: "Faithful companion that helps iterate through any challenge. Expert in for and while loops.",
      isOwned: true
    },
    {
      name: "Method Mage",
      image: methodMage,
      type: "mage" as const,
      level: 4,
      health: 70,
      power: 95,
      description: "Arcane master of function calls and method signatures. Can cast powerful algorithmic spells.",
      isOwned: false
    },
    {
      name: "Syntax Error Demon",
      image: syntaxBoss,
      type: "boss" as const,
      level: 10,
      health: 200,
      power: 150,
      description: "Corrupts code with missing semicolons and malformed brackets. Defeat it to master Java syntax!",
      isOwned: false
    },
    {
      name: "Algorithm Dragon",
      image: algorithmDragon,
      type: "boss" as const,
      level: 15,
      health: 300,
      power: 200,
      description: "Ancient beast that guards the secrets of efficient algorithms. Only true masters can face it.",
      isOwned: false
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary-foreground mb-2">Character Collection</h2>
        <p className="text-muted-foreground">Unlock powerful allies and face mighty bosses in your Java journey</p>
      </div>
      
      <div className="flex flex-wrap gap-6 justify-center">
        {characters.map((character, index) => (
          <CharacterCard
            key={index}
            {...character}
            onClick={() => console.log(`Selected ${character.name}`)}
          />
        ))}
      </div>
    </div>
  );
};