import { useLevels } from "@/features/game-shell/levels";
import type { Mark } from "@/features/game-shell/marks";
import { createProgressStore } from "@/features/game-shell/progressStore";
import { LEVELS } from "./logic";

export type Win = { misses: number; timeMs: number };

/* Time only decides between equals (0003). */
function isBetter(win: Win, best: Win): boolean {
  if (win.misses !== best.misses) return win.misses < best.misses;

  return win.timeMs < best.timeMs;
}

export const useProgress = createProgressStore<Win>(
  "puzzle:find-mistakes",
  LEVELS,
  isBetter,
);

/* Forgets every win and the level last played. Settings and other games stay. */
export function deleteProgress() {
  useProgress.setState({ bestWins: {} });
  useLevels.getState().setLevel("findMistakes", 0);
}

/*
 * A win without a wrong tap earns the star (0012). Without it, tapping every
 * square would be as good as looking.
 */
export function markOf(win: Pick<Win, "misses"> | undefined): Mark {
  if (win === undefined) return "none";

  return win.misses === 0 ? "star" : "tick";
}
