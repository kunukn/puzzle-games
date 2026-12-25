import { LEVELS } from "@/features/find-mistakes/logic";
import { findMistakesMachine } from "@/features/find-mistakes/machine";
import { DifficultyPicker } from "@/features/game-shell/components/DifficultyPicker";
import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { HighScoreBoard } from "@/features/game-shell/components/HighScoreBoard";
import { ResultPanel } from "@/features/game-shell/components/ResultPanel";
import { savedLevel, useLevels } from "@/features/game-shell/levels";
import { getGameStage } from "@/features/landing/games";
import { useMachine } from "@xstate/react";
import { useTranslation } from "react-i18next";
import { Controls } from "../components/Controls";
import { FindMistakesHelp } from "../components/FindMistakesHelp";
import { Screens } from "../components/Screens";

const GAME = "findMistakes";

export function FindMistakes() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const [snapshot, send] = useMachine(findMistakesMachine, {
    input: { level: savedLevel(GAME, LEVELS.length) },
  });
  const { level, puzzle, found, misses, startedAt, finishedAt } =
    snapshot.context;
  const isPlaying = snapshot.matches("playing");

  // Starts the new level at once, as in Treasure Dig: a dialog needs reading.
  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "NEW_GAME", level: next });
  }

  return (
    <GameLayout
      isWide
      title={t("games.findMistakes.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.findMistakes.name")}>
          <FindMistakesHelp />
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
        <Screens
          // A fresh board per game, so no mark or animation carries over.
          key={startedAt}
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
          <ResultPanel
            game={GAME}
            level={level}
            gameId={startedAt}
            isWon={snapshot.matches("won")}
            run={{
              steps: found.length + misses.length,
              elapsedMs: finishedAt - startedAt,
            }}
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
