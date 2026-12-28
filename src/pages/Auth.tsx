import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Shield } from "@/components/game/Shield";
import { SEO } from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { APP_NAME } from "@/lib/arena/rules";

type View = "login" | "signup" | "forgot" | "reset";

const COPY: Record<View, { title: string; text: string; submit: string }> = {
  login: { title: "Sign in", text: "Pick up the fight where you left it.", submit: "Sign in" },
  signup: { title: "Create your account", text: "Duel other players, climb the ranking and keep your progress.", submit: "Create account" },
  forgot: { title: "Forgot your password?", text: "Enter your email and we will send you a link to choose a new one.", submit: "Send the link" },
  reset: { title: "Choose a new password", text: "Use at least 8 characters.", submit: "Save password" },
};

const Auth = ({ view }: { view: View }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { session, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const copy = COPY[view];
  // Only paths inside the app: "//host" would leave it.
  const wanted = params.get("next") ?? "";
  const next = /^\/(?![/\\])/.test(wanted) ? wanted : "/base";
  const keepNext = params.size ? `?${params}` : "";

  useEffect(() => {
    if (session && view !== "reset") navigate(next, { replace: true });
  }, [session, view, next, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const home = `${window.location.origin}/`;
    const { error } = await {
      login: () => supabase.auth.signInWithPassword({ email, password }),
      signup: () => supabase.auth.signUp({ email, password, options: { emailRedirectTo: home } }),
      forgot: () => supabase.auth.resetPasswordForEmail(email, { redirectTo: home }),
      reset: () => supabase.auth.updateUser({ password }),
    }[view]();
    setBusy(false);
    if (error) return setError(error.message);
    if (view === "signup" || view === "forgot") setSent(true);
    if (view === "reset") {
      toast({ title: "Password saved." });
      navigate("/base", { replace: true });
    }
  };

  return (
    <main id="main" className="mx-auto min-h-[calc(100svh-12rem)] max-w-md px-4 py-14">
      <SEO title={`${copy.title} | ${APP_NAME}`} description={copy.text} />
      <Shield className="w-14" />
      {sent ? (
        <div role="status">
          <h1 className="mt-5 text-4xl">Check your email</h1>
          <p className="mt-2 text-muted-foreground">
            {view === "signup" ? `We sent a confirmation link to ${email}. Open it to activate your account.` : `If an account exists for ${email}, a link is on its way.`}
          </p>
          <Link to="/arena" className="btn-stone mt-8">Fight the computer meanwhile</Link>
        </div>
      ) : view === "reset" && !loading && !session ? (
        <>
          <h1 className="mt-5 text-4xl">This link has expired</h1>
          <p className="mt-2 text-muted-foreground">Ask for a new one to choose your password.</p>
          <Link to="/forgot-password" className="btn-stone mt-8">Get a new link</Link>
        </>
      ) : (
        <>
          <h1 className="mt-5 text-4xl">{copy.title}</h1>
          <p className="mb-8 mt-2 text-muted-foreground">{copy.text}</p>
          <form onSubmit={submit} className="space-y-5">
            {view !== "reset" && (
              <label className="block">
                <span className="mb-1.5 block font-medium">Email</span>
                <Input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 bg-card text-base" />
              </label>
            )}
            {view !== "forgot" && (
              <div>
                <div className="mb-1.5 flex justify-between"><label htmlFor="password" className="font-medium">Password</label>
                  {view === "login" && <Link to="/forgot-password" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">Forgot it?</Link>}
                </div>
                <Input id="password" type="password" autoComplete={view === "login" ? "current-password" : "new-password"} minLength={view === "login" ? undefined : 8} required value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 bg-card text-base" />
                {view === "signup" && <p className="mt-1.5 text-sm text-muted-foreground">At least 8 characters.</p>}
              </div>
            )}
            {error && <p role="alert" className="text-ember">{error}</p>}
            <button type="submit" className="btn-attack w-full" disabled={busy}>{busy ? "One moment…" : copy.submit}</button>
          </form>
          {view === "login" && <p className="mt-8 text-muted-foreground">New here? <Link to={`/signup${keepNext}`} className="text-foreground underline underline-offset-4">Create an account</Link></p>}
          {view === "signup" && <p className="mt-8 text-muted-foreground">Already a warrior? <Link to={`/login${keepNext}`} className="text-foreground underline underline-offset-4">Sign in</Link></p>}
          {view === "forgot" && <p className="mt-8"><Link to="/login" className="text-muted-foreground underline underline-offset-4 hover:text-foreground">Back to sign in</Link></p>}
        </>
      )}
    </main>
  );
};

export default Auth;
