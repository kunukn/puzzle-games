import { isMotionReduced } from "@/features/game-shell/settings";
import type { Pointers } from "@/features/river-crossing/hint";
import {
  calmsLion,
  culpritOf,
  isChase,
  isCompany,
  isHomeShore,
  isTradingPlaces,
  ITEM_SEATS,
  LEVELS,
  oneRowColumns,
  othersBeside,
  placeLineUp,
  rideOf,
  shunsCompany,
  seatsTaken,
  SHORE_COLUMNS,
  SWAP_LESSON_LEVEL,
  shortPhoneColumns,
  whyStuck,
  type ItemKind,
} from "@/features/river-crossing/logic";
import {
  canToggle,
  EAT_DELAY_MS,
  FLEE_DELAY_MS,
  isBoatCalled,
  itemsOn,
  SAIL_MS,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import { LOOKS, type Fall } from "@/features/river-crossing/scenery";
import { cn } from "@/utils/cn";
import { useAspectRatio } from "@/utils/useAspectRatio";
import { useMediaQuery } from "@/utils/useMediaQuery";
import { useOverlappingTaps } from "@/utils/useOverlappingTaps";
import { Heart } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { AlertSign } from "./AlertSign";
import { BarredSeat } from "./BarredSeat";
import {
  cells,
  geometryOf,
  RIDER_SCALE,
  RIDER_SPOT,
  SAND_REACH,
  SHORE_PADDING,
} from "./geometry";
import { HomeSpot } from "./HomeSpot";
import { Hull } from "./Hull";
import {
  Captain,
  ItemPicture,
  LOOKS_TOWARDS,
  type LionState,
  type Outfit,
} from "./ItemPicture";
import { Landscape } from "./Landscape";
import { OwlWings } from "./OwlWings";
import { Roof } from "./Roof";
import { RuleStrip } from "./RuleStrip";
import { SailButton } from "./SailButton";
import { SwapArrow } from "./SwapArrow";
import { useLossStage } from "./useLossStage";
import { Weather } from "./Weather";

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

/* What the owl does at each stage of a loss. */
const OWL_AT = {
  waiting: "asleep",
  alert: "awake",
  strike: "flying",
} as const;

/* The eater comes for its prey, which it reaches as the prey is eaten up. */
const STRIKE_MS = 600;
const EAT_MS = 600;
/* Chased prey runs out of the scene, slow enough to follow. */
const FLEE_MS = 1200;
/* The owl may have the whole river to cross, and its wings are to be seen. */
const FLY_MS = 1700;

/*
 * "No": a tiny shake. Not a CSS animation, as each tap has to restart it. It
 * moves `transform`, since the way to the boat and back uses `translate`.
 */
function shake(button: HTMLElement) {
  if (isMotionReduced()) return;

  const transform = [0, -0.05, 0.05, -0.03, 0.03, 0].map(
    (distance) => `translateX(${cells(distance)})`,
  );
  button.animate({ transform }, { id: "shake", duration: 300 });
}

/* Out of step with each other: --life-ms and --life-delay for `alive`. */
function lifeOf(index: number) {
  return {
    "--life-ms": `${7000 + ((index * 3) % 7) * 650}ms`,
    "--life-delay": `${-1900 * (index + 1)}ms`,
  };
}

/* What the captain wears; "light" when nothing falls. */
const OUTFIT_FOR: Record<Fall, Outfit> = {
  rain: "rain",
  storm: "rain",
  snow: "snow",
  lightSnow: "snow",
};

type Props = {
  context: RiverCrossingContext;
  isPlaying: boolean;
  isWon: boolean;
  isSailing: boolean;
  /* What pulses: "tap me". */
  pointers: Pointers | null;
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
 * every button is in view without scrolling (`--around` is all but the scene
 * and the empty space that ends the page, with the rules on one line). On short
 * windows items stop shrinking at 3.2rem, as long as the scene still fits with
 * its rules (5rem) after scrolling. In large windows they stop growing at
 * 6.4rem.
 */
export function Scene({
  context,
  isPlaying,
  isWon,
  isSailing,
  pointers,
  hasWonBefore = false,
  onToggle,
  onSail,
}: Props) {
  const { t } = useTranslation();
  const {
    level,
    scenery,
    coats,
    lineUp,
    aboard,
    crossed,
    landed,
    boatSide,
    loss,
    isHintShown,
    refusedItem,
  } = context;
  const { grass, fall, isFallSlow, isWindy } = LOOKS[scenery.look];
  const outfit = fall ? OUTFIT_FOR[fall] : "light";
  const { items, seats } = LEVELS[level];
  const isTrading = isTradingPlaces(level);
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
  const aspectRatio = useAspectRatio(sceneRef);
  const sceneColumns = Math.max(columns, (aspectRatio ?? 0) * height);
  const sideColumns = (sceneColumns - columns) / 2;
  // Children tap two animals at once, or rest a thumb on the screen (0001).
  const itemsRef = useRef<HTMLDivElement>(null);
  useOverlappingTaps(itemsRef);
  const boatWidth = seats + 1;
  const boatX = (columns - boatWidth) / 2;
  // The top of the passengers, when the boat lies at either shore.
  const boatY = boatSide === "goal" ? goalEdge - 0.05 : startEdge - 1.1;
  // Between the boat and the sand it sails to next, a little nearer the boat.
  const waterTop =
    boatSide === "goal" ? boatY + BOAT_HEIGHT : goalEdge + SAND_REACH;
  const waterBottom = boatSide === "goal" ? startEdge - SAND_REACH : boatY;
  const sailButtonY =
    (waterTop + waterBottom - SAIL_BUTTON_HEIGHT) / 2 +
    (boatSide === "goal" ? -SAIL_BUTTON_SHIFT : SAIL_BUTTON_SHIFT);
  const firstFreeSeat = seatsTaken(level, aboard);
  const seatsFree = seats - firstFreeSeat;
  const ride = rideOf(level, aboard);
  const seated = aboard.filter((item) => item !== ride?.rider);
  // Shown in the boat, on the seats beside the chick or the skunk, and by the
  // grey sail button. A chick needs an animal: food aboard is crossed out once
  // it fills the boat, as then it has to make room. A skunk minds only the
  // animals (0002).
  const stuck = isPlaying ? whyStuck(level, aboard) : null;
  const isWaitingForCompany = stuck === "lonely";
  const isFoodAboard = aboard.some((item) => !isCompany(items[item]));

  function isBarred(kind: ItemKind): boolean {
    if (stuck === "crowded") return isCompany(kind) && !shunsCompany(kind);

    return isWaitingForCompany && seatsFree === 0 && !isCompany(kind);
  }

  // Boat and passengers must share one timing, or they would drift apart.
  const isCrossing = isSailing || loss !== null;
  const lossStage = useLossStage(loss);
  const strike = lossStage === "strike" ? loss : null;
  const eaten = strike?.type === "pair" ? strike : null;
  const flying = strike?.type === "crowd" ? strike.owl : null;
  // Who runs out of the scene, and from whom.
  let fleeing: readonly number[] = [];
  if (strike?.type === "scare") fleeing = strike.scared;
  if (eaten && isChase(eaten.pair)) fleeing = [eaten.prey];
  const chaser = strike && culpritOf(strike);
  const alerting = loss && lossStage === "alert" ? culpritOf(loss) : null;
  // Who wakes the owl: they jump under its sign (0007).
  let waking: number[] = [];
  if (loss?.type === "crowd" && lossStage === "alert") {
    waking = othersBeside(level, itemsOn(sideOf(loss.owl), context), loss.owl);
  }
  const bob = isWindy ? 0.045 : 0.025;
  const boatMotion = {
    "--bob": cells(bob),
    "--roll": isWindy ? "1.6deg" : "0.9deg",
  };

  function sideOf(item: number) {
    return crossed.includes(item) ? "goal" : "start";
  }

  /* Its place on a shore: the one it stands on, unless told otherwise. */
  function ashore(item: number, side = sideOf(item)) {
    const { x, row } = home[item];

    const shoreY = side === "goal" ? 0 : startEdge;

    return { x, y: shoreY + SHORE_PADDING + row };
  }

  /* Whether it stands on the shore it belongs on. */
  function isHome(item: number) {
    return !aboard.includes(item) && isHomeShore(level, item, sideOf(item));
  }

  /*
   * Who the arrow is for: once the boat is there to fetch it. A game saved
   * before the arrow came can have it further in, where the boat is in the way.
   */
  const isSwapTaught =
    level === SWAP_LESSON_LEVEL && !hasWonBefore && isPlaying;
  const [leftmost] = inTabOrder;
  const isArrowShown =
    isSwapTaught &&
    boatSide === "goal" &&
    isHomeShore(level, leftmost, "start") &&
    crossed.includes(leftmost) &&
    !aboard.includes(leftmost);

  function positionOf(item: number): { x: number; y: number } {
    if (item === ride?.rider) {
      const { x, y } = positionOf(ride.carrier);

      return { x: x + RIDER_SPOT.x - 0.5, y: y + RIDER_SPOT.y - 0.5 };
    }

    const seat = seated.indexOf(item);
    if (seat >= 0) {
      const before = seatsTaken(level, seated.slice(0, seat));

      return { x: boatX + 1 + before, y: boatY };
    }

    if (chaser !== null && fleeing.includes(item)) {
      return fleeFrom(chaser, item);
    }

    // Up and out of the scene, a little to the middle, with room for its wings.
    if (item === flying)
      return { x: (home[item].x + columns / 2) / 2, y: -1.5 };

    return ashore(item === eaten?.eater ? eaten.prey : item);
  }

  /* Just outside the scene, on the side away from the chaser. */
  function fleeFrom(chaser: number, item: number) {
    const { y } = ashore(item);
    const isChaserOnLeft = home[chaser].x < home[item].x;

    const x = isChaserOnLeft
      ? columns + sideColumns
      : -sideColumns - ITEM_SEATS[items[item]];

    return { x, y };
  }

  /* Whether to mirror it, so that nobody runs backwards on a loss (0002). */
  function isTurned(item: number) {
    if (item !== eaten?.eater && !fleeing.includes(item)) return false;

    const distance = positionOf(item).x - home[item].x;
    if (distance === 0) return false;

    const direction = distance > 0 ? "right" : "left";
    const looksTowards = LOOKS_TOWARDS[items[item]];

    return looksTowards !== undefined && looksTowards !== direction;
  }

  /*
   * How it moves with the boat: around the boat's middle, seen from its own
   * seat. A rider is drawn smaller, so there every length counts for more.
   */
  function boatMotionOf(item: number) {
    const { x, y } = positionOf(item);
    const isRiding = item === ride?.rider;
    const scale = isRiding ? RIDER_SCALE : 1;
    const centreX = columns / 2 - x;
    const centreY = ROLL_CENTRE + (isRiding ? boatY - y : 0);
    const toOwnSize = (length: number) => 0.5 + (length - 0.5) / scale;

    return {
      ...(aboard.includes(item)
        ? { ...boatMotion, "--bob": cells(bob / scale) }
        : ASHORE_MOTION),
      transformOrigin: `${cells(toOwnSize(centreX) - ITEM_GAP)} ${cells(toOwnSize(centreY) - ITEM_GAP)}`,
    };
  }

  /* Its face shows the rule: calm with an elephant beside it (0002). */
  function lionStateOf(item: number): LionState {
    if (loss?.type === "scare" && lossStage !== "waiting") return "roaring";

    const isCalm = [...items.keys()].some(
      (other) =>
        calmsLion(items[other]) &&
        aboard.includes(other) === aboard.includes(item) &&
        crossed.includes(other) === crossed.includes(item),
    );

    return isCalm ? "calm" : "awake";
  }

  /* `landed` holds until the boat lands again, so nothing cuts the hop short. */
  function moodOf(item: number) {
    if (isWon) return "motion-safe:animate-cheer";
    if (loss?.type === "scare" && loss.lion === item && lossStage !== "waiting")
      return "roaring";

    return landed.includes(item) && "motion-safe:animate-hop";
  }

  function hintText({ items: hinted, isSail }: Pointers) {
    const names = isSail
      ? [t("riverCrossing.sail")]
      : hinted.map((item) => t(`riverCrossing.items.${items[item]}`));

    return `${t("riverCrossing.hint")}: ${names.join(", ")}`;
  }

  /* What the scene shows, in words for screen readers. */
  function statusText() {
    const sentences = [t("riverCrossing.seatsFree", { number: seatsFree })];
    if (isWaitingForCompany) {
      sentences.push(t("riverCrossing.help.chick"));
      if (isFoodAboard) sentences.push(t("riverCrossing.help.chickFood"));
    }
    if (stuck === "crowded") sentences.push(t("riverCrossing.help.skunk"));
    if (isArrowShown) sentences.push(t("riverCrossing.help.trade"));
    if (isHintShown && pointers) sentences.push(hintText(pointers));
    else if (isBoatCalled(context)) sentences.push(t("riverCrossing.sail"));

    return sentences.join(". ");
  }

  function placeOf(item: number) {
    if (aboard.includes(item)) return t("riverCrossing.place.boat");

    const place = t(`riverCrossing.place.${sideOf(item)}`);

    return isTrading && isHome(item)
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
          ref={itemsRef}
          className="relative mx-auto h-full"
          style={{ width: cells(columns) }}
        >
          {isTrading &&
            inTabOrder
              // Up is the usual way: only who goes down needs telling (0002).
              .filter(
                (item) => isHomeShore(level, item, "start") && !isHome(item),
              )
              .map((item) => {
                const { x, y } = ashore(item, "start");

                return (
                  <HomeSpot
                    key={item}
                    kind={items[item]}
                    coat={coats.items[item]}
                    grass={grass}
                    style={{
                      width: cells(ITEM_SEATS[items[item]]),
                      height: cells(1),
                      padding: cells(ITEM_GAP),
                      translate: `${cells(x)} ${cells(y)}`,
                    }}
                  />
                );
              })}
          {isArrowShown && (
            <SwapArrow
              x={home[leftmost].x}
              fromY={ashore(leftmost, "goal").y + 0.5}
              toY={ashore(leftmost, "start").y + 0.5}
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
                </span>
              ))}
            </div>
          </div>
          {inTabOrder.map((item) => {
            const kind = items[item];
            const { x, y } = positionOf(item);
            const isAboard = aboard.includes(item);
            const isRiding = item === ride?.rider;
            const isEater = item === eaten?.eater;
            const isPrey = item === eaten?.prey;
            const isFleeing = fleeing.includes(item);
            const isFlying = item === flying;
            const isLeaving = isFleeing || isFlying;
            const isAlerting = item === alerting;
            const isPointedAt = pointers?.items.includes(item) ?? false;
            let strikeDelay = 0;
            if (isPrey) strikeDelay = EAT_DELAY_MS;
            if (isFleeing) strikeDelay = FLEE_DELAY_MS;
            let moveMs = 300;
            if (isAboard && isCrossing) moveMs = SAIL_MS;
            if (isEater) moveMs = STRIKE_MS;
            if (isPrey) moveMs = EAT_MS;
            if (isFleeing) moveMs = FLEE_MS;
            if (isFlying) moveMs = FLY_MS;
            /*
             * Gone once it is out of the scene: a window that changes size
             * moves the scene's edge at once, but the item only after a while.
             */
            const fadeMs = isLeaving ? 0 : moveMs;
            const fadeDelay = isLeaving ? strikeDelay + moveMs : strikeDelay;

            return (
              <button
                key={item}
                type="button"
                // Not `disabled`, which would drop keyboard focus mid-trip.
                aria-disabled={!isPlaying || !canToggle(context, item)}
                aria-pressed={isAboard}
                onClick={({ currentTarget }) => {
                  // The first tap may be a slip, or it called the boat (0001).
                  if (item === refusedItem) shake(currentTarget);
                  onToggle(item);
                }}
                aria-label={`${t(`riverCrossing.items.${kind}`)}: ${placeOf(item)}`}
                className={cn(
                  "absolute top-0 left-0 cursor-pointer touch-pan-x touch-pan-y rounded-full transition-[translate,scale,opacity] ease-in-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-sky-950 aria-disabled:cursor-default motion-reduce:transition-none",
                  (isAlerting || isEater || isFleeing) && "z-10",
                  // Over the boat, which it may cross.
                  isFlying && "z-30 scale-75",
                  // Over the cow, and the roof's edge, which would hide its eye.
                  isRiding && "z-30",
                  isPrey && !isFleeing && "scale-0",
                  (isPrey || isLeaving) && "opacity-0",
                )}
                style={{
                  width: cells(ITEM_SEATS[kind]),
                  height: cells(1),
                  padding: cells(ITEM_GAP),
                  translate: `${cells(x)} ${cells(y)}`,
                  scale: isRiding ? RIDER_SCALE : undefined,
                  // In the order of the class: translate, scale, opacity.
                  transitionDuration: `${moveMs}ms, ${moveMs}ms, ${fadeMs}ms`,
                  transitionDelay: `${strikeDelay}ms, ${strikeDelay}ms, ${fadeDelay}ms`,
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
                      waking.includes(item) && "motion-safe:animate-jump",
                      // The others who flee have no legs in their picture.
                      isFleeing && kind === "elephant" && "running",
                      isPointedAt &&
                        !isHintShown &&
                        "motion-reduce:outline-4 motion-reduce:-outline-offset-2 motion-reduce:outline-sky-950",
                    )}
                    // It turns as it starts to run, in one go: only the delay counts.
                    style={
                      {
                        transform: isTurned(item) ? "scaleX(-1)" : undefined,
                        transitionDelay: `${strikeDelay}ms`,
                        "--run-delay": `${strikeDelay}ms`,
                      } as CSSProperties
                    }
                  >
                    {isFlying && <OwlWings />}
                    <ItemPicture
                      kind={kind}
                      isRiding={isRiding}
                      owl={lossStage ? OWL_AT[lossStage] : "asleep"}
                      lion={lionStateOf(item)}
                      outfit={outfit}
                      {...coats.items[item]}
                      className={cn("size-full drop-shadow-md", moodOf(item))}
                    />
                    {/*
                     * The light bulb's orange (0008), in dark mode too: the
                     * scene keeps its colours. The white edge is for the
                     * contrast on grass, sand and water. On top of the
                     * picture, as neighbours leave no room around it.
                     */}
                    {isPointedAt && isHintShown && (
                      <span className="absolute inset-0 rounded-full border-4 border-amber-600 ring-2 ring-white" />
                    )}
                    {isAboard && isBarred(kind) && (
                      <BarredSeat className="motion-safe:animate-pop" />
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
              <Hull seats={seats} className="relative size-full" />
            </div>
          </div>
        </div>
        {fall && <Weather fall={fall} isSlow={isFallSlow} />}
        {/* After the boat and the weather, to be drawn on top of both. */}
        {(isPlaying || isSailing) && (
          <SailButton
            boatSide={boatSide}
            isSailing={isSailing}
            isBlocked={stuck !== null}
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
