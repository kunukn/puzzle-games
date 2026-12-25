import {
  isChase,
  ITEM_SEATS,
  LEVELS,
  seatsTaken,
  SHORE_COLUMNS,
  type Cell,
} from "@/features/river-crossing/logic";
import {
  canToggle,
  SAIL_MS,
  STRIKE_DELAY_MS,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import { cn } from "@/utils/cn";
import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { Captain, ItemPicture } from "./ItemPicture";
import { RuleStrip } from "./RuleStrip";
import { SailButton } from "./SailButton";

/*
 * The scene is measured in cells, the space of a one-seat item: the goal
 * shore on top, the river, then the start shore. Shores are only as deep as
 * the level's rows of items, to leave more room for bigger items.
 */
const SHORE_PADDING = 0.12;
const RIVER_HEIGHT = 2.3;
/* How far the sand reaches to each side of a shore's edge. */
const SAND_REACH = 0.06;
/* The boat with its passengers, and the sail button on the open water. */
const BOAT_HEIGHT = 1.15;
const SAIL_BUTTON_HEIGHT = 0.86;

type Geometry = {
  /* Top and bottom of the river. */
  goalEdge: number;
  startEdge: number;
  height: number;
};

function geometryOf(home: readonly Cell[]): Geometry {
  const rows = Math.max(...home.map(({ row }) => row)) + 1;
  const goalEdge = rows + 2 * SHORE_PADDING;
  const startEdge = goalEdge + RIVER_HEIGHT;

  return { goalEdge, startEdge, height: startEdge + goalEdge };
}

/* Chased prey runs out of the scene, slow enough to follow. */
const FLEE_MS = 700;

/* Cells as a CSS length: 1cqw is 1% of the scene's width. */
function cells(count: number) {
  return `${(count * 100) / SHORE_COLUMNS}cqw`;
}

type Props = {
  context: RiverCrossingContext;
  isPlaying: boolean;
  isSailing: boolean;
  /* Nudges the items ashore: "tap me", on the level that teaches it. */
  isHinting: boolean;
  onToggle: (item: number) => void;
  onSail: () => void;
};

/*
 * Every item is one button for the whole level, moved with a CSS transition:
 * the same element travels from shore to boat to shore, so it keeps keyboard
 * focus. The scene never mirrors (`dir="ltr"`).
 *
 * Its width is capped by the window's height, so every button is in view
 * without scrolling (22rem is all but the scene and the empty space that ends
 * the page). On short windows items stop shrinking at 16rem, as long as the
 * scene still fits with its rules (5rem) after scrolling.
 */
export function Scene({
  context,
  isPlaying,
  isSailing,
  isHinting,
  onToggle,
  onSail,
}: Props) {
  const { t } = useTranslation();
  const { level, lineUp: home, aboard, crossed, boatSide, eaten } = context;
  const { items, seats } = LEVELS[level];
  // Tab goes through the items as they stand in line.
  const inTabOrder = [...items.keys()].toSorted(
    (a, b) => home[a].row - home[b].row || home[a].x - home[b].x,
  );
  const { goalEdge, startEdge, height } = geometryOf(home);
  const aspectRatio = SHORE_COLUMNS / height;
  const boatWidth = seats + 1;
  const boatX = (SHORE_COLUMNS - boatWidth) / 2;
  // The top of the passengers, when the boat lies at either shore.
  const boatY = boatSide === "goal" ? goalEdge - 0.05 : startEdge - 1.1;
  // Halfway between the boat and the sand it sails to next.
  const waterTop =
    boatSide === "goal" ? boatY + BOAT_HEIGHT : goalEdge + SAND_REACH;
  const waterBottom = boatSide === "goal" ? startEdge - SAND_REACH : boatY;
  const sailButtonY = (waterTop + waterBottom - SAIL_BUTTON_HEIGHT) / 2;
  const seatsFree = seats - seatsTaken(level, aboard);
  // Boat and passengers must share one timing, or they would drift apart.
  const isCrossing = isSailing || eaten !== null;
  const fleeing = eaten && isChase(eaten.pair) ? eaten.prey : null;

  function ashore(item: number) {
    const { x, row } = home[item];

    const shoreY = crossed.includes(item) ? 0 : startEdge;

    return { x, y: shoreY + SHORE_PADDING + row };
  }

  function positionOf(item: number) {
    const seat = aboard.indexOf(item);
    if (seat >= 0) {
      const before = seatsTaken(level, aboard.slice(0, seat));

      return { x: boatX + 1 + before, y: boatY };
    }

    if (eaten && item === fleeing) return fleeFrom(eaten.eater, item);

    return ashore(item === eaten?.eater ? eaten.prey : item);
  }

  /* Just outside the scene, on the side away from the chaser. */
  function fleeFrom(chaser: number, item: number) {
    const { y } = ashore(item);
    const isChaserOnLeft = home[chaser].x < home[item].x;

    return { x: isChaserOnLeft ? SHORE_COLUMNS : -ITEM_SEATS[items[item]], y };
  }

  function placeOf(item: number) {
    if (aboard.includes(item)) return t("riverCrossing.place.boat");

    return crossed.includes(item)
      ? t("riverCrossing.place.goal")
      : t("riverCrossing.place.start");
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {/* A fixed height, so the scene doesn't jump between levels. */}
      <div className="flex min-h-9 w-full items-center">
        <RuleStrip level={level} litPair={eaten?.pair} />
      </div>
      {/* Clipped, not hidden: focus on prey that fled must not scroll it. */}
      <section
        dir="ltr"
        aria-label={t("riverCrossing.scene")}
        className="@container relative w-full overflow-clip rounded-2xl shadow-lg"
        style={{
          aspectRatio,
          maxWidth: `max((100svh - 22rem) * ${aspectRatio}, min(16rem, (100svh - 5rem) * ${aspectRatio}))`,
        }}
      >
        <Landscape goalEdge={goalEdge} startEdge={startEdge} height={height} />
        <div
          aria-hidden
          className="absolute top-0 left-0 ease-in-out motion-safe:transition-[translate]"
          style={{
            width: cells(boatWidth),
            height: cells(1),
            translate: `${cells(boatX)} ${cells(boatY)}`,
            transitionDuration: `${isCrossing ? SAIL_MS : 300}ms`,
          }}
        >
          <div className="flex size-full">
            <Captain className="aspect-square h-full shrink-0 p-[1.2cqw]" />
            {Array.from({ length: seats }, (_, seat) => (
              <span key={seat} className="aspect-square h-full p-[1.6cqw]">
                <span className="block size-full rounded-full border-3 border-dashed border-sky-900/75" />
              </span>
            ))}
          </div>
        </div>
        {inTabOrder.map((item) => {
          const kind = items[item];
          const { x, y } = positionOf(item);
          const isAboard = aboard.includes(item);
          const isEater = item === eaten?.eater;
          const isPrey = item === eaten?.prey;
          const isFleeing = item === fleeing;
          let strikeDelay = 0;
          if (isEater) strikeDelay = STRIKE_DELAY_MS;
          if (isPrey) strikeDelay = STRIKE_DELAY_MS + 200;
          let moveMs = 300;
          if (isAboard && isCrossing) moveMs = SAIL_MS;
          if (isFleeing) moveMs = FLEE_MS;

          return (
            <button
              key={item}
              type="button"
              // Not `disabled`, which would drop keyboard focus mid-trip.
              aria-disabled={!isPlaying || !canToggle(context, item)}
              aria-pressed={isAboard}
              onClick={() => onToggle(item)}
              aria-label={`${t(`riverCrossing.items.${kind}`)}: ${placeOf(item)}`}
              className={cn(
                "absolute top-0 left-0 cursor-pointer touch-manipulation rounded-full p-[0.8cqw] ease-in-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-sky-700 aria-disabled:cursor-default motion-safe:transition-[translate,scale,opacity]",
                (isEater || isFleeing) && "z-10",
                isPrey && !isFleeing && "scale-0 opacity-0",
              )}
              style={{
                width: cells(ITEM_SEATS[kind]),
                height: cells(1),
                translate: `${cells(x)} ${cells(y)}`,
                transitionDuration: `${moveMs}ms`,
                transitionDelay: `${strikeDelay}ms`,
              }}
            >
              <ItemPicture
                kind={kind}
                className={cn(
                  "size-full drop-shadow-md",
                  isHinting && !isAboard && "motion-safe:animate-nudge",
                )}
              />
            </button>
          );
        })}
        <Hull
          seats={seats}
          className="pointer-events-none absolute top-0 left-0 z-20 ease-in-out motion-safe:transition-[translate]"
          style={{
            width: cells(boatWidth + 0.7),
            height: cells(0.45),
            translate: `${cells(boatX - 0.35)} ${cells(boatY + 0.7)}`,
            transitionDuration: `${isCrossing ? SAIL_MS : 300}ms`,
          }}
        />
        {(isPlaying || isSailing) && (
          <SailButton
            boatSide={boatSide}
            isSailing={isSailing}
            isHinting={isPlaying && seatsFree === 0}
            onSail={onSail}
            style={{
              top: cells(sailButtonY),
              fontSize: cells(SAIL_BUTTON_HEIGHT),
            }}
          />
        )}
        <output className="sr-only">
          {t("riverCrossing.seatsFree", { number: seatsFree })}
        </output>
      </section>
    </div>
  );
}

/* The boat's side, in front of the passengers so they sit in it. */
function Hull({ seats, ...props }: { seats: number } & ComponentProps<"svg">) {
  const width = (seats + 1.7) * 64;

  return (
    <svg viewBox={`0 0 ${width} 29`} aria-hidden {...props}>
      <path
        d={`M1 2 H${width - 1} Q${width - 8} 28 ${width - 34} 28 H34 Q8 28 1 2 Z`}
        fill="#92400e"
      />
      <path d={`M1 2 H${width - 1} L${width - 3} 9 H3 Z`} fill="#d97706" />
    </svg>
  );
}

/* Shores, water and the goal's flag; fixed colours, like the landing pictures. */
function Landscape({ goalEdge, startEdge, height }: Geometry) {
  const width = SHORE_COLUMNS;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden
      className="absolute inset-0 size-full"
    >
      <rect width={width} height={height} fill="#7dd3fc" />
      <rect width={width} height={goalEdge + SAND_REACH} fill="#fde68a" />
      <rect width={width} height={goalEdge - SAND_REACH} fill="#a3d977" />
      <rect
        y={startEdge - SAND_REACH}
        width={width}
        height={height}
        fill="#fde68a"
      />
      <rect
        y={startEdge + SAND_REACH}
        width={width}
        height={height}
        fill="#a3d977"
      />
      <g fill="none" stroke="#e0f2fe" strokeWidth="0.06" strokeLinecap="round">
        {[
          [0.25, 0.6],
          [4.1, 0.95],
          [0.35, 1.45],
          [3.95, 1.8],
        ].map(([x, y]) => (
          <path
            key={y}
            d={`M${x} ${goalEdge + y} q0.14 -0.14 0.28 0 t0.28 0`}
          />
        ))}
      </g>
      {/* The goal's flag: a full row of items may cover it once they land. */}
      <g transform={`translate(${width - 0.46} ${goalEdge - 0.12})`}>
        <path
          d="M0 0 V-0.8"
          stroke="#78350f"
          strokeWidth="0.06"
          strokeLinecap="round"
        />
        <path d="M0.03 -0.82 L0.35 -0.67 L0.03 -0.51 Z" fill="#dc2626" />
      </g>
    </svg>
  );
}
