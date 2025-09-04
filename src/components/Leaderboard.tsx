import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Crown, Star, Zap, Target, Calendar } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

interface LeaderboardEntry {
  id: string;
  username: string | null;
  avatar_url: string | null;
  xp: number;
  level: number;
  lessons_completed: number;
  current_streak: number;
  max_streak: number;
  rank: number;
}

export const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRank, setUserRank] = useState<number | null>(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const { data: statsData, error } = await supabase
        .from('user_stats')
        .select(`
          user_id,
          xp,
          level,
          lessons_completed,
          current_streak,
          max_streak,
          profiles:user_id (username, avatar_url)
        `)
        .order('xp', { ascending: false })
        .limit(50);

      if (error) throw error;

      const formattedData = statsData?.map((entry: any, index: number) => ({
        id: entry.user_id,
        username: entry.profiles?.username || null,
        avatar_url: entry.profiles?.avatar_url || null,
        xp: entry.xp || 0,
        level: entry.level || 1,
        lessons_completed: entry.lessons_completed || 0,
        current_streak: entry.current_streak || 0,
        max_streak: entry.max_streak || 0,
        rank: index + 1
      })) || [];

      setLeaderboard(formattedData);

      // Find current user's rank
      if (user) {
        const userEntry = formattedData.find((entry: any) => entry.id === user.id);
        if (userEntry) {
          setUserRank(userEntry.rank);
        }
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
    return <Star className="h-4 w-4 text-muted-foreground" />;
  };

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      return (
        <Badge className={`${
          rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black' :
          rank === 2 ? 'bg-gradient-to-r from-gray-300 to-gray-500 text-black' :
          'bg-gradient-to-r from-amber-500 to-amber-700 text-black'
        } font-bold px-3 py-1`}>
          #{rank}
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="font-semibold">
        #{rank}
      </Badge>
    );
  };

  if (loading) {
    return (
      <Card className="game-card">
        <CardContent className="p-6">
          <div className="space-y-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="rounded-full bg-muted h-12 w-12"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary-foreground mb-2">Leaderboard</h2>
        <p className="text-muted-foreground">
          Compete with other Java warriors • {userRank ? `You're ranked #${userRank}` : 'Complete lessons to join'}
        </p>
      </div>

      {/* User's Current Rank */}
      {userRank && (
        <Card className="game-card border-2 border-primary/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getRankIcon(userRank)}
                <span className="text-lg font-bold text-primary-foreground">Your Rank: #{userRank}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
                <div className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  {leaderboard.find(entry => entry.id === user?.id)?.xp || 0} XP
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="game-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary-foreground">
            <Trophy className="h-5 w-5" />
            Top Java Warriors
          </CardTitle>
        </CardHeader>
        <CardContent>
          {leaderboard.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Trophy className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No warriors have joined the ranks yet!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {leaderboard.map((entry) => (
                <div 
                  key={entry.id}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                    entry.id === user?.id ? 'bg-primary/10 border border-primary/30' : 'game-surface'
                  } ${entry.rank <= 3 ? 'border border-yellow-500/30' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    {getRankIcon(entry.rank)}
                    {getRankBadge(entry.rank)}
                  </div>

                  <Avatar className="h-10 w-10">
                    <AvatarImage src={entry.avatar_url || ""} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {entry.username?.[0]?.toUpperCase() || "?"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-primary-foreground truncate">
                      {entry.username || "Anonymous Warrior"}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Level {entry.level} • {entry.lessons_completed} lessons completed
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Zap className="h-4 w-4" />
                      <span className="font-semibold">{entry.xp.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-green-400">
                      <Target className="h-4 w-4" />
                      <span>{entry.lessons_completed}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-orange-400">
                      <Calendar className="h-4 w-4" />
                      <span>{entry.current_streak}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* How to Climb Ranks */}
      <Card className="game-card">
        <CardHeader>
          <CardTitle className="text-primary-foreground">🎯 How to Climb the Ranks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-400" />
            <span>Complete lessons to earn XP and increase your rank</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-green-400" />
            <span>Finish more lessons to show your dedication</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-orange-400" />
            <span>Maintain daily streaks for consistency bonuses</span>
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            💡 Rankings are updated in real-time based on total XP earned
          </div>
        </CardContent>
      </Card>
    </div>
  );
};