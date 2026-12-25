import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS, levelsOf, starsFor, type Win } from "./logic";

/* The best win per level, by level id. */
export type BestWins = Readonly<Record<string, Win>>;

type ProgressStore = {
  bestWins: BestWins;
  recordWin: (level: number, win: Win) => void;
};

/*
 * A win is kept whole, so that few trips in one game and few brought back in
 * another don't add up to three stars.
 */
function isBetter(win: Win, best: Win): boolean {
  return win.trips === best.trips
    ? win.broughtBack < best.broughtBack
    : win.trips < best.trips;
}

/*
 * Version 1 saved only the fewest trips. Nothing brought back is the best
 * there is, so those wins keep their stars.
 */
function migrate(saved: unknown, version: number) {
  if (version !== 1) return saved as Pick<ProgressStore, "bestWins">;

  const { bestTrips } = saved as { bestTrips: Record<string, number> };

  return {
    bestWins: Object.fromEntries(
      Object.entries(bestTrips).map(([id, trips]) => [
        id,
        { trips, broughtBack: 0 },
      ]),
    ),
  };
}

/* What is open and how many stars each level has follow from `bestWins`. */
export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      bestWins: {},
      recordWin: (level, win) =>
        set((state) => {
          const { id } = LEVELS[level];
          const best = state.bestWins[id];
          if (best && !isBetter(win, best)) return state;

          return { bestWins: { ...state.bestWins, [id]: win } };
        }),
    }),
    { name: "puzzle-games:river-crossing", version: 2, migrate },
  ),
);

/* Stars earned on a level; 0 until it is won. */
export function earnedStars(bestWins: BestWins, level: number): number {
  const best = bestWins[LEVELS[level].id];

  return best === undefined ? 0 : starsFor(level, best);
}

/*
 * A level opens once the one before it is won. One already won stays open,
 * even if a new level is later added in front of it.
 */
export function isUnlocked(bestWins: BestWins, level: number): boolean {
  return (
    level === 0 ||
    LEVELS[level].id in bestWins ||
    LEVELS[level - 1].id in bestWins
  );
}

/* Stars earned on a chapter's levels together. */
export function chapterStars(bestWins: BestWins, chapter: number): number {
  return levelsOf(chapter).reduce(
    (sum, level) => sum + earnedStars(bestWins, level),
    0,
  );
}

/* Any open level will do: one won before a reorder may not be the first. */
export function isChapterUnlocked(
  bestWins: BestWins,
  chapter: number,
): boolean {
  return levelsOf(chapter).some((level) => isUnlocked(bestWins, level));
}
