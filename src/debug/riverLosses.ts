import { isChase } from "@/features/river-crossing/engine/cast";
import {
  findLoss,
  isTradingPlaces,
  LEVELS,
  type Loss,
} from "@/features/river-crossing/engine/logic";

export type LossSetup = {
  /* The pair's key, "owl" or "lion". */
  key: string;
  level: number;
  /* Who is left alone, by index in the level. */
  shore: readonly number[];
  loss: Loss;
};

function countKinds(level: number, items: readonly number[]): number {
  return new Set(items.map((item) => LEVELS[level].items[item])).size;
}

const KEYS = { crowd: "owl", scare: "lion" } as const;

/* Every two items of the level, then every three: an owl minds two others. */
function smallShoresOf(level: number): number[][] {
  const items = [...LEVELS[level].items.keys()];
  const twos = items.flatMap((first) =>
    items.filter((item) => item > first).map((second) => [first, second]),
  );
  const threes = twos.flatMap(([first, second]) =>
    items
      .filter((item) => item > second)
      .map((third) => [first, second, third]),
  );

  return [...twos, ...threes];
}

/*
 * Every way to lose, once each, on the level with the fewest items. Found with
 * the game's own rules, so a new pair shows up by itself.
 */
export function findLossSetups(): LossSetup[] {
  const setups = new Map<string, LossSetup>();
  const smallestFirst = [...LEVELS.keys()].toSorted(
    (a, b) => LEVELS[a].items.length - LEVELS[b].items.length,
  );

  for (const level of smallestFirst) {
    // Their positions could be a win: not everyone has to be on one shore.
    if (isTradingPlaces(level)) continue;

    for (const shore of smallShoresOf(level)) {
      // With everyone on the goal shore the level would be won.
      if (shore.length === LEVELS[level].items.length) continue;

      const loss = findLoss(level, shore);
      if (!loss) continue;

      // The lion with two kinds, one on each side, to see them run both ways.
      if (loss.type === "scare" && countKinds(level, loss.scared) < 2) continue;

      const key = loss.type === "pair" ? loss.pair.key : KEYS[loss.type];
      if (!setups.has(key)) setups.set(key, { key, level, shore, loss });
    }
  }

  // Those who run or fly away first.
  return [...setups.values()].toSorted(
    (a, b) => Number(isEatenUp(a.loss)) - Number(isEatenUp(b.loss)),
  );
}

export function isEatenUp(loss: Loss): boolean {
  return loss.type === "pair" && !isChase(loss.pair);
}
