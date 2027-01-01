import {
  CAST,
  carriesRider,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import {
  EAT_DELAY_MS,
  FLEE_DELAY_MS,
  SAIL_MS,
  type Side,
} from "@/features/river-crossing/engine/machine";
import type {
  LossRole,
  SceneModel,
} from "@/features/river-crossing/engine/sceneModel";
import {
  POUCH_SPOT,
  RIDER_SPOTS,
  SHORE_PADDING,
  type Geometry,
} from "./geometry";
import { looksTowards } from "./ItemPicture";
import type { Cell } from "./shoreLayout";

/*
 * Where everyone goes: the step between what there is to show (`sceneModelOf`)
 * and the markup. Without React or CSS, so that a test can follow who runs where.
 */

/* The eater comes for its prey, which it reaches as the prey is eaten up. */
const STRIKE_MS = 600;
const EAT_MS = 600;
/* Chased prey runs out of the scene, slow enough to follow. */
const FLEE_MS = 1200;
/* Whoever flies may have the whole river to cross, with wings to be seen. */
const FLY_MS = 1700;
/* High enough above the scene for the wings. */
const SKY_Y = -1.5;
/* Mostly up: beside the scene's edge it would soon be out of sight. */
const SKY_DRIFT = 0.4;

/* In cells, from the top left of the box that the boat and the items stand in. */
type Place = { x: number; y: number };

export type Layout = {
  /* Everyone's place on a shore, by index in the level. */
  home: readonly Cell[];
  /* Of that box: `columns` is its width, not the scene's. */
  geometry: Geometry;
  /* What the scene has beside the box, on each side. */
  sideColumns: number;
};

export type Move = Place & {
  /* Mirrored, so that nobody runs backwards on a loss (0002). */
  isTurned: boolean;
  moveMs: number;
  delayMs: number;
  fadeMs: number;
  fadeDelayMs: number;
};

/* The top of the passengers, when the boat lies at either shore. */
export function boatPlaceOf(
  { boat }: SceneModel,
  { columns, goalEdge, startEdge }: Geometry,
): Place & { width: number } {
  const width = boat.seats + 1;

  return {
    x: (columns - width) / 2,
    y: boat.side === "goal" ? goalEdge - 0.05 : startEdge - 1.1,
    width,
  };
}

/* An item's place on a shore, also on the one where it isn't. */
export function shorePlaceOf(
  item: number,
  side: Side,
  { home, geometry }: Layout,
): Place {
  const { x, row } = home[item];
  const shoreY = side === "goal" ? 0 : geometry.startEdge;

  return { x, y: shoreY + SHORE_PADDING + row };
}

/*
 * By index in the level. `isCrossing` holds while the boat sails, and after a
 * loss, as the boat may still be on its way then.
 */
export function movesOf(
  model: SceneModel,
  layout: Layout,
  isCrossing: boolean,
): Move[] {
  return model.items.map((sceneItem, item) => {
    const { kind, seat, carrier, isFlyingAcross, lossRole } = sceneItem;
    const place = placeOf(item, model, layout);
    const distance = place.x - layout.home[item].x;

    return {
      ...place,
      isTurned: isOnItsWay(lossRole) && isBackwards(kind, distance),
      // Whoever is carried goes along, also when its carrier runs away.
      ...timingOf(
        carrier === null ? lossRole : model.items[carrier].lossRole,
        // Whoever flies keeps up with the boat, to land as it does.
        (seat !== null || isFlyingAcross) && isCrossing,
      ),
    };
  });
}

function placeOf(item: number, model: SceneModel, layout: Layout): Place {
  const { kind, side, seat, carrier, lossRole } = model.items[item];
  if (carrier !== null) {
    const carrierKind = model.items[carrier].kind;
    const { x, y } = placeOf(carrier, model, layout);
    const spot = carriesRider(carrierKind)
      ? RIDER_SPOTS[carrierKind]
      : POUCH_SPOT;

    return { x: x + spot.x - 0.5, y: y + spot.y - 0.5 };
  }

  if (seat !== null) {
    const { x, y } = boatPlaceOf(model, layout.geometry);

    return { x: x + 1 + seat, y };
  }

  const ashore = shorePlaceOf(item, side, layout);
  switch (lossRole?.type) {
    case "flees":
      return { ...ashore, x: wayOutOf(item, kind, lossRole.from, layout) };
    case "fliesOff":
      return { x: skyXOf(item, kind, lossRole.from, layout), y: SKY_Y };
    case "strikes":
      return shorePlaceOf(
        lossRole.prey,
        model.items[lossRole.prey].side,
        layout,
      );
    default:
      return ashore;
  }
}

/* Just outside the scene, on the side away from the chaser. */
function wayOutOf(
  item: number,
  kind: ItemKind,
  chaser: number,
  { home, geometry, sideColumns }: Layout,
): number {
  const isChaserOnLeft = home[chaser].x < home[item].x;

  return isChaserOnLeft
    ? geometry.columns + sideColumns
    : -sideColumns - CAST[kind].seats;
}

/*
 * Where it leaves the scene at the top. The owl faces the front, and goes a
 * little to the middle, with room for its wings. Whoever is drawn from the side
 * looks where it goes, so it goes away from the one who scares it.
 */
function skyXOf(
  item: number,
  kind: ItemKind,
  chaser: number | null,
  { home, geometry }: Layout,
): number {
  const { x } = home[item];
  if (chaser === null || !looksTowards(kind)) {
    return (x + geometry.columns / 2) / 2;
  }

  return home[chaser].x < x ? x + SKY_DRIFT : x - SKY_DRIFT;
}

function isOnItsWay(role: LossRole | null): boolean {
  return (
    role?.type === "strikes" ||
    role?.type === "flees" ||
    role?.type === "fliesOff"
  );
}

function isBackwards(kind: ItemKind, distance: number): boolean {
  const way = looksTowards(kind);
  if (!way || distance === 0) return false;

  return way !== (distance > 0 ? "right" : "left");
}

type Timing = Pick<Move, "moveMs" | "delayMs" | "fadeMs" | "fadeDelayMs">;

function timingOf(role: LossRole | null, isSailing: boolean): Timing {
  switch (role?.type) {
    case "strikes":
      return timing(STRIKE_MS);
    case "eaten":
      return timing(EAT_MS, EAT_DELAY_MS);
    case "flees":
      return leaving(FLEE_MS, FLEE_DELAY_MS);
    case "fliesOff":
      return leaving(FLY_MS);
    default:
      return timing(isSailing ? SAIL_MS : 300);
  }
}

function timing(moveMs: number, delayMs = 0): Timing {
  return { moveMs, delayMs, fadeMs: moveMs, fadeDelayMs: delayMs };
}

/*
 * Gone once it is out of the scene: a window that changes size moves the
 * scene's edge at once, but the item only after a while.
 */
function leaving(moveMs: number, delayMs = 0): Timing {
  return { moveMs, delayMs, fadeMs: 0, fadeDelayMs: delayMs + moveMs };
}
