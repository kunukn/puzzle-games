import { DifficultyPicker } from "@/features/game-shell/components/DifficultyPicker";
import { GameButton } from "@/features/game-shell/components/GameButton";
import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { HighScoreBoard } from "@/features/game-shell/components/HighScoreBoard";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { ResultPanel } from "@/features/game-shell/components/ResultPanel";
import { savedLevel, useLevels } from "@/features/game-shell/levels";
import { getGameStage } from "@/features/landing/games";
import { LEVELS } from "@/features/treasure-dig/logic";
import { treasureDigMachine } from "@/features/treasure-dig/machine";
import { useMachine } from "@xstate/react";
import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Board } from "../components/Board";
import { DigsLeft } from "../components/DigsLeft";
import { TreasureDigHelp } from "../components/TreasureDigHelp";

const GAME = "treasureDig";

export function TreasureDig() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const [snapshot, send] = useMachine(treasureDigMachine, {
    input: { level: savedLevel(GAME, LEVELS.length) },
  });
  const { level, digs, treasure, startedAt, finishedAt } = snapshot.context;
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

  // Starts the new level at once: games are short, and a dialog needs reading.
  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "NEW_GAME", level: next });
  }

  return (
    <GameLayout
      title={t("games.treasureDig.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.treasureDig.name")}>
          <TreasureDigHelp level={level} />
        </HelpButton>
      }
      difficultyPicker={
        <DifficultyPicker
          levels={LEVELS.length}
          value={level}
          onChange={changeLevel}
          name="level"
        />
      }
      board={
        <Board
          level={level}
          digs={digs}
          revealedTreasure={snapshot.matches("lost") ? treasure : null}
          isPlaying={isPlaying}
          onDig={(square) => send({ type: "DIG", square })}
        />
      }
      dock={
        isPlaying ? (
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
            <DigsLeft used={digs.length} max={LEVELS[level].maxDigs} />
            <div className="flex shrink-0 gap-2">
              <HomeButton />
              <GameButton
                variant="secondary"
                label={t("treasureDig.newGame")}
                onClick={() => send({ type: "NEW_GAME" })}
              >
                <RotateCcw aria-hidden />
              </GameButton>
            </div>
          </div>
        ) : (
          <ResultPanel
            game={GAME}
            level={level}
            gameId={startedAt}
            isWon={isWon}
            run={{ steps: digs.length, elapsedMs: finishedAt - startedAt }}
            onPlayAgain={() => send({ type: "NEW_GAME" })}
          />
        )
      }
      highScores={
        <HighScoreBoard game={GAME} level={level} currentGameId={startedAt} />
      }
    />
  );
}
