import type { Pointers } from "@/features/river-crossing/engine/hint";
import {
  isCompany,
  needsFood,
  CAST,
  hidesSmall,
  scaresOthers,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { isHomeShore } from "@/features/river-crossing/engine/logic";
import {
  isBoatCalled,
  SAIL_MS,
  type RiverCrossingContext,
  type Side,
} from "@/features/river-crossing/engine/machine";
import {
  LOOKS,
  type Fall,
  type Looks,
} from "@/features/river-crossing/scenery";
import { sceneModelOf } from "@/features/river-crossing/engine/sceneModel";
import { cn } from "@/utils/cn";
import { useAspectRatio } from "@/utils/useAspectRatio";
import { useMediaQuery } from "@/utils/useMediaQuery";
import { useTouchTaps } from "@/utils/useTouchTaps";
import { Heart } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { AlertSign } from "./AlertSign";
import { BarredSeat } from "./BarredSeat";
import { Captain, type Outfit } from "./Captain";
import { CornSeat } from "./CornSeat";
import {
  cells,
  geometryOf,
  POUCHED_SCALE,
  RIDER_SCALE,
  SAND_REACH,
  SHORE_PADDING,
} from "./geometry";
import { HomeSpot } from "./HomeSpot";
import { Hull } from "./Hull";
import { ItemPicture } from "./ItemPicture";
import { Landscape } from "./Landscape";
import { boatPlaceOf, movesOf, shorePlaceOf } from "./movement";
import { nod } from "./nod";
import { IN_POUCH } from "./Pouched";
import { isRoaring } from "./pictures/lion";
import { Roof } from "./Roof";
import { RuleStrip } from "./RuleStrip";
import { SailButton } from "./SailButton";
import { shake } from "./shake";
import {
  oneRowColumns,
  placeLineUp,
  SHORE_COLUMNS,
  shortPhoneColumns,
} from "./shoreLayout";
import { SwapArrow } from "./SwapArrow";
import { TapFinger } from "./TapFinger";
import { useIsLanding } from "./useIsLanding";
import { useLossStage } from "./useLossStage";
import { POUCH_JUMP_MS, usePouchJumps, type PouchJump } from "./usePouchJumps";
import { Weather } from "./Weather";
import { OwlWings, SideWing } from "./Wings";

/* The boat with its passengers, and the sail button on the open water. */
const BOAT_HEIGHT = 1.15;
const SAIL_BUTTON_HEIGHT = 0.86;
/* How much nearer the boat than the sand ahead the sail button is. */
const SAIL_BUTTON_SHIFT = 0.06;
/* The boat rolls around this point, below the top of its passengers. */
const ROLL_CENTRE = 0.95;
/* The gap around an item's picture in its cell. */
const ITEM_GAP = 0.04;

/*
 * Here the height limits the scene, so items are largest in one row. In a tall
 * window the width does, and two rows are better.
 */
const ONE_ROW_QUERY = "(orientation: landscape)";
/*
 * Here the height limits a scene of two rows so much that a sixth column costs
 * no size, or next to none: phones while the browser's own bars show.
 */
const SHORT_PHONE_QUERY = "(min-aspect-ratio: 13/25) and (height < 47rem)";

/*
 * The scene fills the page's column up to this width, also with few animals.
 * Only a longer row makes it wider.
 */
const FILLED_WIDTH = "40rem";

const HULL_TOP = 0.7;
/* How far the hull reaches past the seats, at each end. */
const HULL_REACH = 0.35;
/* Low, as it reaches over the animals ashore when the boat is at the goal. */
const ROOF_TOP = -0.24;
const ROOF_HEIGHT = 67 / 64;
const ASHORE_MOTION = { "--bob": "0px", "--roll": "0deg" };

/* Out of step with each other: --life-ms and --life-delay for `alive`. */
function lifeOf(index: number) {
  return {
    "--life-ms": `${7000 + ((index * 3) % 7) * 650}ms`,
    "--life-delay": `${-1900 * (index + 1)}ms`,
  };
}

function carriedScaleOf(isRiding: boolean, isPouched: boolean) {
  if (isRiding) return RIDER_SCALE;

  return isPouched ? POUCHED_SCALE : undefined;
}

/*
 * How high a jump into the pouch or out of it goes, in cells. Lower on the
 * goal's shore, where the scene ends just above the animals.
 */
const JUMP_HEIGHTS: Record<Side, number> = { start: 0.75, goal: 0.28 };
/*
 * For translate and scale: soon above the kangaroo, to drop into the pouch and
 * not slide in over a neighbour, and small only on the way down. Out of the pouch
 * is the same backwards.
 */
const JUMP_EASINGS: Record<PouchJump, string> = {
  in: "cubic-bezier(0.3333, 0.6667, 0.6667, 1), cubic-bezier(0.3333, 0, 0.6667, 0.3333)",
  out: "cubic-bezier(0.3333, 0, 0.6667, 0.3333), cubic-bezier(0.3333, 0.6667, 0.6667, 1)",
};

/* What the captain wears; "light" when nothing falls. */
const OUTFIT_FOR: Record<Fall, Outfit> = {
  rain: "rain",
  storm: "rain",
  snow: "snow",
  lightSnow: "snow",
};

/* With one of them aboard, a small post stands beside the captain. No rule (0002). */
const DANGEROUS_KINDS: ReadonlySet<ItemKind> = new Set([
  "lion",
  "wolf",
  "fox",
  "elephant",
]);

type Props = {
  context: RiverCrossingContext;
  looks: Looks;
  isPlaying: boolean;
  isWon: boolean;
  isSailing: boolean;
  /* What pulses: "tap me". */
  pointers: Pointers | null;
  /* A finger taps what `pointers` says, and nothing else is there to tap (0001). */
  isTeaching?: boolean;
  /* Won before, so there is nothing left to teach. */
  hasWonBefore?: boolean;
  onToggle: (item: number) => void;
  onSail: () => void;
};

/*
 * Every item is one button for the whole level, moved with a CSS transition:
 * the same element travels from shore to boat to shore, so it keeps keyboard
 * focus. The scene never mirrors (`dir="ltr"`).
 *
 * Reduced motion needs `transition-none`: leaving the transition out isn't
 * enough, as the inline duration would then animate every property.
 *
 * A cell is as large as the page's column and the window's height allow, so
 * every button is in view without scrolling (`--around` is all but the scene,
 * with the rules on one line). On short windows items stop shrinking at 3.2rem,
 * as long as the scene still fits with its rules (5rem) after scrolling. In
 * large windows they stop growing at 6.4rem.
 */
export function Scene({
  context,
  looks: { scenery, coats },
  isPlaying,
  isWon,
  isSailing,
  pointers,
  isTeaching = false,
  hasWonBefore = false,
  onToggle,
  onSail,
}: Props) {
  const { t } = useTranslation();
  const { level, lineUp, boatSide, loss, isHintShown, refusedTap } = context;
  const { grass, fall, isFallSlow, isWindy } = LOOKS[scenery.look];
  const outfit = fall ? OUTFIT_FOR[fall] : "light";
  const { items } = LEVELS[level];
  const lossStage = useLossStage(loss);
  const isLanding = useIsLanding(isSailing || lossStage === "waiting");
  const model = sceneModelOf(context, {
    isPlaying,
    isSailing,
    isLanding,
    lossStage,
    hasWonBefore,
  });
  const { isTrading, swapLesson } = model;
  const pouchJumps = usePouchJumps(model);
  // For every kangaroo: no level has two yet, so it is the one who catches.
  const pouchJump = pouchJumps.find((jump) => jump !== null);
  const { seats, stuck, seatsTaken: firstFreeSeat } = model.boat;
  const isOneRow = useMediaQuery(ONE_ROW_QUERY);
  const isShortPhone = useMediaQuery(SHORT_PHONE_QUERY);
  let columns = SHORE_COLUMNS;
  if (isShortPhone) columns = shortPhoneColumns(level);
  // With room to spare, as much space beside a full row as below it.
  if (isOneRow) columns = oneRowColumns(level) + 2 * SHORE_PADDING;
  const home = placeLineUp(level, lineUp, columns);
  // Tab goes through the items as they stand in line.
  const inTabOrder = [...items.keys()].toSorted(
    (a, b) => home[a].row - home[b].row || home[a].x - home[b].x,
  );
  const geometry = geometryOf(home, columns);
  const { goalEdge, startEdge, height } = geometry;
  // What is left of the scene's width goes to the scenery, on both sides.
  const sceneRef = useRef<HTMLElement>(null);
  // Children slide an animal, tap two at once, or rest a thumb on the screen (0001).
  useTouchTaps(sceneRef);
  const aspectRatio = useAspectRatio(sceneRef);
  const sceneColumns = Math.max(columns, (aspectRatio ?? 0) * height);
  const sideColumns = (sceneColumns - columns) / 2;
  const layout = { home, geometry, sideColumns };
  const { x: boatX, y: boatY, width: boatWidth } = boatPlaceOf(model, geometry);
  // Between the boat and the sand it sails to next, a little nearer the boat.
  const waterTop =
    boatSide === "goal" ? boatY + BOAT_HEIGHT : goalEdge + SAND_REACH;
  const waterBottom = boatSide === "goal" ? startEdge - SAND_REACH : boatY;
  const sailButtonY =
    (waterTop + waterBottom - SAIL_BUTTON_HEIGHT) / 2 +
    (boatSide === "goal" ? -SAIL_BUTTON_SHIFT : SAIL_BUTTON_SHIFT);
  // So that the biggest button isn't the first thing a new player taps.
  const isSailButtonAwaited = isTeaching && pointers?.isSail === false;
  const seatsFree = seats - firstFreeSeat;
  // Shown on the seats beside the chick, and by the grey sail button.
  const isWaitingForCompany = stuck === "lonely";
  // The donkey shows its wish itself once no seat is left to show it on.
  const isWaitingForFood = stuck === "hungry";
  const isFoodAboard = model.items.some(
    ({ seat, kind }) => seat !== null && !isCompany(kind),
  );

  const isDangerAboard = model.items.some(
    ({ seat, kind }) => seat !== null && DANGEROUS_KINDS.has(kind),
  );

  // Boat and passengers must share one timing, or they would drift apart.
  const isCrossing = isSailing || loss !== null;
  const moves = movesOf(model, layout, isCrossing);
  const bob = isWindy ? 0.045 : 0.025;
  const boatMotion = {
    "--bob": cells(bob),
    "--roll": isWindy ? "1.6deg" : "0.9deg",
  };

  /*
   * How it moves with the boat: around the boat's middle, seen from its own
   * seat. A rider is drawn smaller, so there every length counts for more.
   */
  function boatMotionOf(item: number) {
    const { x, y } = moves[item];
    const { seat, carrier } = model.items[item];
    const isRiding = carrier !== null && seat !== null;
    const scale = isRiding ? RIDER_SCALE : 1;
    const centreX = columns / 2 - x;
    const centreY = ROLL_CENTRE + (isRiding ? boatY - y : 0);
    const toOwnSize = (length: number) => 0.5 + (length - 0.5) / scale;

    return {
      ...(seat !== null
        ? { ...boatMotion, "--bob": cells(bob / scale) }
        : ASHORE_MOTION),
      transformOrigin: `${cells(toOwnSize(centreX) - ITEM_GAP)} ${cells(toOwnSize(centreY) - ITEM_GAP)}`,
    };
  }

  /* On its picture; the face is the picture's own. */
  function hasRoar(item: number) {
    const { kind, lossRole } = model.items[item];

    return scaresOthers(kind) && isRoaring(lossRole?.type);
  }

  /* `hasJustLanded` holds until the boat lands again, so nothing cuts the hop short. */
  function moodOf(item: number) {
    if (isWon) return "motion-safe:animate-cheer";
    if (hasRoar(item)) return "roaring";

    return model.items[item].hasJustLanded && "motion-safe:animate-hop";
  }

  function pointerNames({ items: pointedAt, isSail }: Pointers) {
    const names = isSail
      ? [t("riverCrossing.sail")]
      : pointedAt.map((item) => t(`riverCrossing.items.${items[item]}`));

    return names.join(", ");
  }

  /* Where the finger taps: low on the right, so that it hides no face or sign. */
  function fingerSpot({ items: [item], isSail }: Pointers) {
    if (isSail) return { x: columns / 2 + 0.42, y: sailButtonY + 0.55 };

    const { x, y } = moves[item];

    return { x: x + 0.78, y: y + 0.48 };
  }

  /* What the scene shows, in words for screen readers. */
  function statusText() {
    const sentences = [t("riverCrossing.seatsFree", { number: seatsFree })];
    if (isWaitingForCompany) {
      sentences.push(t("riverCrossing.help.chick"));
      if (isFoodAboard) sentences.push(t("riverCrossing.help.chickFood"));
    }
    if (stuck === "crowded") sentences.push(t("riverCrossing.help.skunk"));
    if (isWaitingForFood) sentences.push(t("riverCrossing.help.donkey"));
    if (model.items.some(({ isFlyingAcross }) => isFlyingAcross)) {
      sentences.push(t("riverCrossing.help.budgie"));
    }
    if (swapLesson !== null) sentences.push(t("riverCrossing.help.trade"));
    if (isHintShown && pointers) {
      sentences.push(`${t("riverCrossing.hint")}: ${pointerNames(pointers)}`);
    } else if (isTeaching && pointers) sentences.push(pointerNames(pointers));
    else if (isBoatCalled(context)) sentences.push(t("riverCrossing.sail"));

    return sentences.join(". ");
  }

  function placeOf(item: number) {
    const { seat, carrier, side, isHome } = model.items[item];
    if (seat !== null) return t("riverCrossing.place.boat");
    if (carrier !== null) return t("riverCrossing.place.pouch");

    const place = t(`riverCrossing.place.${side}`);

    return isTrading && isHome
      ? `${place}, ${t("riverCrossing.place.home")}`
      : place;
  }

  return (
    <div className="@container flex flex-col items-center gap-3 [--around:19rem] short:gap-2 short:[--around:16.5rem]">
      {/* A fixed height, so the scene doesn't jump between levels. */}
      <div className="flex min-h-9 w-full items-center">
        <RuleStrip level={level} loss={loss} isTappable />
      </div>
      {/* Clipped, not hidden: focus on prey that fled must not scroll it. */}
      <section
        ref={sceneRef}
        dir="ltr"
        aria-label={t("riverCrossing.scene")}
        className="relative isolate alive overflow-clip rounded-2xl shadow-md"
        style={
          {
            width: `min(100%, max(${FILLED_WIDTH}, ${cells(columns)}))`,
            height: cells(height),
            "--columns": sceneColumns,
            "--cell": `min(100cqw / ${columns}, 6.4rem, max((100svh - var(--around)) / ${height}, min(3.2rem, (100svh - 5rem) / ${height})))`,
            "--swell-ms": isWindy ? "1100ms" : "1900ms",
          } as CSSProperties
        }
      >
        <Landscape
          scenery={scenery}
          boat={{
            hull: {
              left: sideColumns + boatX - HULL_REACH,
              right: sideColumns + boatX + boatWidth + HULL_REACH,
            },
            // After a loss `isCrossing` stays on, also once the boat has landed.
            isInLane:
              boatSide === "goal" || isSailing || lossStage === "waiting",
            isMoving: isCrossing,
            isLost: loss !== null,
          }}
          geometry={{ ...geometry, columns: sceneColumns }}
          hasTwoFlags={isTrading}
        />
        {/* No transform or z-index: the weather falls between its layers. */}
        <div
          className="relative mx-auto h-full"
          style={{ width: cells(columns) }}
        >
          {isTrading &&
            inTabOrder
              .filter((item) => !model.items[item].isHome)
              .map((item) => {
                const side = isHomeShore(LEVELS[level], item, "start")
                  ? "start"
                  : "goal";
                const { x, y } = shorePlaceOf(item, side, layout);

                return (
                  <HomeSpot
                    key={item}
                    kind={items[item]}
                    coat={coats.items[item]}
                    grass={grass}
                    style={{
                      width: cells(CAST[items[item]].seats),
                      height: cells(1),
                      padding: cells(ITEM_GAP),
                      translate: `${cells(x)} ${cells(y)}`,
                    }}
                  />
                );
              })}
          {swapLesson !== null && (
            <SwapArrow
              x={home[swapLesson].x}
              fromY={shorePlaceOf(swapLesson, "goal", layout).y + 0.5}
              toY={shorePlaceOf(swapLesson, "start", layout).y + 0.5}
            />
          )}
          <div
            aria-hidden
            className="absolute top-0 left-0 transition-[translate] ease-in-out motion-reduce:transition-none"
            style={{
              width: cells(boatWidth),
              height: cells(1),
              translate: `${cells(boatX)} ${cells(boatY)}`,
              transitionDuration: `${isCrossing ? SAIL_MS : 300}ms`,
            }}
          >
            <div
              className="flex size-full afloat"
              style={
                {
                  ...boatMotion,
                  ...lifeOf(items.length),
                  transformOrigin: `50% ${cells(ROLL_CENTRE)}`,
                } as CSSProperties
              }
            >
              <Captain
                outfit={outfit}
                shade={coats.captain}
                className={cn(
                  "aspect-square h-full shrink-0 p-[calc(0.06*var(--cell))]",
                  isWon && "motion-safe:animate-cheer",
                )}
              />
              {Array.from({ length: seats }, (_, seat) => (
                <span
                  key={seat}
                  className="aspect-square h-full p-[calc(0.08*var(--cell))]"
                >
                  {isWaitingForFood && seat === firstFreeSeat ? (
                    <CornSeat className="size-full border-3 border-sky-950/75 motion-safe:animate-nudge" />
                  ) : (
                    <span
                      className={cn(
                        "grid size-full place-items-center rounded-full border-3 border-dashed border-sky-950/75",
                        isWaitingForCompany &&
                          seat === firstFreeSeat &&
                          "bg-white motion-safe:animate-nudge",
                      )}
                    >
                      {isWaitingForCompany && seat === firstFreeSeat && (
                        <Heart className="size-1/2 fill-current text-pink-500" />
                      )}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
          {inTabOrder.map((item) => {
            const {
              kind,
              side,
              seat,
              carrier,
              canMove,
              isBarred,
              isCalmed,
              isWatched,
              isTempted,
              isFlyingAcross,
              lossRole,
            } = model.items[item];
            const { x, y, isTurned, moveMs, delayMs, fadeMs, fadeDelayMs } =
              moves[item];
            const isAboard = seat !== null;
            const isRiding = carrier !== null && isAboard;
            const isPouched = carrier !== null && !isAboard;
            // A tap may fetch them into the boat while they are in the air.
            const jump = isAboard ? null : pouchJumps[item];
            const isEater = lossRole?.type === "strikes";
            const isEaten = lossRole?.type === "eaten";
            const isFleeing = lossRole?.type === "flees";
            const isFlying = lossRole?.type === "fliesOff";
            const isLeaving = isFleeing || isFlying;
            // The owl's are drawn from the front.
            const wingsOf =
              (isFlying && kind === "sparrow" && kind) ||
              (isFlyingAcross && kind === "budgie" && kind);
            const isAlerting = lossRole?.type === "warns";
            const isPointedAt = pointers?.items.includes(item) ?? false;

            return (
              <button
                key={item}
                type="button"
                // Not `disabled`, which would drop keyboard focus mid-trip.
                aria-disabled={!canMove}
                aria-pressed={isAboard}
                onClick={({ currentTarget }) => {
                  // The first tap may be a slip, or it called the boat (0001).
                  if (item === refusedTap) shake(currentTarget);
                  if (canMove) nod(currentTarget);
                  onToggle(item);
                }}
                aria-label={`${t(`riverCrossing.items.${kind}`)}: ${placeOf(item)}`}
                className={cn(
                  "absolute top-0 left-0 cursor-pointer touch-none rounded-full transition-[translate,scale,opacity] ease-in-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-sky-950 aria-disabled:cursor-default motion-reduce:transition-none",
                  (isAlerting || isEater || isFleeing) && "z-10",
                  // Over the boat, which it may cross.
                  (isFlying || isFlyingAcross) && "z-30 scale-75",
                  // Over who carries it, and the roof's edge, which would hide its eye.
                  isRiding && "z-30",
                  // Over who hides it, also while that one runs.
                  isPouched && "z-20",
                  // Over the neighbours and the boat's side.
                  jump && "z-30",
                  isEaten && "scale-0",
                  (isEaten || isLeaving) && "opacity-0",
                )}
                style={{
                  width: cells(CAST[kind].seats),
                  height: cells(1),
                  padding: cells(ITEM_GAP),
                  translate: `${cells(x)} ${cells(y)}`,
                  scale: carriedScaleOf(isRiding, isPouched),
                  // In the order of the class: translate, scale, opacity.
                  transitionDuration: jump
                    ? `${POUCH_JUMP_MS}ms`
                    : `${moveMs}ms, ${moveMs}ms, ${fadeMs}ms`,
                  transitionTimingFunction: jump
                    ? JUMP_EASINGS[jump]
                    : undefined,
                  transitionDelay: `${delayMs}ms, ${delayMs}ms, ${fadeDelayMs}ms`,
                }}
              >
                <span
                  className="block size-full afloat"
                  style={
                    {
                      ...boatMotionOf(item),
                      ...lifeOf(item),
                      "--cheer-delay": `${300 + home[item].x * 90}ms`,
                    } as CSSProperties
                  }
                >
                  {/*
                   * Its own element, or the picture would hop again after, and
                   * who just landed, with that hop still on, wouldn't jump.
                   */}
                  <span
                    className={cn(
                      "relative block size-full rounded-full transition-transform duration-0 motion-reduce:transition-none",
                      isPointedAt && "motion-safe:animate-nudge",
                      lossRole?.type === "wakes" && "motion-safe:animate-jump",
                      // The others who flee have no legs in their picture.
                      isFleeing && kind === "elephant" && "running",
                      jump && "pouch-jump",
                      jump === "out" && "pouch-jump-out",
                      pouchJump && hidesSmall(kind) && "catches",
                      isPointedAt &&
                        !isHintShown &&
                        "motion-reduce:outline-4 motion-reduce:-outline-offset-2 motion-reduce:outline-sky-950",
                    )}
                    // It turns as it starts to run, in one go: only the delay counts.
                    style={
                      {
                        transform: isTurned ? "scaleX(-1)" : undefined,
                        transitionDelay: `${delayMs}ms`,
                        "--run-delay": `${delayMs}ms`,
                        "--jump-ms": `${POUCH_JUMP_MS}ms`,
                        "--jump-height": cells(JUMP_HEIGHTS[side]),
                        // As they land in the pouch, or push off from it.
                        "--catch-delay":
                          pouchJump === "in"
                            ? `${POUCH_JUMP_MS - 60}ms`
                            : "0ms",
                      } as CSSProperties
                    }
                  >
                    {isFlying && kind === "owl" && <OwlWings />}
                    {wingsOf && (
                      <SideWing
                        bird={wingsOf}
                        marking={coats.items[item].marking}
                        isFar
                      />
                    )}
                    <ItemPicture
                      kind={kind}
                      isRiding={isRiding}
                      isCalmed={isCalmed}
                      isWatched={isWatched}
                      isTempted={isTempted}
                      isFlyingAcross={isFlyingAcross}
                      lossRole={lossRole?.type}
                      outfit={outfit}
                      {...coats.items[item]}
                      className={cn(
                        "size-full drop-shadow-md",
                        // The jump hides the rest of them by itself.
                        isPouched && !jump && IN_POUCH,
                        moodOf(item),
                      )}
                    />
                    {wingsOf && (
                      <SideWing
                        bird={wingsOf}
                        marking={coats.items[item].marking}
                      />
                    )}
                    {/*
                     * The light bulb's orange (0008), in dark mode too: the
                     * scene keeps its colours. The white edge is for the
                     * contrast on grass, sand and water. On top of the
                     * picture, as neighbours leave no room around it.
                     */}
                    {isPointedAt && isHintShown && (
                      <span className="absolute inset-0 rounded-full border-4 border-amber-600 ring-2 ring-white" />
                    )}
                    {isBarred && (
                      <BarredSeat className="motion-safe:animate-pop" />
                    )}
                    {isWaitingForFood &&
                      seatsFree === 0 &&
                      isAboard &&
                      needsFood(kind) && (
                        <CornSeat className="absolute top-[6%] -right-[4%] size-[44%] border-2 border-sky-950/75 motion-safe:animate-pop" />
                      )}
                    {isAlerting && <AlertSign />}
                  </span>
                </span>
              </button>
            );
          })}
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 transition-[translate] ease-in-out motion-reduce:transition-none"
            style={{
              width: cells(boatWidth + 2 * HULL_REACH),
              height: cells(0.45),
              translate: `${cells(boatX - HULL_REACH)} ${cells(boatY + HULL_TOP)}`,
              transitionDuration: `${isCrossing ? SAIL_MS : 300}ms`,
            }}
          >
            <div
              className="relative size-full afloat"
              style={
                {
                  ...boatMotion,
                  transformOrigin: `50% ${cells(ROLL_CENTRE - HULL_TOP)}`,
                } as CSSProperties
              }
            >
              {fall && (
                <Roof
                  seats={seats}
                  className="absolute left-0 w-full"
                  style={{
                    top: cells(ROOF_TOP - HULL_TOP),
                    height: cells(ROOF_HEIGHT),
                  }}
                />
              )}
              <Hull
                seats={seats}
                hasBarrier={isDangerAboard}
                className="relative size-full"
              />
            </div>
          </div>
          {isTeaching && pointers && (
            <TapFinger
              {...fingerSpot(pointers)}
              target={pointerNames(pointers)}
            />
          )}
        </div>
        {fall && <Weather fall={fall} isSlow={isFallSlow} />}
        {/* After the boat and the weather, to be drawn on top of both. */}
        {(isPlaying || isSailing) && !isSailButtonAwaited && (
          <SailButton
            boatSide={boatSide}
            isSailing={isSailing}
            isBlocked={stuck !== null}
            isRefused={refusedTap === "sail"}
            isNudging={pointers?.isSail ?? false}
            isHinted={isHintShown}
            onSail={onSail}
            style={{
              top: cells(sailButtonY),
              fontSize: cells(SAIL_BUTTON_HEIGHT),
            }}
          />
        )}
        {/*
         * One string, never several: a browser's translation moves text nodes,
         * and React crashes when it then removes one of its own.
         */}
        <output className="sr-only">{statusText()}</output>
      </section>
    </div>
  );
}
