import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { OneStarLevelPicker } from "@/features/game-shell/components/OneStarLevelPicker";
import { OneStarResult } from "@/features/game-shell/components/OneStarResult";
import { savedOpenLevel, useLevels } from "@/features/game-shell/levels";
import { usePauseWhenHidden } from "@/features/game-shell/usePauseWhenHidden";
import { getGameStage } from "@/features/landing/games";
import { LEVELS } from "@/features/treasure-dig/logic";
import {
  digCountOf,
  treasureDigMachine,
} from "@/features/treasure-dig/machine";
import {
  deleteProgress,
  markOf,
  useProgress,
} from "@/features/treasure-dig/progress";
import { cn } from "@/utils/cn";
import { useMachine } from "@xstate/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Board } from "../components/Board";
import { Controls } from "../components/Controls";
import { PalmClue } from "../components/PalmClue";
import { TreasureDigHelp } from "../components/TreasureDigHelp";

const GAME = "treasureDig";

export function TreasureDig() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const { bestWins, recordWin } = useProgress();
  const [snapshot, send, actor] = useMachine(treasureDigMachine, {
    input: {
      level: savedOpenLevel(GAME, LEVELS, useProgress.getState().bestWins),
    },
  });
  usePauseWhenHidden(actor);
  const { level, round, oldDigs, palms, digs, treasure, playedMs } =
    snapshot.context;
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");
  const digCount = digCountOf(snapshot.context);

  // Safe to run twice: only the best win is kept.
  useEffect(() => {
    if (!isWon) return;

    recordWin(level, { digs: digCount, timeMs: playedMs });
  }, [isWon, level, digCount, playedMs, recordWin]);

  // Starts the new level at once: games are short, and a dialog needs reading.
  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "NEW_GAME", level: next });
  }

  return (
    <GameLayout
      hasLevelLocks
      onDeleteProgress={deleteProgress}
      title={t("games.treasureDig.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.treasureDig.name")}>
          <TreasureDigHelp level={level} />
        </HelpButton>
      }
      levelPicker={
        <OneStarLevelPicker
          game={GAME}
          levels={LEVELS}
          level={level}
          bestWins={bestWins}
          markOf={(index) => markOf(index, bestWins[LEVELS[index].id])}
          onChange={changeLevel}
        />
      }
      board={
        <div
          className={cn(
            "mx-auto flex w-full flex-col gap-3 short:gap-2",
            // The clue takes room: less wide, so the map ends above the dock.
            palms.length > 0 &&
              "max-w-[max(20.5rem,100svh-22.5rem)] short:max-w-[max(20.5rem,100svh-17rem)]",
          )}
        >
          {palms.length > 0 && <PalmClue />}
          <Board
            // A fresh map per game, or the last one's hints would fade out on it.
            key={round}
            level={level}
            digs={[...oldDigs, ...digs]}
            palms={palms}
            revealedTreasure={snapshot.matches("lost") ? treasure : null}
            isPlaying={isPlaying}
            onDig={(square) => send({ type: "DIG", square })}
          />
        </div>
      }
      dock={
        isPlaying ? (
          <Controls
            level={level}
            digs={digs.length}
            onNewGame={() => send({ type: "NEW_GAME" })}
          />
        ) : (
          <OneStarResult
            mark={isWon ? markOf(level, { digs: digCount }) : "none"}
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
