import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { TitleButton } from "@/features/game-shell/components/TitleButton";
import { savedOpenLevel, useLevels } from "@/features/game-shell/levels";
import { usePauseWhenHidden } from "@/features/game-shell/usePauseWhenHidden";
import { getGameStage } from "@/features/landing/games";
import { pointersFor, type Pointers } from "@/features/river-crossing/hint";
import { LEVELS, seatsTaken } from "@/features/river-crossing/logic";
import {
  isBoatCalled,
  riverCrossingMachine,
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import {
  deleteProgress,
  useProgress,
} from "@/features/river-crossing/progress";
import {
  forgetGame,
  savedGameOf,
  saveGame,
} from "@/features/river-crossing/savedGame";
import { useRiverCrossingSounds } from "@/features/river-crossing/useRiverCrossingSounds";
import { useSwapHelp } from "@/features/river-crossing/useSwapHelp";
import { useMachine } from "@xstate/react";
import { CloudSun } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { CharacterCatalog } from "../components/CharacterCatalog";
import { Controls } from "../components/Controls";
import { RiverCrossingHelp } from "../components/RiverCrossingHelp";
import { RiverCrossingLevelPicker } from "../components/RiverCrossingLevelPicker";
import { RiverCrossingResult } from "../components/RiverCrossingResult";
import { Scene } from "../components/Scene";

const GAME = "riverCrossing";

/* The machine reads it once, when the page opens. */
function initialInput() {
  const { bestWins } = useProgress.getState();
  const level = savedOpenLevel(GAME, LEVELS, bestWins);

  return { level, game: savedGameOf(level) };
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
    isSail: !hasFreeSeats || isBoatCalled(context),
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
  const [snapshot, send, actor] = useMachine(riverCrossingMachine, {
    input: initialInput(),
  });
  useRiverCrossingSounds(actor);
  usePauseWhenHidden(actor);
  const { context } = snapshot;
  const { level, playedMs } = context;
  const swapHelp = useSwapHelp(level);
  const { trips, broughtBack } = winOf(context);
  const isSailing = snapshot.matches("sailing");
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

  // Safe to run twice: only the best win is kept.
  useEffect(() => {
    if (!isWon) return;

    recordWin(level, { trips, broughtBack, timeMs: playedMs ?? undefined });
  }, [isWon, level, trips, broughtBack, playedMs, recordWin]);

  // Not while sailing: a reload then goes back to just before the trip (0009).
  useEffect(() => {
    if (isPlaying) saveGame(context);
    else if (!isSailing) forgetGame();
  }, [isPlaying, isSailing, context]);

  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "START", level: next });
  }

  return (
    <GameLayout
      // Room for everyone in one row; the scene limits its own width.
      isWide
      hasAnimalSounds
      hasAnimationsSwitch
      hasLevelLocks
      onDeleteProgress={deleteProgress}
      title={t("games.riverCrossing.name")}
      stage={getGameStage(GAME)}
      help={
        <HelpButton title={t("games.riverCrossing.name")} {...swapHelp}>
          <RiverCrossingHelp level={level} />
        </HelpButton>
      }
      catalog={hasWon && <CharacterCatalog />}
      titleAction={
        hasWon && (
          <TitleButton
            label={t("riverCrossing.changeWeather")}
            onClick={() => send({ type: "SHUFFLE_SCENERY" })}
            className="motion-safe:animate-pop"
          >
            <CloudSun aria-hidden />
          </TitleButton>
        )
      }
      levelPicker={
        <RiverCrossingLevelPicker level={level} onChange={changeLevel} />
      }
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
          <RiverCrossingResult
            context={context}
            onRestart={() => send({ type: "START" })}
            onNextLevel={() => changeLevel(level + 1)}
          />
        )
      }
    />
  );
}
