import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";
import { ArenaNotInstalled, guestBackend, onlineBackend, type Me } from "@/lib/arena/backend";
import { ArenaContext, type ArenaState } from "./arena-context";

const PRESENCE_MS = 25_000;

export const ArenaProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [mode, setMode] = useState<ArenaState["mode"]>("loading");
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (loading) return;
    try {
      if (!userId) {
        setMe(await guestBackend.me());
        setMode("guest");
      } else {
        try {
          setMe(await onlineBackend.me());
          setMode("online");
        } catch (e) {
          if (!(e instanceof ArenaNotInstalled)) throw e;
          setMe(await guestBackend.me());
          setMode("offline");
        }
      }
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, [userId, loading]);

  useEffect(() => {
    setMode("loading");
    setMe(null);
    void refresh();
    // Sert aussi de signal de présence : c'est ainsi que les autres joueurs te voient connecté.
    const timer = setInterval(() => document.visibilityState === "visible" && void refresh(), PRESENCE_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  const value = useMemo(
    () => ({ mode, me, error, refresh, backend: mode === "online" ? onlineBackend : guestBackend }),
    [mode, me, error, refresh],
  );
  return <ArenaContext.Provider value={value}>{children}</ArenaContext.Provider>;
};
