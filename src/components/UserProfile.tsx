import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { CardCollection } from "@/components/CardCollection";
import { Leaderboard } from "@/components/Leaderboard";
import { 
  User, 
  Trophy, 
  Target, 
  Calendar, 
  Zap, 
  BookOpen, 
  Award,
  Edit3,
  Save,
  X,
  Crown,
  Users
} from "lucide-react";

interface UserStats {
  xp: number;
  level: number;
  lessons_completed: number;
  total_playtime_minutes: number;
  current_streak: number;
  max_streak: number;
}

interface UserProfile {
  username: string | null;
  avatar_url: string | null;
}

export const UserProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile>({ username: null, avatar_url: null });
  const [stats, setStats] = useState<UserStats>({
    xp: 0,
    level: 1,
    lessons_completed: 0,
    total_playtime_minutes: 0,
    current_streak: 0,
    max_streak: 0
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    if (!user) return;

    try {
      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('username, avatar_url')
        .eq('id', user.id)
        .single();

      if (profileError && profileError.code !== 'PGRST116') {
        console.error('Error fetching profile:', profileError);
      } else if (profileData) {
        setProfile(profileData);
        setEditUsername(profileData.username || "");
      }

      // Fetch stats
      const { data: statsData, error: statsError } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (statsError && statsError.code !== 'PGRST116') {
        console.error('Error fetching stats:', statsError);
      } else if (statsData) {
        setStats(statsData);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          username: editUsername.trim() || null,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;

      setProfile(prev => ({ ...prev, username: editUsername.trim() || null }));
      setIsEditing(false);
      toast({ title: "Profile updated successfully!" });
    } catch (error: any) {
      toast({ 
        title: "Error updating profile", 
        description: error.message, 
        variant: "destructive" 
      });
    }
  };

  const getXPForNextLevel = (level: number) => level * 100;
  const getXPProgress = () => {
    const currentLevelXP = (stats.level - 1) * 100;
    const nextLevelXP = getXPForNextLevel(stats.level);
    const progressXP = stats.xp - currentLevelXP;
    const neededXP = nextLevelXP - currentLevelXP;
    return (progressXP / neededXP) * 100;
  };

  const getAchievements = () => {
    const achievements = [];
    if (stats.lessons_completed >= 5) achievements.push({ name: "First Steps", icon: "🎯" });
    if (stats.lessons_completed >= 10) achievements.push({ name: "Code Warrior", icon: "⚔️" });
    if (stats.current_streak >= 7) achievements.push({ name: "Week Streak", icon: "🔥" });
    if (stats.max_streak >= 30) achievements.push({ name: "Month Master", icon: "👑" });
    if (stats.xp >= 1000) achievements.push({ name: "XP Champion", icon: "🏆" });
    return achievements;
  };

  if (loading) {
    return (
      <Card className="animate-pulse">
        <CardContent className="p-6">
          <div className="h-20 bg-muted rounded"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="cards">Cards</TabsTrigger>
          <TabsTrigger value="leaderboard">Rankings</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Profile Header */}
          <Card className="game-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary-foreground">
            <User className="h-5 w-5" />
            Profile Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={profile.avatar_url || ""} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {profile.username?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    placeholder="Enter username"
                    className="max-w-xs"
                  />
                  <Button size="sm" onClick={updateProfile}>
                    <Save className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-primary-foreground">
                    {profile.username || "Anonymous Warrior"}
                  </h3>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
            
            <div className="text-right">
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-lg px-3 py-1">
                Level {stats.level}
              </Badge>
            </div>
          </div>
          
          {/* XP Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">XP Progress</span>
              <span className="text-primary-foreground font-medium">
                {stats.xp} / {getXPForNextLevel(stats.level)} XP
              </span>
            </div>
            <Progress value={getXPProgress()} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="game-card text-center">
          <CardContent className="p-4">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-primary-foreground">{stats.xp.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total XP</div>
          </CardContent>
        </Card>
        
        <Card className="game-card text-center">
          <CardContent className="p-4">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-primary-foreground">{stats.lessons_completed}</div>
            <div className="text-sm text-muted-foreground">Lessons</div>
          </CardContent>
        </Card>
        
        <Card className="game-card text-center">
          <CardContent className="p-4">
            <Calendar className="h-8 w-8 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-primary-foreground">{stats.current_streak}</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </CardContent>
        </Card>
        
        <Card className="game-card text-center">
          <CardContent className="p-4">
            <Zap className="h-8 w-8 mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-primary-foreground">{Math.floor(stats.total_playtime_minutes / 60)}h</div>
            <div className="text-sm text-muted-foreground">Study Time</div>
          </CardContent>
        </Card>
      </div>

          {/* Learning Progress */}
          <Card className="game-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary-foreground">
                <Target className="h-5 w-5" />
                Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lessons Completed</span>
                    <span className="text-primary-foreground font-medium">{stats.lessons_completed}/25</span>
                  </div>
                  <Progress value={(stats.lessons_completed / 25) * 100} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Streak</span>
                    <span className="text-primary-foreground font-medium">{stats.max_streak} days</span>
                  </div>
                  <Progress value={Math.min((stats.max_streak / 30) * 100, 100)} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cards">
          <CardCollection userLevel={stats.level} />
        </TabsContent>

        <TabsContent value="leaderboard">
          <Leaderboard />
        </TabsContent>

        <TabsContent value="achievements">
          {/* Achievements */}
          <Card className="game-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary-foreground">
                <Award className="h-5 w-5" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {getAchievements().map((achievement, index) => (
                  <div key={index} className="text-center p-3 game-surface rounded-lg">
                    <div className="text-2xl mb-1">{achievement.icon}</div>
                    <div className="text-xs text-primary-foreground font-medium">{achievement.name}</div>
                  </div>
                ))}
                {getAchievements().length === 0 && (
                  <div className="col-span-full text-center text-muted-foreground py-8">
                    Complete lessons to unlock achievements!
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};