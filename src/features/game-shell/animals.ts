/*
 * The animals with only a face, drawn in components/AnimalFace.tsx. The panda is
 * on the crash page; the rest wait to be figures in Find 5 Mistakes (0012).
 * Never an animal that is also in River Crossing (0002).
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
