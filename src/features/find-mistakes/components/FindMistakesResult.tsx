import { LEVELS } from "@/features/find-mistakes/logic";
import { markOf } from "@/features/find-mistakes/progress";
import { LevelResult } from "@/features/game-shell/components/LevelResult";
import { PlayTime } from "@/features/game-shell/components/PlayTime";
import { useTranslation } from "react-i18next";
import { LevelMark } from "./LevelMark";

type Props = {
  level: number;
  /* False after giving up. */
  isWon: boolean;
  misses: number;
  playedMs: number;
  onNewGame: () => void;
  onNextLevel: () => void;
};

/* The dock once a level ends: what a win earned, and its time. */
export function FindMistakesResult({
  level,
  isWon,
  misses,
  playedMs,
  onNewGame,
  onNextLevel,
}: Props) {
  const { t } = useTranslation();
  const mark = markOf({ misses });

  return (
    <LevelResult
      isWon={isWon}
      hasNextLevel={level + 1 < LEVELS.length}
      onRestart={onNewGame}
      onNextLevel={onNextLevel}
    >
      {isWon && (
        <>
          <LevelMark
            mark={mark}
            className="gap-1 motion-safe:animate-pop"
            iconClassName="size-7"
          />
          <span className="sr-only">{t(`findMistakes.mark.${mark}`)}</span>
          <PlayTime ms={playedMs} />
        </>
      )}
    </LevelResult>
  );
}
