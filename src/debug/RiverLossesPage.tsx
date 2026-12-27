import { cryptoRandomInt } from "@/features/game-shell/random";
import { isMotionReduced } from "@/features/game-shell/settings";
import { Scene } from "@/features/river-crossing/components/Scene";
import { LEVELS } from "@/features/river-crossing/logic";
import {
  riverCrossingMachine,
  type GameInProgress,
  type Side,
} from "@/features/river-crossing/machine";
import { drawCoats, drawSceneryOf } from "@/features/river-crossing/scenery";
import { useMachine } from "@xstate/react";
import { useEffect, useState } from "react";
import { findLossSetups, isEatenUp, type LossSetup } from "./riverLosses";

const SETUPS = findLossSetups();

/* The scene has to be on the screen before the boat leaves, or nothing moves. */
const DEPART_DELAY_MS = 300;

const buttonClass =
  "cursor-pointer rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground";

/* A game one trip before the loss. */
function gameBefore(
  { level, shore, loss }: LossSetup,
  side: Side,
  isSwapped: boolean,
): GameInProgress {
  const others = [...LEVELS[level].items.keys()].filter(
    (item) => !shore.includes(item),
  );
  const first = loss.type === "pair" ? loss.eater : loss.owl;
  const ashore = [first, ...shore.filter((item) => item !== first)];
  if (isSwapped) ashore.reverse();

  return {
    // The others last: a kind stands together, where its first one is.
    lineUp: [...ashore, ...others],
    scenery: drawSceneryOf("sunny", cryptoRandomInt),
    coats: drawCoats(level, cryptoRandomInt),
    aboard: [],
    crossed: side === "goal" ? shore : others,
    boatSide: side,
    trips: 0,
    returns: [],
    losses: 0,
    isHintOffered: false,
  };
}

/* The real game: the boat leaves by itself, or by its own button. */
function LossScene({
  level,
  game,
  isDeparting,
}: {
  level: number;
  game: GameInProgress;
  isDeparting: boolean;
}) {
  const [snapshot, send] = useMachine(riverCrossingMachine, {
    input: { level, game },
  });

  useEffect(() => {
    if (!isDeparting) return;

    const timer = setTimeout(() => send({ type: "SAIL" }), DEPART_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isDeparting, send]);

  return (
    <Scene
      context={snapshot.context}
      isPlaying={snapshot.matches("playing")}
      isWon={snapshot.matches("won")}
      isSailing={snapshot.matches("sailing")}
      pointers={null}
      onToggle={(item) => send({ type: "TOGGLE", item })}
      onSail={() => send({ type: "SAIL" })}
    />
  );
}

function titleOf({ loss }: LossSetup) {
  if (loss.type === "crowd") return "owl flies off";

  const { eater, prey } = loss.pair;

  return isEatenUp(loss)
    ? `${eater} eats ${prey}`
    : `${eater} chases ${prey} away`;
}

type LossCardProps = {
  setup: LossSetup;
  side: Side;
  isSwapped: boolean;
  isPlayedAtOnce: boolean;
};

function LossCard({ setup, side, isSwapped, isPlayedAtOnce }: LossCardProps) {
  // Kept on a replay, so that only the animation is new.
  const [game] = useState(() => gameBefore(setup, side, isSwapped));
  const [plays, setPlays] = useState(isPlayedAtOnce ? 1 : 0);
  const title = titleOf(setup);

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-heading">{title}</h3>
        <button
          type="button"
          aria-label={`Play: ${title}`}
          className={buttonClass}
          onClick={() => setPlays(plays + 1)}
        >
          Play
        </button>
      </div>
      <LossScene
        key={plays}
        level={setup.level}
        game={game}
        isDeparting={plays > 0}
      />
    </section>
  );
}

/*
 * /_debug/river-crossing/losses: every way to lose, to play again and again.
 * Developer-only, so plain English.
 */
export function RiverLossesPage() {
  const [side, setSide] = useState<Side>("start");
  const [isSwapped, setSwapped] = useState(false);
  const [playsOfAll, setPlaysOfAll] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <meta name="robots" content="noindex" />
      <h2 className="text-2xl font-bold tracking-tight text-heading">
        River Crossing losses
      </h2>
      {isMotionReduced() && (
        <p className="text-sm text-subtle">
          Animations are off, on this device or in the game's settings, so a
          loss shows at once.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className={buttonClass}
          onClick={() => setPlaysOfAll(playsOfAll + 1)}
        >
          Play all
        </button>
        <label className="flex items-center gap-2">
          Shore
          <select
            value={side}
            onChange={(event) => {
              setSide(event.target.value as Side);
              setPlaysOfAll(0);
            }}
            className="rounded-md border border-input bg-card p-1"
          >
            <option value="start">Start (bottom)</option>
            <option value="goal">Goal (top)</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isSwapped}
            onChange={(event) => {
              setSwapped(event.target.checked);
              setPlaysOfAll(0);
            }}
          />
          Run to the left
        </label>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {SETUPS.map((setup) => (
          <LossCard
            key={`${setup.key}-${side}-${isSwapped}-${playsOfAll}`}
            setup={setup}
            side={side}
            isSwapped={isSwapped}
            isPlayedAtOnce={playsOfAll > 0}
          />
        ))}
      </div>
    </div>
  );
}
