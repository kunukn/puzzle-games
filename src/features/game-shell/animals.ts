/*
 * Who played, for players who can't type a name: an animal face picked after
 * a win. Each one is drawn in components/AnimalFace.tsx. Never an animal that is
 * also in a game (0002).
 */
export const ANIMALS = [
  { key: "penguin" },
  { key: "frog" },
  { key: "bear" },
  { key: "panda" },
  { key: "koala" },
  { key: "octopus" },
  { key: "rabbit" },
  { key: "turtle" },
] as const;

export type Animal = (typeof ANIMALS)[number]["key"];
