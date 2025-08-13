import { useEffect, useState } from "react";
import { SEO } from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Crown, Medal, Star, Zap, Calendar, Target } from "lucide-react";

type LeaderboardEntry = {
  username: string | null;
  xp: number;
  level: number;
  lessons_completed: number;
  current_streak: number;
  max_streak: number;
  user_id: string;
};

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const { data, error } = await supabase
        .from('user_stats')
        .select(`
          xp,
          level,
          lessons_completed,
          current_streak,
          max_streak,
          user_id,
          profiles!inner (username)
        `)
        .order('xp', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error fetching leaderboard:', error);
      } else {
        const formattedData = data?.map(entry => ({
          username: entry.profiles.username,
          xp: entry.xp,
          level: entry.level,
          lessons_completed: entry.lessons_completed,
          current_streak: entry.current_streak,
          max_streak: entry.max_streak,
          user_id: entry.user_id
        })) || [];
        setLeaderboard(formattedData);
      }
      setLoading(false);
    };

    fetchLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2: return <Medal className="h-5 w-5 text-gray-400" />;
      case 3: return <Trophy className="h-5 w-5 text-amber-600" />;
      default: return <Star className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      const colors = ["bg-gradient-to-r from-yellow-400 to-yellow-600", "bg-gradient-to-r from-gray-300 to-gray-500", "bg-gradient-to-r from-amber-400 to-amber-600"];
      return <Badge className={`${colors[rank - 1]} text-white font-bold`}>#{rank}</Badge>;
    }
    return <Badge variant="secondary">#{rank}</Badge>;
  };

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <SEO title="Hall of Code Champions – Java Quest Saga" description="Witness the legendary Java warriors who've mastered the ancient arts of programming." />
      
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          🏆 Hall of Code Champions
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Behold the legendary warriors who have conquered the most challenging Java quests. 
          Will you rise through the ranks to claim your place among the elite?
        </p>
      </div>

      {loading ? (
        <div className="grid gap-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : leaderboard.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Trophy className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Champions Yet</h3>
            <p className="text-muted-foreground">Be the first to complete some lessons and claim your spot!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {leaderboard.map((entry, index) => {
            const rank = index + 1;
            const isCurrentUser = user?.id === entry.user_id;
            
            return (
              <Card key={entry.user_id} className={`transition-all hover:shadow-lg ${isCurrentUser ? 'ring-2 ring-primary bg-primary/5' : ''} ${rank <= 3 ? 'border-2 border-gradient-to-r from-yellow-400 to-yellow-600' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        {getRankIcon(rank)}
                        {getRankBadge(rank)}
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`font-bold ${isCurrentUser ? 'text-primary' : ''} ${rank <= 3 ? 'text-lg' : ''}`}>
                            {entry.username || 'Anonymous Warrior'}
                          </h3>
                          {isCurrentUser && <Badge variant="outline">You</Badge>}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            Level {entry.level}
                          </span>
                          <span className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            {entry.lessons_completed} lessons
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {entry.current_streak} day streak
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`font-bold ${rank <= 3 ? 'text-xl' : 'text-lg'}`}>
                        {entry.xp.toLocaleString()} XP
                      </div>
                      {entry.max_streak > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Max streak: {entry.max_streak} days
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
      
      <div className="mt-12 text-center">
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Trophy className="h-5 w-5" />
              Climb the Ranks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Complete lessons, maintain daily streaks, and master new Java concepts to earn XP and rise through the ranks!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center gap-2">
                <Target className="h-4 w-4 text-green-500" />
                <span>Complete lessons: +50-100 XP</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span>Daily streak bonus: +10 XP</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Star className="h-4 w-4 text-purple-500" />
                <span>Perfect solutions: +25 XP</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Leaderboard;
