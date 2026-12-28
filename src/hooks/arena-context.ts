import { createContext, useContext } from "react";
import type { ArenaBackend, Me } from "@/lib/arena/backend";

export interface ArenaState {
  /** `guest` : non connecté. `offline` : connecté, mais l'arène n'est pas installée côté serveur. */
  mode: "loading" | "guest" | "online" | "offline";
  me: Me | null;
  error: string | null;
  backend: ArenaBackend;
  refresh: () => Promise<void>;
}

export const ArenaContext = createContext<ArenaState | null>(null);

export const useArena = () => {
  const v = useContext(ArenaContext);
  if (!v) throw new Error("useArena doit être utilisé dans <ArenaProvider>");
  return v;
};
