import type { GameKey } from "@/features/landing/games";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type LevelsStore = {
  /* The last level played per game; a returning child starts there. */
  levels: Partial<Record<GameKey, number>>;
  setLevel: (game: GameKey, level: number) => void;
};

export const useLevels = create<LevelsStore>()(
  persist(
    (set) => ({
      levels: {},
      setLevel: (game, level) =>
        set((state) => ({ levels: { ...state.levels, [game]: level } })),
    }),
    { name: "puzzle-games:levels", version: 1 },
  ),
);

/* The game's saved level, if it still exists; else the first. */
export function savedLevel(game: GameKey, levelCount: number): number {
  const level = useLevels.getState().levels[game] ?? 0;

  return level >= 0 && level < levelCount ? level : 0;
}
