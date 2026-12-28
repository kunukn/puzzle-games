import {
  DUCK_LENGTH,
  planDive,
  type Hull,
} from "@/features/river-crossing/duckDive";
import { cn } from "@/utils/cn";
import { useEffect, useRef, useState } from "react";
import { cells, type Geometry } from "./geometry";

export type BoatOnRiver = {
  /* From the scene's left edge. */
  hull: Hull;
  /* It lies at the goal or is on its way: across the duck's lane. */
  isInLane: boolean;
  isMoving: boolean;
  isLost: boolean;
};

type Phase = "swimming" | "under" | "surfaced";

/*
 * Under water while the boat is where the duck swims. The duck is moved by CSS
 * alone, so its place follows from its animation's clock. That is read only when
 * something changes, not on every frame.
 */
function useDive(
  { hull: { left, right }, isInLane, isLost }: BoatOnRiver,
  columns: number,
) {
  const laneRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("swimming");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function rise() {
      // Nothing may draw the eye away from a loss.
      if (isLost) return;

      setPhase((current) => (current === "under" ? "surfaced" : current));
    }

    function update() {
      // None with reduced motion, when the duck is hidden, and none in jsdom.
      const [swim] = laneRef.current?.getAnimations?.() ?? [];
      const timing = swim?.effect?.getComputedTiming();
      if (!timing) return;

      const { isInTheWay, changesInMs } = planDive(
        {
          elapsedMs: Number(swim.currentTime) - Number(timing.delay),
          lapMs: Number(timing.duration),
          columns,
        },
        { left, right },
      );
      if (isInTheWay) setPhase("under");
      else rise();
      // A little late rather than early, or it would find that nothing changed.
      timer = setTimeout(update, changesInMs + 20);
    }

    if (isInLane) update();
    else rise();

    return () => clearTimeout(timer);
  }, [left, right, isInLane, isLost, columns]);

  return { laneRef, phase };
}

const BUBBLES = [
  { left: 0.2, size: 0.05, delay: "0.5s" },
  { left: 0.32, size: 0.07, delay: "0.9s" },
  { left: 0.42, size: 0.045, delay: "1.4s" },
];

type Props = { boat: BoatOnRiver; geometry: Geometry };

/* Swims past now and then. It dives for the boat, and rocks on its wave. */
export function Duck({ boat, geometry: { columns, goalEdge } }: Props) {
  const { laneRef, phase } = useDive(boat, columns);
  const isUnder = phase === "under";

  return (
    <div
      ref={laneRef}
      aria-hidden
      className="absolute left-0 animate-swim-past motion-reduce:hidden"
      style={{
        fontSize: cells(1),
        top: `${goalEdge + 0.75}em`,
        // As fast in a wide scene as in a narrow one.
        animationDuration: `${columns * 5}s`,
      }}
    >
      <div className="animate-meander">
        <div
          data-testid="duck"
          data-phase={phase}
          className={cn(
            "relative h-[0.44em]",
            boat.isMoving && !isUnder && "animate-bow-wave",
          )}
          style={{ width: `${DUCK_LENGTH}em` }}
        >
          {/* Ends at the waterline, which cuts off whatever is below it. */}
          <svg viewBox="0 -6 60 44" className="size-full">
            <g
              className={cn(
                "origin-center transform-fill",
                isUnder && "animate-duck-dive",
                phase === "surfaced" && "animate-duck-rise",
              )}
            >
              <g className="origin-center animate-paddle transform-fill">
                <path
                  d="M2 22 Q14 27 24 22 Q31 21 31.5 18 A9.5 9.5 0 1 1 47 19 Q47 23 46 27 Q43 44 28 44 Q8 44 2 22 Z"
                  fill="#f8fafc"
                />
                <path d="M47 11 L56 15 L47 18 Z" fill="#ea580c" />
                <circle cx="41" cy="12" r="1.9" fill="#1f2937" />
                <path d="M13 26 Q24 22 31 27 Q25 34 13 26 Z" fill="#cbd5e1" />
              </g>
            </g>
          </svg>
          <svg
            viewBox="0 0 60 10"
            className={cn(
              "absolute top-[0.38em] left-0 h-[0.1em] w-full transition-opacity duration-300",
              isUnder && "opacity-0 delay-200",
            )}
          >
            <path
              d="M3 6 q6.5 -5 13 0 t13 0 t13 0 t13 0"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          {/* A new ring each time it goes under or comes up. */}
          {phase !== "swimming" && (
            <svg
              key={phase}
              viewBox="0 0 60 20"
              className="absolute top-[0.32em] left-0 h-[0.2em] w-full animate-duck-ring"
            >
              <ellipse
                cx="30"
                cy="10"
                rx="26"
                ry="7"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="2.5"
              />
            </svg>
          )}
          {isUnder &&
            BUBBLES.map(({ left, size, delay }) => (
              <span
                key={left}
                className="absolute top-[0.36em] animate-bubble rounded-full bg-sky-50"
                style={{
                  left: `${left}em`,
                  width: `${size}em`,
                  height: `${size}em`,
                  animationDelay: delay,
                }}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
