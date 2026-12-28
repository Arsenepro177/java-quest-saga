import { GraduationCap, Castle, LogOut, Swords, Trophy, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { APP_NAME } from "@/lib/arena/rules";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/base", label: "Base", icon: Castle },
  { to: "/learn", label: "Learn", icon: GraduationCap },
  { to: "/arena", label: "Arena", icon: Swords },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
];

export const Navbar = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) return toast({ title: "Could not sign out", description: error.message, variant: "destructive" });
    toast({ title: "Signed out. See you soon, warrior." });
    navigate("/");
  };

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <header className="sticky top-0 z-40 h-16 border-b bg-background">
        <nav aria-label="Main" className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-2xl">
            <img src="/shield.svg" alt="" className="h-8" /> {APP_NAME}
          </Link>
          <div className="hidden gap-1 md:flex">
            {LINKS.map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => cn("rounded-md px-3 py-2 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring", isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground")}>{label}</NavLink>
            ))}
          </div>
          <div className="flex min-w-24 items-center justify-end gap-2">
            {!loading && (user ? (
              <button type="button" onClick={handleLogout} className="flex items-center gap-2 rounded-md px-2 py-2 text-muted-foreground hover:text-foreground"><LogOut className="h-5 w-5" aria-hidden="true" /> <span className="sr-only lg:not-sr-only">Sign out</span></button>
            ) : (
              <>
                <Link to="/login" className="rounded-md px-3 py-2 font-medium text-muted-foreground hover:text-foreground">Sign in</Link>
                <Link to="/signup" className="hidden rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:brightness-110 sm:block">Sign up</Link>
              </>
            ))}
          </div>
        </nav>
      </header>
      <nav aria-label="Main, mobile" className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => cn("flex flex-col items-center justify-center gap-0.5 text-xs", isActive ? "text-ember" : "text-muted-foreground")}>
            <Icon className="h-5 w-5" aria-hidden="true" /> {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
};
