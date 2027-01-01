import { isChase } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  culpritOf,
  findLoss,
  isTradingPlaces,
  type Loss,
} from "@/features/river-crossing/engine/logic";
import type {
  GameInProgress,
  Side,
} from "@/features/river-crossing/engine/machine";

/* Which way the one who comes for another goes. */
export type Direction = "right" | "left";

export type LossSetup = {
  /* The pair's key, "owl", "lion-" and who runs from it, or "lion" for two kinds. */
  key: string;
  level: number;
  /* Who is left alone, by index in the level. */
  shore: readonly number[];
  loss: Loss;
};

function countKinds(level: number, items: readonly number[]): number {
  return new Set(items.map((item) => LEVELS[level].items[item])).size;
}

function keyOf(level: number, loss: Loss): string {
  switch (loss.type) {
    case "pair":
      return loss.pair.key;
    case "crowd":
      return "owl";
    case "scare":
      return countKinds(level, loss.scared) === 1
        ? `lion-${LEVELS[level].items[loss.scared[0]]}`
        : "lion";
  }
}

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
 * Every way to lose, once each, on the level with the fewest items: the lion
 * with each animal alone too, as they don't all leave in the same way. Found
 * with the game's own rules, so a new pair or animal shows up by itself.
 */
export function findLossSetups(): LossSetup[] {
  const setups = new Map<string, LossSetup>();
  const smallestFirst = [...LEVELS.keys()].toSorted(
    (a, b) => LEVELS[a].items.length - LEVELS[b].items.length,
  );

  for (const level of smallestFirst) {
    // Their positions could be a win: not everyone has to be on one shore.
    if (isTradingPlaces(LEVELS[level])) continue;

    for (const shore of smallShoresOf(level)) {
      // With everyone on the goal shore the level would be won.
      if (shore.length === LEVELS[level].items.length) continue;

      const loss = findLoss(LEVELS[level], shore);
      if (!loss) continue;

      const key = keyOf(level, loss);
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

/* A game one trip before the loss. */
export function gameBefore(
  { level, shore, loss }: LossSetup,
  side: Side,
  direction: Direction = "right",
): GameInProgress {
  const others = [...LEVELS[level].items.keys()].filter(
    (item) => !shore.includes(item),
  );
  const first = culpritOf(loss);
  const ashore = [first, ...shore.filter((item) => item !== first)];
  // The lion in the middle of two others, so that they run both ways.
  if (loss.type === "scare" && ashore.length > 2)
    ashore.unshift(...ashore.splice(1, 1));
  if (direction === "left") ashore.reverse();

  return {
    // The others last: a kind stands together, where its first one is.
    lineUp: [...ashore, ...others],
    aboard: [],
    crossed: side === "goal" ? shore : others,
    boatSide: side,
    trips: 0,
    broughtBack: 0,
    loads: [],
    losses: 0,
    isHintOffered: false,
    playedMs: 0,
  };
}
