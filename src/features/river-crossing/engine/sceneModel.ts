import {
  calmsScarer,
  canFly,
  fearsCrowds,
  guardsAgainst,
  isChase,
  isCompany,
  needsFood,
  shunsCompany,
  type ItemKind,
} from "./cast";
import { LEVELS, SWAP_LESSON_LEVEL } from "./levels";
import {
  culpritOf,
  hideOf,
  isHomeShore,
  isTempted,
  isTradingPlaces,
  othersBeside,
  rideOf,
  seatsTaken,
  whyStuck,
  type Loss,
} from "./logic";
import {
  canToggle,
  itemsOn,
  type RiverCrossingContext,
  type Side,
} from "./machine";

/*
 * What there is to show, for any UI to draw: who is where, and who does what.
 * Never how: pictures, places in the window, texts and timing are the UI's.
 */

/* The boat sails on, a sign warns of the eater, the eater strikes (0007). */
export type LossStage = "waiting" | "alert" | "strike";

/* An item's part in a loss, from the warning on. Items are named by index. */
export type LossRole =
  /* At the alert: who brings it about, and those who wake the owl. */
  | { type: "warns" }
  | { type: "wakes" }
  /* The owl, as someone else scares everyone off. */
  | { type: "startled" }
  /* At the strike. */
  | { type: "strikes"; prey: number }
  | { type: "eaten" }
  | { type: "flees"; from: number }
  | { type: "scares" }
  /* Away from the one who scares it, or from a crowd: null. */
  | { type: "fliesOff"; from: number | null };

export type SceneItem = {
  kind: ItemKind;
  /* The shore it is on, or got into the boat from. */
  side: Side;
  /* On the shore where it belongs. */
  isHome: boolean;
  /* The first seat it takes in the boat; null ashore. */
  seat: number | null;
  /* Whom it rides on, in the same seat, or hides with ashore. */
  carrier: number | null;
  /* Whether a tap moves it. */
  canMove: boolean;
  /* It has to get out before the boat can leave. */
  isBarred: boolean;
  /* With someone who calms whoever scares others, such as the lion. */
  isCalmed: boolean;
  /* With someone who guards its prey against it, such as the dog. */
  isWatched: boolean;
  /* Ashore with food it eats once the boat is gone. */
  isTempted: boolean;
  /* The last trip brought it home. */
  hasJustLanded: boolean;
  /* On its way to the other shore by itself, while the boat sails. */
  isFlyingAcross: boolean;
  lossRole: LossRole | null;
};

export type SceneModel = {
  /* By index in the level. */
  items: readonly SceneItem[];
  boat: {
    /* Where it is, or where it is heading. */
    side: Side;
    seats: number;
    /* The free seats are the last ones. */
    seatsTaken: number;
    /* Why it can't leave, while the player is to move. */
    stuck: ReturnType<typeof whyStuck>;
  };
  /* The two sides trade places, so both shores are a goal. */
  isTrading: boolean;
  /* Who to show the way back to the start shore, on the level that teaches it. */
  swapLesson: number | null;
};

type View = {
  isPlaying: boolean;
  /* The boat is on its way, so nobody is with the captain on either shore. */
  isSailing: boolean;
  /* So close that whoever hides on the shore ahead comes out to meet it. */
  isLanding?: boolean;
  /* How far the UI has got in showing a loss; null without one. */
  lossStage: LossStage | null;
  /* Won before, so there is nothing left to teach. */
  hasWonBefore: boolean;
};

export function sceneModelOf(
  context: RiverCrossingContext,
  { isPlaying, isSailing, isLanding = false, lossStage, hasWonBefore }: View,
): SceneModel {
  const { level, aboard, crossed, landed, flown, boatSide, loss } = context;
  const puzzle = LEVELS[level];
  const { items: kinds, seats } = puzzle;
  const stuck = isPlaying ? whyStuck(puzzle, aboard) : null;
  const taken = seatsTaken(puzzle, aboard);
  const ride = rideOf(puzzle, aboard);
  const seated = aboard.filter((item) => item !== ride?.rider);

  // The boat is still on its way while a loss waits.
  const isAway = isSailing || lossStage === "waiting";
  const hides = (["start", "goal"] as const)
    .filter((side) => (isAway && !isLanding) || side !== boatSide)
    .flatMap((side) => hideOf(puzzle, itemsOn(side, context)) ?? []);

  function carrierOf(item: number): number | null {
    if (ride?.rider === item) return ride.carrier;

    return hides.find(({ hidden }) => hidden === item)?.hider ?? null;
  }

  function sideOf(item: number): Side {
    return crossed.includes(item) ? "goal" : "start";
  }

  function isHome(item: number): boolean {
    return !aboard.includes(item) && isHomeShore(puzzle, item, sideOf(item));
  }

  function seatOf(item: number): number | null {
    const index = seated.indexOf(item === ride?.rider ? ride.carrier : item);

    return index === -1 ? null : seatsTaken(puzzle, seated.slice(0, index));
  }

  /*
   * A chick needs an animal: food aboard is barred once it fills the boat, as
   * then it has to make room. A donkey needs food, so there it is the others. A
   * skunk minds only the animals (0002).
   */
  function isBarred(item: number): boolean {
    if (!aboard.includes(item)) return false;

    const kind = kinds[item];
    if (stuck === "crowded") return isCompany(kind) && !shunsCompany(kind);

    if (taken < seats) return false;

    return stuck === "hungry"
      ? !needsFood(kind)
      : stuck === "lonely" && !isCompany(kind);
  }

  /* On the same shore, or both in the boat. */
  function isTogether(item: number, other: number): boolean {
    return (
      aboard.includes(other) === aboard.includes(item) &&
      sideOf(other) === sideOf(item)
    );
  }

  function isCalmed(item: number): boolean {
    return kinds.some(
      (kind, other) => calmsScarer(kind) && isTogether(item, other),
    );
  }

  function isWatched(item: number): boolean {
    return kinds.some(
      (kind, other) =>
        guardsAgainst(kind, kinds[item]) && isTogether(item, other),
    );
  }

  function isTemptedAshore(item: number): boolean {
    if (aboard.includes(item)) return false;

    return isTempted(puzzle, itemsOn(sideOf(item), context), item);
  }

  /* Whether it is one of the crowd around who flies off. */
  function wakes(item: number, sleeper: number): boolean {
    const shore = itemsOn(sideOf(sleeper), context);

    return (
      carrierOf(item) === null &&
      othersBeside(puzzle, shore, sleeper).includes(item)
    );
  }

  function lossRoleOf(item: number): LossRole | null {
    if (!loss || !lossStage || lossStage === "waiting") return null;
    if (lossStage === "strike") return strikeRoleOf(kinds, item, loss);
    if (item === culpritOf(loss)) return { type: "warns" };

    switch (loss.type) {
      case "crowd":
        return wakes(item, loss.culprit) ? { type: "wakes" } : null;
      case "scare":
        return loss.scared.includes(item) && fearsCrowds(kinds[item])
          ? { type: "startled" }
          : null;
      case "pair":
        return null;
    }
  }

  /*
   * Only once the boat is there to fetch it. The line-up puts it first; a game
   * saved before that can have it further in, where the boat is in the way.
   */
  function swapLessonOf(): number | null {
    const [first] = context.lineUp;
    const isShown =
      level === SWAP_LESSON_LEVEL &&
      !hasWonBefore &&
      isPlaying &&
      boatSide === "goal" &&
      isHomeShore(puzzle, first, "start") &&
      crossed.includes(first) &&
      !aboard.includes(first);

    return isShown ? first : null;
  }

  return {
    items: kinds.map((kind, item) => ({
      kind,
      side: sideOf(item),
      isHome: isHome(item),
      seat: seatOf(item),
      carrier: carrierOf(item),
      canMove: isPlaying && canToggle(context, item),
      isBarred: isBarred(item),
      isCalmed: isCalmed(item),
      isWatched: isWatched(item),
      isTempted: isTemptedAshore(item),
      hasJustLanded: landed.includes(item),
      isFlyingAcross: isAway && flown.includes(item),
      lossRole: lossRoleOf(item),
    })),
    boat: { side: boatSide, seats, seatsTaken: taken, stuck },
    isTrading: isTradingPlaces(puzzle),
    swapLesson: swapLessonOf(),
  };
}

function strikeRoleOf(
  kinds: readonly ItemKind[],
  item: number,
  loss: Loss,
): LossRole | null {
  switch (loss.type) {
    case "pair":
      if (item === loss.eater) return { type: "strikes", prey: loss.prey };
      if (item !== loss.prey) return null;

      return isChase(loss.pair)
        ? { type: "flees", from: loss.eater }
        : { type: "eaten" };
    case "crowd":
      return item === loss.culprit ? { type: "fliesOff", from: null } : null;
    case "scare":
      if (item === loss.culprit) return { type: "scares" };
      if (!loss.scared.includes(item)) return null;

      return {
        type: canFly(kinds[item]) ? "fliesOff" : "flees",
        from: loss.culprit,
      };
  }
}
