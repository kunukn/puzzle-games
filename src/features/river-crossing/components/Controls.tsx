import { paths } from "@/app/paths";
import { GameButton } from "@/features/game-shell/components/GameButton";
import type { RiverCrossingContext } from "@/features/river-crossing/machine";
import { House, Lightbulb, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { TripDots } from "./TripDots";

type Props = {
  context: RiverCrossingContext;
  /* False while the boat is under way. */
  isPlaying: boolean;
  onHint: () => void;
  onRestart: () => void;
};

/*
 * The dock while playing: trips made, a hint for who is stuck (0008), quit and
 * start over. As tall as the
 * result that replaces it, so the scene stays put. Sailing is in the scene.
 */
export function Controls({ context, isPlaying, onHint, onRestart }: Props) {
  const { t } = useTranslation();
  const { level, trips, returns, isHintOffered, isHintShown } = context;

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-3">
      <TripDots level={level} trips={trips} returns={returns} />
      <div className="flex shrink-0 items-center gap-2">
        {isHintOffered && (
          <GameButton
            variant="secondary"
            label={t("riverCrossing.hint")}
            // Not `disabled`, which would drop keyboard focus on every trip.
            aria-disabled={!isPlaying}
            aria-pressed={isHintShown}
            onClick={onHint}
            className="aria-pressed:ring-3 aria-pressed:ring-warning motion-safe:animate-pop"
          >
            <Lightbulb aria-hidden className="fill-warning/40 text-warning" />
          </GameButton>
        )}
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
