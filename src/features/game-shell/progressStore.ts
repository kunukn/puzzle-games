import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Level } from "./levels";

/* The best win per level, by level id. */
export type BestWins<Win> = Readonly<Record<string, Win>>;

type ProgressStore<Win> = {
  bestWins: BestWins<Win>;
  recordWin: (level: number, win: Win) => void;
};

/*
 * A game's saved progress: only the best win per level. What is open and what
 * each level earned follow from it. The key starts with "puzzle:", so that the
 * landing page can delete it (deleteAllProgress.ts).
 */
export function createProgressStore<Win>(
  storageKey: `puzzle:${string}`,
  levels: readonly Level[],
  isBetter: (win: Win, best: Win, level: number) => boolean,
) {
  return create<ProgressStore<Win>>()(
    persist(
      (set) => ({
        bestWins: {},
        recordWin: (level, win) =>
          set((state) => {
            const { id } = levels[level];
            const best = state.bestWins[id];
            if (best && !isBetter(win, best, level)) return state;

            return { bestWins: { ...state.bestWins, [id]: win } };
          }),
      }),
      { name: storageKey, version: 1 },
    ),
  );
}
