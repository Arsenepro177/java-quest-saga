import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export const Navbar = () => {
  const { user } = useAuth();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({ title: "Logout failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Signed out", description: "See you soon!" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-bold text-lg tracking-tight">
          Java Quest Saga
        </Link>
        <div className="flex items-center gap-3">
          <NavLink to="/lessons" className={({isActive})=> isActive ? "underline" : ""}>Lessons</NavLink>
          <NavLink to="/quests" className={({isActive})=> isActive ? "underline" : ""}>Quests</NavLink>
          <NavLink to="/leaderboard" className={({isActive})=> isActive ? "underline" : ""}>Leaderboard</NavLink>
          {user && <NavLink to="/profile" className={({isActive})=> isActive ? "underline" : ""}>Profile</NavLink>}
          {!user ? (
            <NavLink to="/auth" className={({isActive})=> isActive ? "underline" : ""}>Login</NavLink>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{user.email}</span>
              <Button variant="subtle" size="sm" onClick={handleLogout}>Logout</Button>
            </div>
          )}
          <Button asChild variant="hero" size="sm"><Link to="/lessons">Start</Link></Button>
        </div>
      </nav>
    </header>
  );
};
