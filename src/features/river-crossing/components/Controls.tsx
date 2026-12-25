import { paths } from "@/app/paths";
import { GameButton } from "@/features/game-shell/components/GameButton";
import { LEVELS } from "@/features/river-crossing/logic";
import type { RiverCrossingContext } from "@/features/river-crossing/machine";
import { House, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { TripDots } from "./TripDots";

type Props = {
  context: RiverCrossingContext;
  onRestart: () => void;
};

/*
 * The dock while playing: trips made, quit and start over. As tall as the
 * result that replaces it, so the scene stays put. Sailing is in the scene.
 */
export function Controls({ context, onRestart }: Props) {
  const { t } = useTranslation();
  const { level, trips } = context;

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-3">
      <TripDots trips={trips} minTrips={LEVELS[level].minTrips} />
      <div className="flex shrink-0 items-center gap-2">
        <GameButton asChild variant="secondary" label={t("nav.home")}>
          <Link to={paths.home}>
            <House aria-hidden />
          </Link>
        </GameButton>
        <GameButton
          variant="secondary"
          label={t("riverCrossing.startOver")}
          onClick={onRestart}
        >
          <RotateCcw aria-hidden />
        </GameButton>
      </div>
    </div>
  );
}
