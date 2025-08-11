import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-bold text-lg tracking-tight">
          Java Quest Saga
        </Link>
        <div className="flex items-center gap-3">
          <NavLink to="/lessons" className={({isActive})=> isActive ? "underline" : ""}>Lessons</NavLink>
          <NavLink to="/leaderboard" className={({isActive})=> isActive ? "underline" : ""}>Leaderboard</NavLink>
          <NavLink to="/auth" className={({isActive})=> isActive ? "underline" : ""}>Login</NavLink>
          <Button asChild variant="hero" size="sm"><Link to="/lessons">Start</Link></Button>
        </div>
      </nav>
    </header>
  );
};
