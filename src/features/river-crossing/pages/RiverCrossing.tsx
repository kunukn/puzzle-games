import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { savedLevel, useLevels } from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { getGameStage } from "@/features/landing/games";
import { LEVELS } from "@/features/river-crossing/logic";
import { riverCrossingMachine, winOf } from "@/features/river-crossing/machine";
import { isUnlocked, useProgress } from "@/features/river-crossing/progress";
import { useRiverCrossingSounds } from "@/features/river-crossing/useRiverCrossingSounds";
import { useMachine } from "@xstate/react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Controls } from "../components/Controls";
import { LevelPicker } from "../components/LevelPicker";
import { LevelResult } from "../components/LevelResult";
import { RiverCrossingHelp } from "../components/RiverCrossingHelp";
import { Scene } from "../components/Scene";

const GAME = "riverCrossing";

/* The level last played, or the first if it isn't open (any more). */
function initialLevel() {
  const level = savedLevel(GAME, LEVELS.length);

  const isOpen =
    useSettings.getState().areAllLevelsOpen ||
    isUnlocked(useProgress.getState().bestWins, level);

  return isOpen ? level : 0;
}

export function RiverCrossing() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const recordWin = useProgress((state) => state.recordWin);
  const [snapshot, send, actor] = useMachine(riverCrossingMachine, {
    input: { level: initialLevel() },
  });
  useRiverCrossingSounds(actor);
  const { context } = snapshot;
  const { level, aboard } = context;
  const { trips, broughtBack } = winOf(context);
  const isSailing = snapshot.matches("sailing");
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

  // The first level teaches the controls: tap the sheep, then the sail button.
  const isTeaching = level === 0 && trips === 0;

  // Safe to run twice: only the best win is kept.
  useEffect(() => {
    if (isWon) recordWin(level, { trips, broughtBack });
  }, [isWon, level, trips, broughtBack, recordWin]);

  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "START", level: next });
  }

  return (
    <GameLayout
      title={t("games.riverCrossing.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.riverCrossing.name")}>
          <RiverCrossingHelp level={level} />
        </HelpButton>
      }
      difficultyPicker={<LevelPicker level={level} onChange={changeLevel} />}
      board={
        <Scene
          // Fresh items per start, so none glide in from the last line-up.
          key={context.round}
          context={context}
          isPlaying={isPlaying}
          isWon={isWon}
          isSailing={isSailing}
          isHinting={isTeaching && aboard.length === 0}
          onToggle={(item) => send({ type: "TOGGLE", item })}
          onSail={() => send({ type: "SAIL" })}
        />
      }
      // The sail button is in the scene, so nothing may cover it.
      isDockSticky={!isPlaying && !isSailing}
      dock={
        isPlaying || isSailing ? (
          <Controls
            context={context}
            onRestart={() => send({ type: "START" })}
          />
        ) : (
          <LevelResult
            context={context}
            onRestart={() => send({ type: "START" })}
            onNextLevel={() => changeLevel(level + 1)}
          />
        )
      }
    />
  );
}
