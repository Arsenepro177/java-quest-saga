import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Shield, SeriesBar } from "@/components/game/Shield";
import { SEO } from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { useArena } from "@/hooks/arena-context";
import { useAuth } from "@/hooks/use-auth";
import { useTraining } from "@/hooks/use-training";
import { supabase } from "@/integrations/supabase/client";
import type { BattleView } from "@/lib/arena/backend";
import { challengeById } from "@/lib/arena/challenges";
import { APP_NAME, LANGUAGE_LABEL, leagueFor, type Language } from "@/lib/arena/rules";
import { training } from "@/lib/training";
import { cn } from "@/lib/utils";

const OUTCOME = { win: ["Victoire", "text-win"], loss: ["Défaite", "text-ember"], draw: ["Nul", "text-muted-foreground"] } as const;

const Profile = () => {
  const { user } = useAuth();
  const { me, mode, backend, refresh } = useArena();
  const { done } = useTraining();
  const [history, setHistory] = useState<BattleView[]>([]);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== "loading") void backend.history().then(setHistory).catch(() => setHistory([]));
  }, [backend, mode]);

  if (!me) return <main className="grid min-h-[60vh] place-items-center"><Loader2 className="h-8 w-8 animate-spin text-ember" aria-label="Chargement" /></main>;

  const rename = async (e: React.FormEvent) => {
    e.preventDefault();
    const username = name?.trim();
    if (!user || !username) return;
    const { error } = await supabase.from("profiles").upsert({ id: user.id, username });
    if (error) {
      toast({ title: error.code === "23505" ? "Ce nom est déjà pris." : `Nom non enregistré : ${error.message}`, variant: "destructive" });
      return;
    }
    toast({ title: "Nom de guerre enregistré." });
    setName(null);
    void refresh();
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <SEO title={`Donjon | ${APP_NAME}`} description="Ton niveau, ta série et tes derniers combats." />
      <header className="flex flex-wrap items-center gap-6">
        <Shield className="w-24"><span className="text-5xl text-white">{me.level}</span></Shield>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-4xl">{me.name}</h1>
          <p className="text-muted-foreground">{leagueFor(me.trophies).label}, <span className="text-trophy">{me.trophies} trophées</span></p>
          <p className="text-muted-foreground">Victoires : {me.wins}, défaites : {me.losses}, nuls : {me.draws}</p>
        </div>
        {mode === "guest" && <Link to="/auth" className="btn-attack">Créer un compte</Link>}
      </header>

      {mode === "online" && (
        <form onSubmit={rename} className="mt-6 flex max-w-md items-end gap-3">
          <label className="flex-1 text-sm">
            <span className="mb-1 block text-muted-foreground">Nom de guerre</span>
            <Input value={name ?? ""} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder={me.name} />
          </label>
          <button type="submit" disabled={!name?.trim()} className="h-10 rounded-md border px-4 font-medium hover:bg-accent disabled:opacity-50">Enregistrer</button>
        </form>
      )}

      <section className="mt-12">
        <h2 className="mb-4 text-2xl">Série du niveau {me.level}</h2>
        <SeriesBar progress={me} labels />
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl">Formations</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {(Object.keys(LANGUAGE_LABEL) as Language[]).map((l) => {
            const n = training.filter((x) => done.has(`${l}:${x.id}`)).length;
            return (
              <div key={l}>
                <p className="flex justify-between"><span>{LANGUAGE_LABEL[l]}</span><span className="text-muted-foreground">{n} sur {training.length}</span></p>
                <div className="mt-2 h-2 overflow-hidden rounded-sm bg-secondary"><div className="h-full bg-primary" style={{ width: `${(n / training.length) * 100}%` }} /></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl">Derniers combats</h2>
        {history.length === 0 ? (
          <p className="text-muted-foreground">Aucun combat pour l'instant. <Link to="/arena" className="text-ember underline underline-offset-4">Entrer dans l'arène</Link></p>
        ) : (
          <ul className="divide-y rounded-md border bg-card">
            {history.map((b) => {
              const [label, color] = OUTCOME[b.outcome!];
              const delta = b.reward?.delta ?? 0;
              return (
                <li key={b.id} className="flex items-center gap-4 px-4 py-3">
                  <span className={cn("w-16 shrink-0 font-display text-lg", color)}>{label}</span>
                  <span className="min-w-0 flex-1"><span className="block truncate">{b.opponent.name}, niv. {b.opponent.level}</span><span className="block truncate text-sm text-muted-foreground">{challengeById(b.challengeId)?.title}</span></span>
                  <span className="font-display text-lg text-trophy">{delta > 0 ? "+" : ""}{delta}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
};

export default Profile;
