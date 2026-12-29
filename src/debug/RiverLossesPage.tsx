import { cryptoRandomInt } from "@/features/game-shell/random";
import { isMotionReduced } from "@/features/game-shell/settings";
import { loadAnimalSounds } from "@/features/game-shell/sound";
import { LOOKS_TOWARDS } from "@/features/river-crossing/components/ItemPicture";
import { Scene } from "@/features/river-crossing/components/Scene";
import { culpritOf, LEVELS } from "@/features/river-crossing/engine/logic";
import {
  riverCrossingMachine,
  type GameInProgress,
  type Side,
} from "@/features/river-crossing/engine/machine";
import {
  drawCoats,
  drawSceneryOf,
  type Looks,
} from "@/features/river-crossing/scenery";
import { useRiverCrossingSounds } from "@/features/river-crossing/useRiverCrossingSounds";
import { useMachine } from "@xstate/react";
import { useEffect, useState } from "react";
import type { ActorRefFrom } from "xstate";
import { DebugPageHeader } from "./DebugPageHeader";
import { findLossSetups, isEatenUp, type LossSetup } from "./riverLosses";

type Direction = "right" | "left";

type Card = { setup: LossSetup; direction?: Direction };

/* Whether someone turns before running one way, but not the other. */
function isTurning({ loss }: LossSetup): boolean {
  if (loss.type !== "pair") return false;

  const { eater, prey } = loss.pair;
  const runners = isEatenUp(loss) ? [eater] : [eater, prey];

  return runners.some((kind) => LOOKS_TOWARDS[kind] !== undefined);
}

/* First those with a card per direction, side by side; the rest run right. */
const CARDS = findLossSetups()
  .flatMap((setup): Card[] =>
    isTurning(setup)
      ? [
          { setup, direction: "right" },
          { setup, direction: "left" },
        ]
      : [{ setup }],
  )
  .toSorted((a, b) => Number(!a.direction) - Number(!b.direction));

/* The scene has to be on the screen before the boat leaves, or nothing moves. */
const DEPART_DELAY_MS = 300;

const buttonClass =
  "cursor-pointer rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground";

/* A game one trip before the loss. */
function gameBefore(
  { level, shore, loss }: LossSetup,
  side: Side,
  direction: Direction = "right",
): GameInProgress {
  const others = [...LEVELS[level].items.keys()].filter(
    (item) => !shore.includes(item),
  );
  const first = culpritOf(loss);
  const ashore = [first, ...shore.filter((item) => item !== first)];
  // The lion in the middle, so that the others run both ways.
  if (loss.type === "scare") ashore.unshift(...ashore.splice(1, 1));
  if (direction === "left") ashore.reverse();

  return {
    // The others last: a kind stands together, where its first one is.
    lineUp: [...ashore, ...others],
    aboard: [],
    crossed: side === "goal" ? shore : others,
    boatSide: side,
    trips: 0,
    returns: [],
    losses: 0,
    isHintOffered: false,
    playedMs: 0,
  };
}

function drawLooks(level: number): Looks {
  return {
    scenery: drawSceneryOf("sunny", cryptoRandomInt),
    coats: drawCoats(level, cryptoRandomInt),
  };
}

/* A component, so that a scene can go without. */
function LossSounds({
  actor,
  looks,
}: {
  actor: ActorRefFrom<typeof riverCrossingMachine>;
  looks: Looks;
}) {
  useRiverCrossingSounds(actor, looks.scenery.look);

  return null;
}

/* The real game: the boat leaves by itself, or by its own button. */
function LossScene({
  level,
  game,
  looks,
  isDeparting,
  hasSound,
}: {
  level: number;
  game: GameInProgress;
  looks: Looks;
  isDeparting: boolean;
  hasSound: boolean;
}) {
  const [snapshot, send, actor] = useMachine(riverCrossingMachine, {
    input: { level, game },
  });

  useEffect(() => {
    if (!isDeparting) return;

    const timer = setTimeout(() => send({ type: "SAIL" }), DEPART_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isDeparting, send]);

  return (
    <>
      {hasSound && <LossSounds actor={actor} looks={looks} />}
      <Scene
        context={snapshot.context}
        looks={looks}
        isPlaying={snapshot.matches("playing")}
        isWon={snapshot.matches("won")}
        isSailing={snapshot.matches("sailing")}
        pointers={null}
        onToggle={(item) => send({ type: "TOGGLE", item })}
        onSail={() => send({ type: "SAIL" })}
      />
    </>
  );
}

function titleOf({ setup: { loss }, direction }: Card) {
  if (loss.type === "crowd") return "owl flies off";
  if (loss.type === "scare") return "lion scares everyone";

  const { eater, prey } = loss.pair;
  if (!isEatenUp(loss)) return `${eater} chases ${prey} ${direction ?? "away"}`;

  return `${eater} eats ${prey}${direction ? ` on the ${direction}` : ""}`;
}

type LossCardProps = {
  card: Card;
  side: Side;
  isPlayedAtOnce: boolean;
};

function LossCard({ card, side, isPlayedAtOnce }: LossCardProps) {
  const { setup, direction } = card;
  // Kept on a replay, so that only the animation is new.
  const [game] = useState(() => gameBefore(setup, side, direction));
  const [looks] = useState(() => drawLooks(setup.level));
  const [plays, setPlays] = useState(isPlayedAtOnce ? 1 : 0);
  const title = titleOf(card);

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
        looks={looks}
        isDeparting={plays > 0}
        // Not with "Play all": every loss at once would be a din.
        hasSound={plays > (isPlayedAtOnce ? 1 : 0)}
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
  const [playsOfAll, setPlaysOfAll] = useState(0);
  // Ready before the first card is played.
  useEffect(loadAnimalSounds, []);

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing losses" />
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
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {CARDS.map((card) => (
          <LossCard
            key={`${titleOf(card)}-${side}-${playsOfAll}`}
            card={card}
            side={side}
            isPlayedAtOnce={playsOfAll > 0}
          />
        ))}
      </div>
    </div>
  );
}
