import { useState } from "react";
import type { Language } from "@/lib/arena/rules";

/** Langage préféré, gardé d'une visite à l'autre. */
export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("language") === "python" ? "python" : "javascript"));
  return [
    language,
    (l: Language) => {
      localStorage.setItem("language", l);
      setLanguage(l);
    },
  ] as const;
}
