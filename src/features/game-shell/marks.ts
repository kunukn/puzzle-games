/*
 * What a level earned in a game with one star per level: a tick for a win, a
 * star for a good one (0012, 0013).
 */
export type Mark = "none" | "tick" | "star";

/* How many of a chapter's levels are won, and whether all have a star. */
export function summaryOfMarks(marks: readonly Mark[]) {
  return {
    count: marks.filter((mark) => mark !== "none").length,
    isPerfect: marks.every((mark) => mark === "star"),
  };
}
