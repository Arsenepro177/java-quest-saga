import { SEO } from "@/components/SEO";
import { UserProfile } from "@/components/UserProfile";
import { GameLayout } from "@/components/GameLayout";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <GameLayout>
        <SEO title="Profile – Java Quest Saga" description="View your learning progress and achievements" />
        
        <div className="max-w-2xl mx-auto text-center">
          <Card className="game-card">
            <CardContent className="p-12">
              <div className="text-6xl mb-4">🔒</div>
              <h1 className="text-2xl font-bold text-primary-foreground mb-4">Profile Access Required</h1>
              <p className="text-muted-foreground mb-6">
                Sign in to view your learning progress, achievements, and personalized statistics.
              </p>
              <Button asChild variant="hero">
                <Link to="/auth">Sign In to Continue</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </GameLayout>
    );
  }

  return (
    <GameLayout>
      <SEO title="Profile – Java Quest Saga" description="View your learning progress and achievements" />
      
      <div className="max-w-4xl mx-auto">
        <UserProfile />
      </div>
    </GameLayout>
  );
};

export default Profile;