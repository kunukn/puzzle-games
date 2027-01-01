import { LevelResult } from "@/features/game-shell/components/LevelResult";
import { PlayTime } from "@/features/game-shell/components/PlayTime";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { starsFor } from "@/features/river-crossing/engine/logic";
import {
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/engine/machine";
import { isBrokenBy, rulesOf } from "@/features/river-crossing/engine/rules";
import { ruleTexts } from "@/features/river-crossing/ruleTexts";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";

type Props = {
  context: RiverCrossingContext;
  onRestart: () => void;
  onNextLevel: () => void;
};

/* The dock once a level ends: the stars and the time, or what went wrong. */
export function RiverCrossingResult({
  context,
  onRestart,
  onNextLevel,
}: Props) {
  const { t } = useTranslation();
  const { level, loss, playedMs } = context;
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
        <LevelStars
          stars={starsFor(LEVELS[level], winOf(context))}
          className="gap-1 motion-safe:animate-pop"
          starClassName="size-7"
        />
      )}
      {!loss && playedMs !== null && <PlayTime ms={playedMs} />}
    </LevelResult>
  );
}
