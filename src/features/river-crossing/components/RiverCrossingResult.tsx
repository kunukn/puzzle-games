import { LevelResult } from "@/features/game-shell/components/LevelResult";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import type { RiverCrossingContext } from "@/features/river-crossing/engine/machine";
import { isBrokenBy, rulesOf } from "@/features/river-crossing/engine/rules";
import { ruleTexts } from "@/features/river-crossing/ruleTexts";
import { useTranslation } from "react-i18next";
import { WonTrips } from "./TripDots";

type Props = {
  context: RiverCrossingContext;
  onRestart: () => void;
  onNextLevel: () => void;
};

/* The dock once a level ends: the stars, the time and the trips, or what went wrong. */
export function RiverCrossingResult({
  context,
  onRestart,
  onNextLevel,
}: Props) {
  const { t } = useTranslation();
  const { level, loss } = context;
  const brokenRule =
    loss && rulesOf(LEVELS[level]).find((rule) => isBrokenBy(rule, loss));

  return (
    <LevelResult
      isWon={!loss}
      hasNextLevel={level + 1 < LEVELS.length}
      onRestart={onRestart}
      onNextLevel={onNextLevel}
    >
      {loss ? (
        <span className="leading-5 text-subtle">
          {brokenRule && ruleTexts(t, brokenRule)[0]}
        </span>
      ) : (
        <WonTrips context={context} />
      )}
    </LevelResult>
  );
}
