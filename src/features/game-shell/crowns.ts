/* What a chapter earns once every level is won (0014). */
export type CrownKind = "bronze" | "silver" | "gold";

/* Of a chapter's levels: 7 of 10, and as large a part of a shorter one. */
const SILVER_SHARE = 0.7;

type Counts = {
  levels: number;
  won: number;
  /* Won with all the stars there are. */
  best: number;
};

export function crownOf({ levels, won, best }: Counts): CrownKind | undefined {
  if (won < levels) return undefined;
  if (best === levels) return "gold";

  return best / levels >= SILVER_SHARE ? "silver" : "bronze";
}
