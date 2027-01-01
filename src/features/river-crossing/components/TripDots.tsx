import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { HelpPopoverContent } from "@/features/game-shell/components/HelpButton";
import { PlayTime } from "@/features/game-shell/components/PlayTime";
import { needlessTrips } from "@/features/river-crossing/engine/hint";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { starsFor } from "@/features/river-crossing/engine/logic";
import {
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/engine/machine";
import { cn } from "@/utils/cn";
import { useMemo, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";
import { TripsExplanation } from "./RuleExplanation";
import { TripDot, type TripDotState } from "./TripDot";

/* The most dots of the usual size that fit one row at 360px. */
const MOST_USUAL_DOTS = 13;
/* The same beside the three buttons of a won level. */
const MOST_USUAL_DOTS_WON = 9;

/*
 * One dot per trip. Empty dots show how many the best solution takes, so the
 * target needs no digits; trips too many turn orange. A tap explains them.
 * On a narrow phone a long level has smaller dots, so that its target stays in
 * one row. That follows from the level, or they would shrink during play; trips
 * too many, and the hint beside them, may still take a second row.
 */
export function TripDots({ level, trips }: { level: number; trips: number }) {
  const { t } = useTranslation();
  const { minTrips } = LEVELS[level];
  const explanation = t("riverCrossing.help.trips");

  return (
    <ExplainedTrips
      level={level}
      label={`${t("levels.steps", { count: trips })}. ${explanation}`}
      className={cn(
        "flex min-h-11 min-w-11 flex-wrap items-center justify-center gap-1 rounded-3xl bg-card px-3 py-2 shadow-sm hover:shadow-md",
        minTrips > MOST_USUAL_DOTS &&
          "max-[389px]:gap-[3px] max-[389px]:[--dot:9px]",
      )}
    >
      <Dots level={level} trips={trips} />
    </ExplainedTrips>
  );
}

/*
 * What a win earned, above its trips. Only now does a trip that carried someone
 * for nothing turn orange: during play it would give the trick away (0003).
 * Two rows of small dots fit the dock; a win with more trips shows its first.
 */
export function WonTrips({ context }: { context: RiverCrossingContext }) {
  const { level, trips, loads, playedMs } = context;
  // Searches the whole puzzle.
  const needless = useMemo(
    () => (loads ? needlessTrips(level, loads) : []),
    [level, loads],
  );

  return (
    <ExplainedTrips level={level} className="flex flex-col rounded-lg">
      <span className="flex items-center gap-1.5">
        <LevelStars
          stars={starsFor(LEVELS[level], winOf(context))}
          className="gap-1 motion-safe:animate-pop"
          starClassName="size-7"
        />
        {playedMs !== null && <PlayTime ms={playedMs} />}
      </span>
      <span
        className={cn(
          "flex max-h-4 max-w-34 flex-wrap overflow-hidden",
          trips > MOST_USUAL_DOTS_WON ? "gap-0.5 [--dot:7px]" : "mt-0.5 gap-1",
        )}
      >
        <Dots level={level} trips={trips} needless={needless} />
      </span>
    </ExplainedTrips>
  );
}

type ExplainedTripsProps = {
  level: number;
  /* Else the content says it. */
  label?: string;
  className: string;
  children: ReactNode;
};

/* A button that opens what the dots mean. */
function ExplainedTrips({
  level,
  label,
  className,
  children,
}: ExplainedTripsProps) {
  const { t } = useTranslation();
  const explanation = t("riverCrossing.help.trips");

  return (
    <Popover>
      <PopoverTrigger
        title={explanation}
        aria-label={label}
        className={cn(
          "transition [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-ring active:scale-95 data-open:ring-3 data-open:ring-ring",
          className,
        )}
      >
        {children}
      </PopoverTrigger>
      <HelpPopoverContent aria-label={explanation} sideOffset={8}>
        <TripsExplanation level={level} />
      </HelpPopoverContent>
    </Popover>
  );
}

type DotsProps = {
  level: number;
  trips: number;
  /* Per trip, whether it carried someone for nothing. */
  needless?: readonly boolean[];
};

function Dots({ level, trips, needless = [] }: DotsProps) {
  const { minTrips } = LEVELS[level];
  const stateOf = (trip: number): TripDotState => {
    if (trip >= trips) return "ahead";

    return trip >= minTrips || needless[trip] ? "wasted" : "made";
  };

  return Array.from({ length: Math.max(trips, minTrips) }, (_, trip) => (
    <TripDot key={trip} state={stateOf(trip)} />
  ));
}
