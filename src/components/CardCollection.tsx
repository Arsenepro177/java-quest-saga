import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { gameCards, getRarityColor, getUnlockedCards, getLockedCards } from "@/lib/cardSystem";
import { Lock, Sword, Shield, Zap, BookOpen, Crown } from "lucide-react";

interface CardCollectionProps {
  userLevel: number;
}

export const CardCollection = ({ userLevel }: CardCollectionProps) => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const unlockedCards = getUnlockedCards(userLevel);
  const lockedCards = getLockedCards(userLevel);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'character': return <Crown className="h-4 w-4" />;
      case 'spell': return <Zap className="h-4 w-4" />;
      case 'artifact': return <BookOpen className="h-4 w-4" />;
      default: return <Crown className="h-4 w-4" />;
    }
  };

  const renderCard = (card: any, isLocked: boolean = false) => (
    <Card 
      key={card.id}
      className={`game-card cursor-pointer transition-all duration-300 hover:scale-105 ${
        isLocked ? 'opacity-50' : ''
      } ${selectedCard === card.id ? 'ring-2 ring-primary' : ''}`}
      onClick={() => !isLocked && setSelectedCard(selectedCard === card.id ? null : card.id)}
    >
      <CardHeader className="pb-3">
        <div className="aspect-square rounded-lg overflow-hidden mb-3 relative">
          {isLocked ? (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center">
              <Lock className="h-12 w-12 text-gray-600" />
            </div>
          ) : (
            <img 
              src={card.imageUrl} 
              alt={card.name}
              className="w-full h-full object-cover"
            />
          )}
          <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${getRarityColor(card.rarity)} text-white`}>
            {card.rarity.toUpperCase()}
          </div>
        </div>
        
        <CardTitle className="text-sm font-bold text-primary-foreground flex items-center gap-2">
          {getCategoryIcon(card.category)}
          {card.name}
        </CardTitle>
        
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Level {card.unlockLevel}
          </Badge>
          {card.attackPower && (
            <div className="flex items-center gap-1 text-red-400 text-xs">
              <Sword className="h-3 w-3" />
              {card.attackPower}
            </div>
          )}
          {card.defensePower && (
            <div className="flex items-center gap-1 text-blue-400 text-xs">
              <Shield className="h-3 w-3" />
              {card.defensePower}
            </div>
          )}
        </div>
      </CardHeader>

      {selectedCard === card.id && !isLocked && (
        <CardContent className="pt-0">
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground leading-relaxed">
              {card.description}
            </p>
            
            <div>
              <h4 className="text-sm font-semibold text-primary-foreground mb-2">Abilities:</h4>
              <div className="space-y-1">
                {card.abilities.map((ability: string, index: number) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <Zap className="h-3 w-3 text-yellow-400" />
                    <span className="text-muted-foreground">{ability}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary-foreground mb-2">Card Collection</h2>
        <p className="text-muted-foreground">
          Collect powerful cards by leveling up • {unlockedCards.length}/{gameCards.length} unlocked
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="game-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary-foreground">{unlockedCards.length}</div>
          <div className="text-sm text-muted-foreground">Unlocked</div>
        </div>
        <div className="game-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary-foreground">
            {unlockedCards.filter(c => c.rarity === 'rare').length + unlockedCards.filter(c => c.rarity === 'epic').length + unlockedCards.filter(c => c.rarity === 'legendary').length}
          </div>
          <div className="text-sm text-muted-foreground">Rare+</div>
        </div>
        <div className="game-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary-foreground">
            {unlockedCards.filter(c => c.category === 'character').length}
          </div>
          <div className="text-sm text-muted-foreground">Characters</div>
        </div>
        <div className="game-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary-foreground">{userLevel}</div>
          <div className="text-sm text-muted-foreground">Your Level</div>
        </div>
      </div>

      <Tabs defaultValue="unlocked" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="unlocked">
            Unlocked ({unlockedCards.length})
          </TabsTrigger>
          <TabsTrigger value="locked">
            Locked ({lockedCards.length})
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="unlocked" className="space-y-4">
          {unlockedCards.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {unlockedCards.map(card => renderCard(card, false))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Crown className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Complete lessons to unlock your first cards!</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="locked" className="space-y-4">
          {lockedCards.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {lockedCards.map(card => renderCard(card, true))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Crown className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Congratulations! You've unlocked all available cards!</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};