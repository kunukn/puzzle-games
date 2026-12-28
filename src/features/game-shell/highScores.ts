import type { GameKey } from "@/features/landing/games";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Animal } from "./animals";

export const MAX_ENTRIES = 10;

export type HighScoreEntry = {
  /* The game's start time; makes saving idempotent per game played. */
  id: number;
  animal: Animal;
  /* Digs, tries, moves: whatever the game counts. Fewer is better. */
  steps: number;
  /* Recorded but never shown: it only breaks ties, so kids aren't rushed. */
  elapsedMs: number;
  achievedAt: number;
};

export type RunResult = Pick<HighScoreEntry, "steps" | "elapsedMs">;

/* Fewer steps wins; ties broken by time, then by who got there first. */
export function compareEntries(a: HighScoreEntry, b: HighScoreEntry): number {
  return (
    a.steps - b.steps ||
    a.elapsedMs - b.elapsedMs ||
    a.achievedAt - b.achievedAt
  );
}

/* Whether a finished run would make the list, so the win panel offers to save it. */
export function qualifies(
  entries: readonly HighScoreEntry[],
  run: RunResult,
): boolean {
  if (entries.length < MAX_ENTRIES) return true;

  const worst = entries[entries.length - 1];

  return compareEntries({ ...worst, ...run, achievedAt: Infinity }, worst) < 0;
}

/* The list with `entry` in its ranked place, cut to MAX_ENTRIES; unchanged if already saved. */
export function insertEntry(
  entries: readonly HighScoreEntry[],
  entry: HighScoreEntry,
): readonly HighScoreEntry[] {
  if (entries.some((item) => item.id === entry.id)) return entries;

  return [...entries, entry].toSorted(compareEntries).slice(0, MAX_ENTRIES);
}

/* A game's high-score lists; "debug" is /_debug/game-shell's own, kept apart. */
export type ScoreGame = GameKey | "debug";

/* One list per game and level, e.g. "treasureDig:0" for its one-star level. */
export function listKey(game: ScoreGame, level: number): string {
  return `${game}:${level}`;
}

type HighScoresStore = {
  lists: Record<string, readonly HighScoreEntry[]>;
  /* Pre-selected on the next win, so a returning child taps once. */
  lastAnimal: Animal | null;
  addEntry: (
    game: ScoreGame,
    level: number,
    entry: Omit<HighScoreEntry, "achievedAt">,
  ) => void;
};

/* Players' faces of older versions, which are now only River Crossing's (0002). */
const REPLACED_ANIMALS: Record<string, Animal> = {
  fox: "penguin",
  cat: "koala",
  dog: "octopus",
  lion: "turtle",
};

type SavedScores = Pick<HighScoresStore, "lists" | "lastAnimal">;

function replaceAnimals({ lists, lastAnimal }: SavedScores): SavedScores {
  const replace = (animal: Animal) => REPLACED_ANIMALS[animal] ?? animal;

  return {
    lists: Object.fromEntries(
      Object.entries(lists).map(([key, entries]) => [
        key,
        entries.map((entry) => ({ ...entry, animal: replace(entry.animal) })),
      ]),
    ),
    lastAnimal: lastAnimal && replace(lastAnimal),
  };
}

export const useHighScores = create<HighScoresStore>()(
  persist(
    (set) => ({
      lists: {},
      lastAnimal: null,
      addEntry: (game, level, entry) =>
        set((state) => {
          const key = listKey(game, level);

          return {
            lists: {
              ...state.lists,
              [key]: insertEntry(state.lists[key] ?? [], {
                ...entry,
                achievedAt: Date.now(),
              }),
            },
            lastAnimal: entry.animal,
          };
        }),
    }),
    {
      name: "puzzle:highscores",
      version: 3,
      // The same for versions 1 and 2, which differ only in the faces.
      migrate: (saved) => replaceAnimals(saved as SavedScores),
    },
  ),
);

/* Shared empty list: a fresh `[]` per call would re-render on every store change. */
const NO_ENTRIES: readonly HighScoreEntry[] = [];

export function useHighScoreList(
  game: ScoreGame,
  level: number,
): readonly HighScoreEntry[] {
  return useHighScores(
    (state) => state.lists[listKey(game, level)] ?? NO_ENTRIES,
  );
}
