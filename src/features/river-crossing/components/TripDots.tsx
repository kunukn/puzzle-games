import { LEVELS } from "@/features/river-crossing/logic";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";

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

/*
 * One dot per trip. Empty dots show how many the best solution takes, so the
 * target needs no digits; wasted trips turn orange.
 */
export function TripDots({ level, trips, returns }: Props) {
  const { t } = useTranslation();
  const { minTrips } = LEVELS[level];

  return (
    <span className="flex flex-wrap items-center gap-1">
      {Array.from({ length: Math.max(trips, minTrips) }, (_, index) => (
        <span
          key={index}
          aria-hidden
          className={cn(
            "size-2.5 rounded-full border-2",
            index >= trips && "border-muted-foreground",
            index < trips &&
              (isWasted(level, index, returns)
                ? "border-warning bg-warning"
                : "border-subtle bg-subtle"),
          )}
        />
      ))}
      <span className="sr-only">{t("highScores.steps", { count: trips })}</span>
    </span>
  );
}
