import { useQuery } from "@tanstack/react-query";
import { Loader2, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Shield } from "@/components/game/Shield";
import { SEO } from "@/components/SEO";
import { useAuth } from "@/hooks/use-auth";
import { ArenaNotInstalled, fetchRanking } from "@/lib/arena/backend";
import { APP_NAME, leagueFor } from "@/lib/arena/rules";
import { cn } from "@/lib/utils";

const Leaderboard = () => {
  const { user } = useAuth();
  const { data, error, isPending } = useQuery({
    queryKey: ["arena-ranking"],
    queryFn: fetchRanking,
    retry: (n, e) => !(e instanceof ArenaNotInstalled) && n < 2,
  });

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <SEO title={`Leaderboard | ${APP_NAME}`} description="The best warriors in the arena." />
      <h1 className="text-4xl">Leaderboard</h1>
      <p className="mt-1 text-muted-foreground">The 50 warriors with the most trophies.</p>
      {isPending && <Loader2 className="mt-10 h-8 w-8 animate-spin text-ember" aria-label="Loading" />}
      {error && (
        <p className="mt-10">{error instanceof ArenaNotInstalled ? "The leaderboard opens together with duels between players." : `Leaderboard unavailable: ${error.message}`}</p>
      )}
      {data?.length === 0 && (
        <div className="mt-10"><p className="mb-4">Nobody has fought yet. First place is free.</p><Link to="/arena" className="btn-attack">Attack</Link></div>
      )}
      {data && data.length > 0 && (
        <ol className="mt-8 divide-y rounded-md border bg-card">
          {data.map((r, i) => (
            <li key={r.user_id} className={cn("flex items-center gap-4 px-4 py-3", r.user_id === user?.id && "bg-accent")}>
              <span className={cn("w-8 text-right font-display text-xl", i < 3 ? "text-trophy" : "text-muted-foreground")}>{i + 1}</span>
              <Shield tone={i < 3 ? "red" : "steel"} className="w-9"><span className="text-white">{r.level}</span></Shield>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{r.name}{r.user_id === user?.id && " (you)"}</span>
                <span className="text-sm text-muted-foreground">{leagueFor(r.trophies).label}</span>
              </span>
              <span className="flex items-center gap-1.5 font-display text-xl text-trophy"><Trophy className="h-4 w-4" aria-label="Trophies" /> {r.trophies}</span>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
};

export default Leaderboard;
