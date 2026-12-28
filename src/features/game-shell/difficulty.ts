export type Difficulty = "Easy" | "Medium" | "Hard" | "Very hard";

/* One scale for every game with numbered levels (0005, 0012). */
export function difficultyOf(score: number): Difficulty {
  if (score < 5) return "Easy";
  if (score < 7) return "Medium";

  return score < 9 ? "Hard" : "Very hard";
}
