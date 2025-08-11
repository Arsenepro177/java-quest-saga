import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stub: store a fake session
    localStorage.setItem("session", JSON.stringify({ email }));
    alert("Logged in (stub). Connect Supabase for real auth.");
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-6 py-10">
      <SEO title="Login – Java Quest Saga" description="Sign in to save progress and earn XP." />
      <h1 className="mb-6 text-3xl font-bold">Login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm">Email</label>
          <input className="w-full rounded-md border bg-background px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="mb-1 block text-sm">Password</label>
          <input type="password" className="w-full rounded-md border bg-background px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        <Button type="submit" variant="hero" className="w-full">Login</Button>
        <p className="text-xs text-muted-foreground">Note: This is a demo. For real auth, connect Supabase in Lovable.</p>
      </form>
    </main>
  );
};

export default Auth;
