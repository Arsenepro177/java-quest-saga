import { GraduationCap, Home, LogOut, Swords, Trophy, User } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { APP_NAME } from "@/lib/arena/rules";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Camp", icon: Home },
  { to: "/formations", label: "Formations", icon: GraduationCap },
  { to: "/arena", label: "Arène", icon: Swords },
  { to: "/leaderboard", label: "Classement", icon: Trophy },
  { to: "/profile", label: "Donjon", icon: User },
];

export const Navbar = () => {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  // En combat, tout l'écran est pour le code.
  if (pathname.startsWith("/combat/")) return null;

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    toast(error ? { title: "Déconnexion impossible", description: error.message, variant: "destructive" } : { title: "À bientôt, guerrier." });
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b bg-background">
        <nav aria-label="Principal" className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-4">
          <Link to="/" className="flex items-center gap-2 font-display text-2xl tracking-wide">
            <img src="/shield.svg" alt="" className="h-8" /> {APP_NAME}
          </Link>
          <div className="hidden gap-1 md:flex">
            {LINKS.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => cn("rounded-md px-3 py-2 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring", isActive ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground")}>{label}</NavLink>
            ))}
          </div>
          {!loading && (user ? (
            <button type="button" onClick={handleLogout} aria-label="Se déconnecter" title="Se déconnecter" className="rounded-md p-2 text-muted-foreground hover:text-foreground"><LogOut className="h-5 w-5" /></button>
          ) : (
            <Link to="/auth" className="rounded-md border px-4 py-2 font-medium hover:bg-accent">Connexion</Link>
          ))}
        </nav>
      </header>
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => cn("flex flex-col items-center justify-center gap-0.5 text-xs", isActive ? "text-ember" : "text-muted-foreground")}>
            <Icon className="h-5 w-5" aria-hidden="true" /> {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
};
