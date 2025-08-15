import battleArena from "@/assets/battle-arena.jpg";
import javaHero from "@/assets/java-hero.jpg";
import loopGuardian from "@/assets/loop-guardian.jpg";

interface BattleSlotProps {
  character?: {
    name: string;
    image: string;
    health: number;
    maxHealth: number;
  };
  isPlayerSlot?: boolean;
}

const BattleSlot = ({ character, isPlayerSlot = false }: BattleSlotProps) => {
  return (
    <div className={`relative w-24 h-32 rounded-lg border-2 ${isPlayerSlot ? 'border-blue-400/50' : 'border-red-400/50'} game-surface overflow-hidden transition-all duration-300 hover:scale-105`}>
      {character ? (
        <>
          <img 
            src={character.image} 
            alt={character.name}
            className="w-full h-full object-cover"
          />
          
          {/* Health Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-1">
            <div className="w-full bg-gray-600 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full transition-all duration-500 ${isPlayerSlot ? 'bg-green-400' : 'bg-red-400'}`}
                style={{ width: `${(character.health / character.maxHealth) * 100}%` }}
              />
            </div>
            <div className="text-xs text-white text-center mt-0.5 font-bold">
              {character.health}/{character.maxHealth}
            </div>
          </div>
          
          {/* Glow Effect */}
          <div className={`absolute inset-0 ${isPlayerSlot ? 'shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'shadow-[0_0_20px_rgba(239,68,68,0.5)]'} rounded-lg pointer-events-none`}></div>
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <div className="text-2xl mb-1">+</div>
            <div className="text-xs">Empty</div>
          </div>
        </div>
      )}
    </div>
  );
};

export const BattleArena = () => {
  const playerTeam = [
    {
      name: "Java Hero",
      image: javaHero,
      health: 85,
      maxHealth: 100
    },
    {
      name: "Loop Guardian", 
      image: loopGuardian,
      health: 60,
      maxHealth: 60
    }
  ];

  const enemyTeam = [
    {
      name: "Syntax Error",
      image: "/api/placeholder/100/100",
      health: 150,
      maxHealth: 200
    }
  ];

  return (
    <div className="relative w-full h-96 rounded-lg overflow-hidden" style={{
      backgroundImage: `url(${battleArena})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Battle Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8">
        {/* Enemy Team (Top) */}
        <div className="flex justify-center gap-4">
          <h3 className="text-white font-bold mb-2 w-full text-center">Enemy Forces</h3>
          <div className="flex gap-4 justify-center">
            {[...Array(3)].map((_, i) => (
              <BattleSlot 
                key={`enemy-${i}`}
                character={enemyTeam[i]}
                isPlayerSlot={false}
              />
            ))}
          </div>
        </div>

        {/* Battle Status */}
        <div className="text-center">
          <div className="bg-black/70 rounded-lg p-4 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">⚔️ BATTLE PHASE</h2>
            <p className="text-white text-sm">
              Your Java Hero prepares to cast <span className="text-blue-400 font-semibold">println()</span> spell!
            </p>
            <div className="mt-3 flex justify-center gap-2">
              <button className="btn-game px-4 py-2 rounded text-sm">
                🎯 Attack
              </button>
              <button className="btn-subtle px-4 py-2 rounded text-sm">
                🛡️ Defend  
              </button>
            </div>
          </div>
        </div>

        {/* Player Team (Bottom) */}
        <div className="flex justify-center gap-4">
          <div className="flex gap-4 justify-center">
            {[...Array(3)].map((_, i) => (
              <BattleSlot 
                key={`player-${i}`}
                character={playerTeam[i]}
                isPlayerSlot={true}
              />
            ))}
          </div>
          <h3 className="text-white font-bold mb-2 w-full text-center">Your Team</h3>
        </div>
      </div>
    </div>
  );
};