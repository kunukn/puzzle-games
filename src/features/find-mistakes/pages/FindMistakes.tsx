import { LEVELS } from "@/features/find-mistakes/logic";
import { findMistakesMachine } from "@/features/find-mistakes/machine";
import {
  deleteProgress,
  markOf,
  useProgress,
} from "@/features/find-mistakes/progress";
import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { OneStarLevelPicker } from "@/features/game-shell/components/OneStarLevelPicker";
import { OneStarResult } from "@/features/game-shell/components/OneStarResult";
import { savedOpenLevel, useLevels } from "@/features/game-shell/levels";
import { usePauseWhenHidden } from "@/features/game-shell/usePauseWhenHidden";
import { getGameStage } from "@/features/landing/games";
import { useMachine } from "@xstate/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Controls } from "../components/Controls";
import { FindMistakesHelp } from "../components/FindMistakesHelp";
import { Screens } from "../components/Screens";

const GAME = "findMistakes";

export function FindMistakes() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const { bestWins, recordWin } = useProgress();
  const [snapshot, send, actor] = useMachine(findMistakesMachine, {
    input: {
      level: savedOpenLevel(GAME, LEVELS, useProgress.getState().bestWins),
    },
  });
  usePauseWhenHidden(actor);
  const { level, round, puzzle, found, misses, playedMs } = snapshot.context;
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

  // Safe to run twice: only the best win is kept.
  useEffect(() => {
    if (!isWon) return;

    recordWin(level, { misses: misses.length, timeMs: playedMs });
  }, [isWon, level, misses, playedMs, recordWin]);

  // Starts the new level at once, as in the other games: a dialog needs reading.
  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "NEW_GAME", level: next });
  }

  return (
    <GameLayout
      isWide
      hasLevelLocks
      onDeleteProgress={deleteProgress}
      title={t("games.findMistakes.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.findMistakes.name")}>
          <FindMistakesHelp level={level} />
        </HelpButton>
      }
      levelPicker={
        <OneStarLevelPicker
          game={GAME}
          levels={LEVELS}
          level={level}
          bestWins={bestWins}
          markOf={(index) => markOf(bestWins[LEVELS[index].id])}
          onChange={changeLevel}
        />
      }
      board={
        <Screens
          // A fresh board per game, so no mark or animation carries over.
          key={round}
          level={level}
          puzzle={puzzle}
          found={found}
          misses={misses}
          isPlaying={isPlaying}
          isRevealed={snapshot.matches("gaveUp")}
          onTap={(square) => send({ type: "TAP", square })}
        />
      }
      dock={
        isPlaying ? (
          <Controls
            found={found.length}
            onGiveUp={() => send({ type: "GIVE_UP" })}
            onNewGame={() => send({ type: "NEW_GAME" })}
          />
        ) : (
          <OneStarResult
            mark={isWon ? markOf({ misses: misses.length }) : "none"}
            playedMs={playedMs}
            hasNextLevel={level + 1 < LEVELS.length}
            onNewGame={() => send({ type: "NEW_GAME" })}
            onNextLevel={() => changeLevel(level + 1)}
          />
        )
      }
    />
  );
}
