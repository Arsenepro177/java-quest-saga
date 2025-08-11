import { SEO } from "@/components/SEO";

const Leaderboard = () => {
  const sample = [
    { username: "NovaCoder", xp: 150, level: 2 },
    { username: "Ada", xp: 125, level: 2 },
    { username: "JVMKnight", xp: 100, level: 2 },
  ];
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10">
      <SEO title="Leaderboard – Java Quest Saga" description="Top adventurers ranked by XP." />
      <h1 className="mb-6 text-3xl font-bold">Leaderboard</h1>
      <ol className="space-y-2">
        {sample.map((u, i) => (
          <li key={u.username} className="flex items-center justify-between rounded-md border p-3">
            <span className="font-medium">{i + 1}. {u.username}</span>
            <span className="text-sm text-muted-foreground">{u.xp} XP • L{u.level}</span>
          </li>
        ))}
      </ol>
    </main>
  );
};

export default Leaderboard;
