import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import type { Language, Tier } from "@/lib/arena/rules";
import { training } from "@/lib/training";

export const lessonKey = (language: Language, id: string) => `${language}:${id}`;

const storageKey = (userId?: string) => `training-${userId ?? "guest"}`;
const load = (userId?: string): string[] => {
  try {
    return JSON.parse(localStorage.getItem(storageKey(userId)) ?? "[]");
  } catch {
    return [];
  }
};

/** Leçons terminées : gardées sur l'appareil, et sur le compte si le joueur est connecté. */
export function useTraining() {
  const { user } = useAuth();
  const userId = user?.id;
  const [done, setDone] = useState<Set<string>>(() => new Set(load()));

  useEffect(() => {
    const local = load(userId);
    setDone(new Set(local));
    if (!userId) return;
    let cancelled = false;
    void supabase
      .from("lesson_progress")
      .select("lesson_id")
      .eq("user_id", userId)
      .eq("status", "completed")
      .then(({ data }) => {
        if (!cancelled && data) setDone((prev) => new Set([...prev, ...data.map((r) => r.lesson_id)]));
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const complete = useCallback(
    async (key: string) => {
      setDone((prev) => new Set(prev).add(key));
      localStorage.setItem(storageKey(userId), JSON.stringify([...new Set([...load(userId), key])]));
      if (!userId) return;
      const { error } = await supabase
        .from("lesson_progress")
        .upsert({ user_id: userId, lesson_id: key, status: "completed", completed_at: new Date().toISOString() }, { onConflict: "user_id,lesson_id" });
      if (error) console.error("Leçon non enregistrée sur le compte :", error.message);
    },
    [userId],
  );

  /** Un palier s'ouvre quand toutes les leçons du palier précédent sont terminées. */
  const isUnlocked = useCallback(
    (language: Language, tier: Tier) =>
      training.every((l) => l.tier >= tier || done.has(lessonKey(language, l.id))),
    [done],
  );

  return { done, complete, isUnlocked };
}
