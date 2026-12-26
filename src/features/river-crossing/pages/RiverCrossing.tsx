import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { TitleButton } from "@/features/game-shell/components/TitleButton";
import { savedLevel, useLevels } from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { getGameStage } from "@/features/landing/games";
import { pointersFor, type Pointers } from "@/features/river-crossing/hint";
import { LEVELS, seatsTaken } from "@/features/river-crossing/logic";
import {
  riverCrossingMachine,
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import { isUnlocked, useProgress } from "@/features/river-crossing/progress";
import { useRiverCrossingSounds } from "@/features/river-crossing/useRiverCrossingSounds";
import { useMachine } from "@xstate/react";
import { CloudSun } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { CharacterCatalog } from "../components/CharacterCatalog";
import { Controls } from "../components/Controls";
import { LevelPicker } from "../components/LevelPicker";
import { LevelResult } from "../components/LevelResult";
import { RiverCrossingHelp } from "../components/RiverCrossingHelp";
import { Scene } from "../components/Scene";

const GAME = "riverCrossing";

/*
 * The level last played. It is saved by number, so after a reorder it may be
 * one that isn't open: then the first not yet won, which always is.
 */
function initialLevel() {
  const level = savedLevel(GAME, LEVELS.length);
  const { bestWins } = useProgress.getState();

  const isOpen =
    useSettings.getState().areAllLevelsOpen || isUnlocked(bestWins, level);

  return isOpen ? level : LEVELS.findIndex(({ id }) => !(id in bestWins));
}

/* What pulses to say "tap me", while the player is to move. */
function pointersOf(context: RiverCrossingContext): Pointers {
  const { level, aboard, trips, isHintShown } = context;
  if (isHintShown) return pointersFor(context);

  // The first level teaches the controls: tap the sheep, then the sail button.
  const isTeaching = level === 0 && trips === 0 && aboard.length === 0;
  const hasFreeSeats = seatsTaken(level, aboard) < LEVELS[level].seats;

  return {
    items: isTeaching ? [...LEVELS[level].items.keys()] : [],
    isSail: !hasFreeSeats,
  };
}

export function RiverCrossing() {
  const { t } = useTranslation();
  const setLevel = useLevels((state) => state.setLevel);
  const recordWin = useProgress((state) => state.recordWin);
  // A new player first learns to play; later there is more to look up and try (0001).
  const hasWon = useProgress(
    ({ bestWins }) => Object.keys(bestWins).length > 0,
  );
  const areAllLevelsOpen = useSettings((state) => state.areAllLevelsOpen);
  const hasExtras = hasWon || areAllLevelsOpen;
  const [snapshot, send, actor] = useMachine(riverCrossingMachine, {
    input: { level: initialLevel() },
  });
  useRiverCrossingSounds(actor);
  const { context } = snapshot;
  const { level } = context;
  const { trips, broughtBack } = winOf(context);
  const isSailing = snapshot.matches("sailing");
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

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
      // Room for everyone in one row; the scene limits its own width.
      isWide
      title={t("games.riverCrossing.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.riverCrossing.name")}>
          <RiverCrossingHelp level={level} />
        </HelpButton>
      }
      catalog={hasExtras && <CharacterCatalog />}
      titleAction={
        hasExtras && (
          <TitleButton
            label={t("riverCrossing.changeWeather")}
            onClick={() => send({ type: "SHUFFLE_SCENERY" })}
            className="motion-safe:animate-pop"
          >
            <CloudSun aria-hidden />
          </TitleButton>
        )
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
          pointers={isPlaying ? pointersOf(context) : null}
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
            isPlaying={isPlaying}
            onHint={() => send({ type: "HINT" })}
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
