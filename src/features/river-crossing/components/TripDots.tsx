import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { HelpPopoverContent } from "@/features/game-shell/components/HelpButton";
import { LEVELS } from "@/features/river-crossing/logic";
import { useTranslation } from "react-i18next";
import { TripsExplanation } from "./RuleExplanation";
import { TripDot, type TripDotState } from "./TripDot";

type Props = { level: number; trips: number; returns: readonly number[] };

/*
 * Whether a trip, counted from 0, costs the third star: one too many, or a
 * trip back with an item more than the level needs brought back.
 */
function isWasted(level: number, trip: number, returns: readonly number[]) {
  const { minTrips, minBroughtBack } = LEVELS[level];
  if (trip >= minTrips) return true;

  const isReturn = trip % 2 === 1;
  if (!isReturn) return false;

  const upToHere = returns.slice(0, (trip + 1) / 2);
  const broughtBack = upToHere.reduce((sum, count) => sum + count, 0);

  return upToHere[upToHere.length - 1] > 0 && broughtBack > minBroughtBack;
}

function dotState(
  level: number,
  trip: number,
  trips: number,
  returns: readonly number[],
): TripDotState {
  if (trip >= trips) return "ahead";

  return isWasted(level, trip, returns) ? "wasted" : "made";
}

/*
 * One dot per trip. Empty dots show how many the best solution takes, so the
 * target needs no digits; wasted trips turn orange. A tap explains them.
 */
export function TripDots({ level, trips, returns }: Props) {
  const { t } = useTranslation();
  const { minTrips } = LEVELS[level];
  const explanation = t("riverCrossing.help.trips");

  return (
    <Popover>
      <PopoverTrigger
        title={explanation}
        aria-label={`${t("highScores.steps", { count: trips })}. ${explanation}`}
        className="flex min-h-11 min-w-11 flex-wrap items-center justify-center gap-1 rounded-3xl bg-card px-3 py-2 shadow-sm transition [-webkit-tap-highlight-color:transparent] hover:shadow-md focus-visible:outline-3 focus-visible:outline-ring active:scale-95 data-open:ring-3 data-open:ring-ring"
      >
        {Array.from({ length: Math.max(trips, minTrips) }, (_, index) => (
          <TripDot key={index} state={dotState(level, index, trips, returns)} />
        ))}
      </PopoverTrigger>
      <HelpPopoverContent aria-label={explanation} sideOffset={8}>
        <TripsExplanation />
      </HelpPopoverContent>
    </Popover>
  );
}
