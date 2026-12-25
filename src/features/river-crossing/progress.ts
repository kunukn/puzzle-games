import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS, starsFor } from "./logic";

/* Fewest trips per level won, by level id. */
export type BestTrips = Readonly<Record<string, number>>;

type ProgressStore = {
  bestTrips: BestTrips;
  recordWin: (level: number, trips: number) => void;
};

/* What is open and how many stars each level has follow from `bestTrips`. */
export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      bestTrips: {},
      recordWin: (level, trips) =>
        set(({ bestTrips }) => {
          const { id } = LEVELS[level];
          const best = Math.min(trips, bestTrips[id] ?? Infinity);

          return { bestTrips: { ...bestTrips, [id]: best } };
        }),
    }),
    { name: "puzzle-games:river-crossing", version: 1 },
  ),
);

/* Stars earned on a level; 0 until it is won. */
export function earnedStars(bestTrips: BestTrips, level: number): number {
  const best = bestTrips[LEVELS[level].id];

  return best === undefined ? 0 : starsFor(level, best);
}

/*
 * A level opens once the one before it is won. One already won stays open,
 * even if a new level is later added in front of it.
 */
export function isUnlocked(bestTrips: BestTrips, level: number): boolean {
  return (
    level === 0 ||
    LEVELS[level].id in bestTrips ||
    LEVELS[level - 1].id in bestTrips
  );
}
