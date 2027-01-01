import { cryptoRandomInt } from "@/features/game-shell/random";
import { Scene } from "@/features/river-crossing/components/Scene";
import { levelNumberOf } from "@/features/game-shell/levels";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { riverCrossingMachine } from "@/features/river-crossing/engine/machine";
import {
  drawCoats,
  drawSceneryOf,
  LOOK_NAMES,
  type Look,
} from "@/features/river-crossing/scenery";
import { useMachine } from "@xstate/react";
import { useState } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

/* One playable scene that keeps its look. */
function LookCard({ look, level }: { look: Look; level: number }) {
  const [snapshot, send] = useMachine(riverCrossingMachine, {
    input: { level },
  });
  const [looks] = useState(() => ({
    scenery: drawSceneryOf(look, cryptoRandomInt),
    coats: drawCoats(level, cryptoRandomInt),
  }));
  const { context } = snapshot;

  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-baseline justify-between text-lg font-bold text-heading">
        {look}
        <button
          type="button"
          className="text-sm font-semibold underline"
          onClick={() => send({ type: "START" })}
        >
          Restart
        </button>
      </h3>
      <Scene
        key={context.round}
        context={context}
        looks={looks}
        isPlaying={snapshot.matches("playing")}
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
 * /_debug/river-crossing/river-scenes: every look side by side, since the game
 * draws them at random. Developer-only, so plain English.
 */
export function RiverScenesPage() {
  const [level, setLevel] = useState(3);
  const [draw, setDraw] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River scenes" />
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          Level
          <select
            value={level}
            onChange={(event) => setLevel(Number(event.target.value))}
            className="rounded-md border border-input bg-card p-1"
          >
            {LEVELS.map(({ id }, index) => (
              <option key={id} value={index}>
                {levelNumberOf(LEVELS, index)} {id}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="font-semibold underline"
          onClick={() => setDraw(draw + 1)}
        >
          Draw again
        </button>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {LOOK_NAMES.map((look) => (
          <LookCard
            key={`${look}-${level}-${draw}`}
            look={look}
            level={level}
          />
        ))}
      </div>
    </div>
  );
}
