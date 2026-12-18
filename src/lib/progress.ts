"use client";

import { supabase } from "@/lib/supabase";

export type Difficulty = "easy" | "medium" | "hard" | "extreme";

export type GameProgress = {
  game_slug: string;
  difficulty: Difficulty;
  best_score: number;
  games_played: number;
};

const storageKey = "apex-archive-progress-v1";

export function readLocalProgress(): GameProgress[] {
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return [];

  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved local progress has an unexpected format.");
  }
  return parsed as GameProgress[];
}

function writeLocalProgress(progress: GameProgress[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(progress));
}

export async function saveGameResult(
  gameSlug: string,
  difficulty: Difficulty,
  score: number,
): Promise<boolean> {
  const localProgress = readLocalProgress();
  const existingLocal = localProgress.find(
    (item) =>
      item.game_slug === gameSlug && item.difficulty === difficulty,
  );
  const next: GameProgress = {
    game_slug: gameSlug,
    difficulty,
    best_score: Math.max(existingLocal?.best_score ?? 0, score),
    games_played: (existingLocal?.games_played ?? 0) + 1,
  };
  writeLocalProgress([
    ...localProgress.filter(
      (item) =>
        item.game_slug !== gameSlug || item.difficulty !== difficulty,
    ),
    next,
  ]);

  if (!supabase) return false;

  const { data, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!data.user) return false;

  const { data: previous, error: readError } = await supabase
    .from("game_progress")
    .select("best_score, games_played")
    .eq("user_id", data.user.id)
    .eq("game_slug", gameSlug)
    .eq("difficulty", difficulty)
    .maybeSingle();
  if (readError) throw readError;

  const { error: saveError } = await supabase.from("game_progress").upsert(
    {
      user_id: data.user.id,
      game_slug: gameSlug,
      difficulty,
      best_score: Math.max(previous?.best_score ?? 0, score),
      games_played: (previous?.games_played ?? 0) + 1,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,game_slug,difficulty" },
  );
  if (saveError) throw saveError;

  writeLocalProgress(
    readLocalProgress().filter(
      (item) =>
        item.game_slug !== gameSlug || item.difficulty !== difficulty,
    ),
  );
  return true;
}

export async function syncLocalProgress(userId: string) {
  if (!supabase) return;

  const localProgress = readLocalProgress();
  if (localProgress.length === 0) return;

  const { data: previous, error: readError } = await supabase
    .from("game_progress")
    .select("game_slug, difficulty, best_score, games_played")
    .eq("user_id", userId);
  if (readError) throw readError;

  const previousByKey = new Map(
    (previous ?? []).map((item) => [
      `${item.game_slug}:${item.difficulty}`,
      item,
    ]),
  );
  const rows = localProgress.map((item) => {
    const old = previousByKey.get(`${item.game_slug}:${item.difficulty}`);
    return {
      user_id: userId,
      game_slug: item.game_slug,
      difficulty: item.difficulty,
      best_score: Math.max(old?.best_score ?? 0, item.best_score),
      games_played: (old?.games_played ?? 0) + item.games_played,
      updated_at: new Date().toISOString(),
    };
  });
  const { error: saveError } = await supabase
    .from("game_progress")
    .upsert(rows, { onConflict: "user_id,game_slug,difficulty" });
  if (saveError) throw saveError;

  window.localStorage.removeItem(storageKey);
}

export async function fetchAccountProgress(userId: string) {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("game_progress")
    .select("game_slug, difficulty, best_score, games_played")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as GameProgress[];
}
