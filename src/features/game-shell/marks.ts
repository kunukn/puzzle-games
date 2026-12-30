import { crownOf } from "./crowns";

/*
 * What a level earned in a game with one star per level: a tick for a win, a
 * star for a good one (0014).
 */
export type Mark = "none" | "tick" | "star";

/* How many of a chapter's levels are won, and the crown for them. */
export function summaryOfMarks(marks: readonly Mark[]) {
  const won = marks.filter((mark) => mark !== "none").length;
  const best = marks.filter((mark) => mark === "star").length;

  return {
    count: won,
    crown: crownOf({ levels: marks.length, won, best }),
  };
}
