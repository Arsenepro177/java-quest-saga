import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, Trophy } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  progress?: number;
  xpReward: number;
  timeEstimate?: string;
  difficulty?: "easy" | "medium" | "hard" | "boss";
  isCompleted?: boolean;
  isLocked?: boolean;
  onStart: () => void;
  children?: React.ReactNode;
}

export const GameCard = ({
  title,
  description,
  progress = 0,
  xpReward,
  timeEstimate,
  difficulty = "easy",
  isCompleted = false,
  isLocked = false,
  onStart,
  children
}: GameCardProps) => {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "easy": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "hard": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "boss": return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <Card className={`game-card transition-all duration-300 hover:scale-[1.02] ${isLocked ? 'opacity-60' : ''}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg font-bold text-primary-foreground flex items-center gap-2">
              {title}
              {isCompleted && <Trophy className="h-4 w-4 text-yellow-400" />}
            </CardTitle>
            {progress > 0 && (
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">{progress}% completed</div>
                <div className="progress-xp rounded-full h-2 overflow-hidden">
                  <div 
                    className="progress-fill h-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          <Badge className={getDifficultyColor(difficulty)} variant="outline">
            {difficulty.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            {timeEstimate && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" />
                {timeEstimate}
              </div>
            )}
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="h-3 w-3" />
              {xpReward} XP
            </div>
          </div>
        </div>

        {children}
        
        <Button 
          className="w-full font-semibold"
          variant={isLocked ? "outline" : "game"}
          onClick={onStart}
          disabled={isLocked}
        >
          {isLocked ? "🔒 Locked" : isCompleted ? "Play Again" : "Start Adventure"}
        </Button>
      </CardContent>
    </Card>
  );
};