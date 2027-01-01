import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { TitleButton } from "@/features/game-shell/components/TitleButton";
import {
  linkedLevel,
  savedOpenLevel,
  useLevels,
  withoutLevel,
} from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { usePauseWhenHidden } from "@/features/game-shell/usePauseWhenHidden";
import { getGameStage } from "@/features/landing/games";
import {
  pointersFor,
  type Pointers,
} from "@/features/river-crossing/engine/hint";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { seatsTaken } from "@/features/river-crossing/engine/logic";
import {
  isBoatCalled,
  riverCrossingMachine,
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/engine/machine";
import {
  deleteProgress,
  useProgress,
} from "@/features/river-crossing/progress";
import {
  forgetGame,
  savedGameOf,
  saveGame,
} from "@/features/river-crossing/savedGame";
import { useLooks } from "@/features/river-crossing/useLooks";
import { useRiverCrossingSounds } from "@/features/river-crossing/useRiverCrossingSounds";
import { useMachine } from "@xstate/react";
import { CloudSun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { BudgieMarkingContext } from "../components/budgieMarking";
import { CharacterCatalog } from "../components/CharacterCatalog";
import { Controls } from "../components/Controls";
import { RiverCrossingHelp } from "../components/RiverCrossingHelp";
import { RiverCrossingLevelPicker } from "../components/RiverCrossingLevelPicker";
import { RiverCrossingResult } from "../components/RiverCrossingResult";
import { Scene } from "../components/Scene";

const GAME = "riverCrossing";

/* The game to open the page with. A link to a level opens it even if locked. */
function findOpenGame(params: URLSearchParams) {
  const { bestWins } = useProgress.getState();
  const level =
    linkedLevel(LEVELS, params) ?? savedOpenLevel(GAME, LEVELS, bestWins);

  return { level, ...savedGameOf(level) };
}

/* What pulses to say "tap me", while the player is to move. */
function pointersOf(
  context: RiverCrossingContext,
  isTeaching: boolean,
): Pointers {
  const { level, aboard, isHintShown } = context;
  if (isHintShown || isTeaching) return pointersFor(context);

  const hasFreeSeats = seatsTaken(LEVELS[level], aboard) < LEVELS[level].seats;

  return {
    items: [],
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
  const bestWins = useProgress((state) => state.bestWins);
  const hintMode = useSettings((state) => state.hintMode);
  const [searchParams, setSearchParams] = useSearchParams();
  const [opened] = useState(() => findOpenGame(searchParams));
  const [snapshot, send, actor] = useMachine(riverCrossingMachine, {
    input: { level: opened.level, game: opened.game },
  });
  const { looks, changeWeather } = useLooks(
    snapshot.context.level,
    opened.looks,
  );
  useRiverCrossingSounds(actor, looks.scenery.look);
  usePauseWhenHidden(actor);
  const { context } = snapshot;
  const isHintOffered =
    hintMode === "always" ||
    (hintMode === "whenStuck" && context.isHintOffered);
  // Only for drawing: the saved game keeps whether the hint is earned (0008).
  const shownContext = {
    ...context,
    isHintOffered,
    isHintShown: isHintOffered && context.isHintShown,
  };
  const { level, playedMs } = context;
  const { trips, broughtBack, carried } = winOf(context);
  const hasWonBefore = LEVELS[level].id in bestWins;
  // The first level teaches the controls: tap the sheep, then the sail button (0001).
  const isTeaching = level === 0 && !hasWonBefore;
  const isSailing = snapshot.matches("sailing");
  const isPlaying = snapshot.matches("playing");
  const isWon = snapshot.matches("won");

  // Safe to run twice: only the best win is kept.
  useEffect(() => {
    if (!isWon) return;

    recordWin(level, {
      trips,
      broughtBack,
      carried,
      timeMs: playedMs ?? undefined,
    });
  }, [isWon, level, trips, broughtBack, carried, playedMs, recordWin]);

  // Not while sailing: a reload then goes back to just before the trip (0009).
  useEffect(() => {
    if (isPlaying) saveGame(context, looks);
    else if (!isSailing) forgetGame();
  }, [isPlaying, isSailing, context, looks]);

  // Out of the address once open, or a reload later on would come back to it (0009).
  useEffect(() => {
    const rest = withoutLevel(searchParams);
    if (!rest) return;

    setLevel(GAME, opened.level);
    // Replaced, so that going back leaves the game.
    setSearchParams(rest, { replace: true });
  }, [searchParams, setSearchParams, setLevel, opened.level]);

  function changeLevel(next: number) {
    setLevel(GAME, next);
    send({ type: "START", level: next });
  }

  const budgie = LEVELS[level].items.indexOf("budgie");
  const budgieMarking = budgie < 0 ? 0 : looks.coats.items[budgie].marking;

  return (
    <BudgieMarkingContext value={budgieMarking}>
      <GameLayout
        // Room for everyone in one row; the scene limits its own width.
        isWide
        hasSoundGroups
        hasAnimationsSwitch
        hasHints
        hasLevelLocks
        onDeleteProgress={deleteProgress}
        title={t("games.riverCrossing.name")}
        stage={getGameStage(GAME)}
        help={
          <HelpButton title={t("games.riverCrossing.name")}>
            <RiverCrossingHelp level={level} />
          </HelpButton>
        }
        catalog={
          hasWon && (
            // Everyone there is, so the usual looks.
            <BudgieMarkingContext value={0}>
              <CharacterCatalog />
            </BudgieMarkingContext>
          )
        }
        titleAction={
          hasWon && (
            <TitleButton
              label={t("riverCrossing.changeWeather")}
              onClick={changeWeather}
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
            context={shownContext}
            looks={looks}
            isPlaying={isPlaying}
            isWon={isWon}
            isSailing={isSailing}
            pointers={isPlaying ? pointersOf(shownContext, isTeaching) : null}
            isTeaching={isTeaching}
            hasWonBefore={hasWonBefore}
            onToggle={(item) => send({ type: "TOGGLE", item })}
            onSail={() => send({ type: "SAIL" })}
          />
        }
        // The sail button is in the scene, so nothing may cover it.
        isDockSticky={!isPlaying && !isSailing}
        dock={
          isPlaying || isSailing ? (
            <Controls
              context={shownContext}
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
    </BudgieMarkingContext>
  );
}
