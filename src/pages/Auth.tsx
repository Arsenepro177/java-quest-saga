import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { toast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { APP_NAME } from "@/lib/arena/rules";

const Auth = () => {
  const navigate = useNavigate();
  const { session } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) {
      navigate("/", { replace: true });
    }
  }, [session, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast({ title: "Te revoilà, guerrier." });
        navigate("/", { replace: true });
      } else {
        const redirectUrl = `${window.location.origin}/`;
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectUrl },
        });
        if (error) throw error;
        toast({ title: "Vérifie tes e-mails", description: "Confirme ton adresse pour terminer l'inscription." });
      }
    } catch (err) {
      toast({ title: "Connexion impossible", description: err instanceof Error ? err.message : String(err), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-6 py-10">
      <SEO title={`Connexion | ${APP_NAME}`} description="Connecte-toi pour affronter d'autres joueurs et garder ta progression." />
      <h1 className="mb-2 text-4xl">{mode === "signin" ? "Connexion" : "Créer un compte"}</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        {mode === "signin" ? "Reprends le combat là où tu l'as laissé." : "Affronte d'autres joueurs et grimpe au classement."}
      </p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm">E-mail</label>
          <input id="email" type="email" autoComplete="email" className="w-full rounded-md border bg-background px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm">Mot de passe</label>
          <input id="password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} className="w-full rounded-md border bg-background px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn-attack w-full" disabled={loading}>
          {loading ? "Un instant…" : mode === "signin" ? "Se connecter" : "Créer le compte"}
        </button>
        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="w-full text-center text-sm text-muted-foreground underline"
        >
          {mode === "signin" ? "Pas encore de compte ? En créer un" : "Déjà un compte ? Se connecter"}
        </button>
      </form>
    </main>
  );
};

export default Auth;
