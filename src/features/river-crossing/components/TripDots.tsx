import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";

type Props = { trips: number; minTrips: number };

/*
 * One dot per trip. Empty dots show how many the best solution takes, so the
 * target needs no digits; trips past it turn orange.
 */
export function TripDots({ trips, minTrips }: Props) {
  const { t } = useTranslation();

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
              (index < minTrips
                ? "border-subtle bg-subtle"
                : "border-warning bg-warning"),
          )}
        />
      ))}
      <span className="sr-only">{t("highScores.steps", { count: trips })}</span>
    </span>
  );
}
