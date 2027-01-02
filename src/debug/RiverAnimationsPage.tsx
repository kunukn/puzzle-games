import { cryptoRandomInt } from "@/features/game-shell/random";
import { isMotionReduced } from "@/features/game-shell/settings";
import { Scene } from "@/features/river-crossing/components/Scene";
import {
  CAST,
  hidesSmall,
  isSmall,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  findLoss,
  hideOf,
  isEveryoneHome,
} from "@/features/river-crossing/engine/logic";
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
import { useMachine } from "@xstate/react";
import { useEffect, useState } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

/* Where the one who hides stands from the kangaroo. */
const SPOTS = {
  left: "Left of the kangaroo",
  right: "Right of the kangaroo",
  far: "As far away as the level has room",
} as const;

type Spot = keyof typeof SPOTS;

type Setup = {
  level: number;
  hidden: number;
  hider: number;
  /* Who is left with the kangaroo, by index in the level. */
  shore: readonly number[];
};

/* Long enough to see who is in the pouch. */
const HIDDEN_MS = 800;

const SMALL_KINDS = (Object.keys(CAST) as ItemKind[]).filter(isSmall);

const buttonClass =
  "cursor-pointer rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground";

/*
 * A shore where this kind hides, on the level with the most places to jump over.
 * The boat can sail to and fro all day: neither shore ever loses or wins.
 */
function setupOf(kind: ItemKind, side: Side): Setup | null {
  const largestFirst = [...LEVELS.keys()]
    .filter((level) => LEVELS[level].items.some(hidesSmall))
    .toSorted((a, b) => LEVELS[b].items.length - LEVELS[a].items.length);

  for (const level of largestFirst) {
    const puzzle = LEVELS[level];
    const items = [...puzzle.items.keys()];

    for (let subset = 1; subset < 2 ** items.length; subset++) {
      const shore = items.filter((item) => subset & (1 << item));
      const others = items.filter((item) => !shore.includes(item));
      const hide = hideOf(puzzle, shore);
      if (!hide || puzzle.items[hide.hidden] !== kind) continue;

      const crossed = side === "goal" ? shore : others;
      const isSafe =
        !findLoss(puzzle, shore) &&
        !findLoss(puzzle, others) &&
        !isEveryoneHome(puzzle, crossed);
      if (isSafe) return { level, shore, ...hide };
    }
  }

  return null;
}

function lineUpOf({ level, hidden, hider }: Setup, spot: Spot): number[] {
  const others = [...LEVELS[level].items.keys()].filter(
    (item) => item !== hidden && item !== hider,
  );
  switch (spot) {
    case "left":
      return [hidden, hider, ...others];
    case "right":
      return [hider, hidden, ...others];
    case "far":
      return [hider, ...others, hidden];
  }
}

function gameOf(setup: Setup, side: Side, spot: Spot): GameInProgress {
  const { level, shore } = setup;
  const others = [...LEVELS[level].items.keys()].filter(
    (item) => !shore.includes(item),
  );

  return {
    lineUp: lineUpOf(setup, spot),
    aboard: [],
    crossed: side === "goal" ? shore : others,
    boatSide: side,
    trips: 0,
    broughtBack: 0,
    loads: [],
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

type PouchCardProps = {
  kind: ItemKind;
  setup: Setup;
  side: Side;
  spot: Spot;
  isLooping: boolean;
};

/* The real game: the boat leaves, so they hide, and comes back for them. */
function PouchCard({ kind, setup, side, spot, isLooping }: PouchCardProps) {
  const { level } = setup;
  const [snapshot, send] = useMachine(riverCrossingMachine, {
    input: { level, game: gameOf(setup, side, spot) },
  });
  const [looks] = useState(() => drawLooks(level));
  const isPlaying = snapshot.matches("playing");
  const isAway = snapshot.context.boatSide !== side;

  useEffect(() => {
    if (!isLooping || !isPlaying) return;

    const timer = setTimeout(() => send({ type: "SAIL" }), HIDDEN_MS);

    return () => clearTimeout(timer);
  }, [isLooping, isPlaying, send]);

  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-heading">{kind}</h3>
        <button
          type="button"
          aria-label={`${isAway ? "Come out" : "Hide"}: ${kind}`}
          className={buttonClass}
          onClick={() => send({ type: "SAIL" })}
        >
          {isAway ? "Come out" : "Hide"}
        </button>
      </div>
      <Scene
        context={snapshot.context}
        looks={looks}
        isPlaying={isPlaying}
        isWon={snapshot.matches("won")}
        isSailing={snapshot.matches("sailing")}
        pointers={null}
        onToggle={(item) => send({ type: "TOGGLE", item })}
        onSail={() => send({ type: "SAIL" })}
      />
    </section>
  );
}

/*
 * /_debug/river-crossing/animations: everyone small enough for the kangaroo's
 * pouch, to hide and come out again and again.
 * Developer-only, so plain English.
 */
export function RiverAnimationsPage() {
  const [side, setSide] = useState<Side>("start");
  const [spot, setSpot] = useState<Spot>("right");
  const [isLooping, setIsLooping] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing animations" />
      {isMotionReduced() && (
        <p className="text-sm text-subtle">
          Animations are off, on this device or in the game's settings, so they
          hide at once.
        </p>
      )}
      <h3 className="text-lg font-bold text-heading">The kangaroo's pouch</h3>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isLooping}
            onChange={() => setIsLooping(!isLooping)}
          />
          Loop
        </label>
        <label className="flex items-center gap-2">
          Shore
          <select
            value={side}
            onChange={(event) => setSide(event.target.value as Side)}
            className="rounded-md border border-input bg-card p-1"
          >
            <option value="start">Start (bottom)</option>
            <option value="goal">Goal (top)</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          From
          <select
            value={spot}
            onChange={(event) => setSpot(event.target.value as Spot)}
            className="rounded-md border border-input bg-card p-1"
          >
            {Object.entries(SPOTS).map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {SMALL_KINDS.map((kind) => {
          const setup = setupOf(kind, side);
          if (!setup) return <p key={kind}>{`No level to show ${kind} on.`}</p>;

          return (
            <PouchCard
              // A new game for a new place.
              key={`${kind}-${side}-${spot}`}
              kind={kind}
              setup={setup}
              side={side}
              spot={spot}
              isLooping={isLooping}
            />
          );
        })}
      </div>
    </div>
  );
}
