import { createContext, useContext } from "react";
import type { ArenaBackend, Me } from "@/lib/arena/backend";

export interface ArenaState {
  /** `guest`: signed out. `offline`: signed in, but the arena is not installed on the server. */
  mode: "loading" | "guest" | "online" | "offline";
  me: Me | null;
  error: string | null;
  backend: ArenaBackend;
  refresh: () => Promise<void>;
}

export const ArenaContext = createContext<ArenaState | null>(null);

export const useArena = () => {
  const v = useContext(ArenaContext);
  if (!v) throw new Error("useArena must be used inside <ArenaProvider>");
  return v;
};
