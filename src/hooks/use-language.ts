import { useState } from "react";
import type { Language } from "@/lib/arena/rules";

/** Preferred language, remembered between visits. */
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
