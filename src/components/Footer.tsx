import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/arena/rules";

const LINKS = [["/learn", "Learn"], ["/arena", "Arena"], ["/leaderboard", "Leaderboard"], ["/archive", "Java archive"]];

export const Footer = () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-8 text-muted-foreground">
      <p className="font-display text-xl text-foreground">{APP_NAME}</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        {LINKS.map(([to, label]) => <Link key={to} to={to} className="hover:text-foreground">{label}</Link>)}
        <a href="https://github.com/Arsenepro177/java-quest-saga" className="hover:text-foreground">Source code</a>
      </nav>
    </div>
  </footer>
);
