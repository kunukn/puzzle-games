/*
 * Who played, for players who can't type a name: an animal face picked after
 * a win. Each one is drawn in components/AnimalFace.tsx.
 */
export const ANIMALS = [
  { key: "fox" },
  { key: "frog" },
  { key: "bear" },
  { key: "panda" },
  { key: "cat" },
  { key: "dog" },
  { key: "rabbit" },
  { key: "lion" },
] as const;

export type Animal = (typeof ANIMALS)[number]["key"];
