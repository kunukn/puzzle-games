import type { Mark } from "@/features/game-shell/marks";
import { useTranslation } from "react-i18next";
import { LevelMark } from "./LevelMark";
import { LevelResult } from "./LevelResult";
import { PlayTime } from "./PlayTime";

type Props = {
  /* What the game just played earned: "none" is a loss. */
  mark: Mark;
  playedMs: number;
  hasNextLevel: boolean;
  onNewGame: () => void;
  onNextLevel: () => void;
};

/* The dock once a level with one star ends: what a win earned, and its time. */
export function OneStarResult({
  mark,
  playedMs,
  hasNextLevel,
  onNewGame,
  onNextLevel,
}: Props) {
  const { t } = useTranslation();
  const isWon = mark !== "none";

  return (
    <LevelResult
      isWon={isWon}
      hasNextLevel={hasNextLevel}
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
          <span className="sr-only">{t(`levels.mark.${mark}`)}</span>
          <PlayTime ms={playedMs} />
        </>
      )}
    </LevelResult>
  );
}
