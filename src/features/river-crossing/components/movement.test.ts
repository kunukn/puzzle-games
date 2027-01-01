import {
  findLossSetups,
  gameBefore,
  type Direction,
} from "@/debug/riverLosses";
import { CAST, type ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  riverCrossingMachine,
  SAIL_MS,
  type Side,
} from "@/features/river-crossing/engine/machine";
import {
  sceneModelOf,
  type LossStage,
} from "@/features/river-crossing/engine/sceneModel";
import { createActor } from "xstate";
import { geometryOf } from "./geometry";
import { movesOf, type Layout } from "./movement";
import { oneRowColumns, placeLineUp, SHORE_COLUMNS } from "./shoreLayout";

/* By eye, from the drawings: who is drawn from the side. The rest face the front. */
const DRAWN_TOWARDS: Partial<Record<ItemKind, Direction>> = {
  goose: "left",
  rooster: "left",
  elephant: "right",
  sparrow: "right",
  budgie: "right",
};

/* A tall window, and a wide one with scenery on both sides. */
const WINDOWS = [
  { columnsOf: () => SHORE_COLUMNS, sideColumns: 0 },
  { columnsOf: oneRowColumns, sideColumns: 2.5 },
];

const SIDES: Side[] = ["start", "goal"];
const DIRECTIONS: Direction[] = ["right", "left"];

/* Every way to lose, on both shores, both ways and in both windows. */
const LOSSES = findLossSetups().flatMap((setup) =>
  SIDES.flatMap((side) =>
    DIRECTIONS.flatMap((direction) =>
      WINDOWS.map(({ columnsOf, sideColumns }) => {
        const { level, key } = setup;
        const actor = createActor(riverCrossingMachine, {
          input: { level, game: gameBefore(setup, side, direction) },
        });
        actor.start();
        actor.send({ type: "SAIL" });
        const { context } = actor.getSnapshot();
        const columns = columnsOf(level);
        const home = placeLineUp(level, context.lineUp, columns);
        const layout: Layout = {
          home,
          geometry: geometryOf(home, columns),
          sideColumns,
        };
        const showAt = (lossStage: LossStage) => {
          const model = sceneModelOf(context, {
            isPlaying: false,
            isSailing: false,
            lossStage,
            hasWonBefore: false,
          });

          return { model, moves: movesOf(model, layout, true) };
        };
        const before = showAt("waiting").moves;
        const { model, moves } = showAt("strike");

        return {
          name: `${key}, ${side}, ${direction}, ${columns} columns`,
          layout,
          items: model.items.map(({ kind, lossRole }, item) => ({
            kind,
            lossRole,
            move: moves[item],
            distance: moves[item].x - before[item].x,
          })),
        };
      }),
    ),
  ),
);

test("nobody runs backwards on a loss (0002)", () => {
  const backwards: string[] = [];
  const seen = new Set<string>();

  for (const { name, items } of LOSSES) {
    for (const { kind, distance, move } of items) {
      const drawnTowards = DRAWN_TOWARDS[kind];
      const way = distance > 0 ? "right" : "left";
      const shouldTurn =
        drawnTowards !== undefined && distance !== 0 && way !== drawnTowards;
      if (move.isTurned !== shouldTurn) backwards.push(`${kind} in ${name}`);
      if (drawnTowards && distance !== 0) seen.add(`${kind} ${way}`);
    }
  }

  expect(backwards).toEqual([]);
  // Each of them went both ways, or this would have shown little.
  expect([...seen].toSorted()).toEqual(
    Object.keys(DRAWN_TOWARDS)
      .flatMap((kind) => [`${kind} left`, `${kind} right`])
      .toSorted(),
  );
});

test("whoever flees runs away from the chaser, and right out of the scene", () => {
  const wrong: string[] = [];
  let count = 0;

  for (const { name, items, layout } of LOSSES) {
    const { home, geometry, sideColumns } = layout;
    for (const [item, { kind, lossRole, move, distance }] of items.entries()) {
      if (lossRole?.type !== "flees") continue;

      count++;
      const isAway = distance > 0 === home[item].x > home[lossRole.from].x;
      const isOutside =
        move.x + CAST[kind].seats <= -sideColumns ||
        move.x >= geometry.columns + sideColumns;
      if (!isAway || !isOutside) wrong.push(`${kind} in ${name}`);
    }
  }

  expect(wrong).toEqual([]);
  expect(count).toBeGreaterThan(0);
});

// Otherwise they would vanish in the middle of the scene.
test("whoever leaves is seen until they are out of the scene", () => {
  const leavers = LOSSES.flatMap(({ items }) => items).filter(
    ({ lossRole }) =>
      lossRole?.type === "flees" || lossRole?.type === "fliesOff",
  );

  expect(leavers.length).toBeGreaterThan(0);
  for (const { move } of leavers) {
    expect(move.fadeDelayMs).toBeGreaterThanOrEqual(move.delayMs + move.moveMs);
  }
});

test("whoever hides is inside the kangaroo's own place", () => {
  const level = LEVELS.findIndex(({ id }) => id === "kangaroo-mouse-elephant");
  const { items } = LEVELS[level];
  const actor = createActor(riverCrossingMachine, { input: { level } });
  actor.start();
  actor.send({ type: "SAIL" });
  const { context } = actor.getSnapshot();
  const home = placeLineUp(level, context.lineUp, SHORE_COLUMNS);
  const geometry = geometryOf(home, SHORE_COLUMNS);
  const model = sceneModelOf(context, {
    isPlaying: false,
    isSailing: true,
    lossStage: null,
    hasWonBefore: false,
  });
  const moves = movesOf(model, { home, geometry, sideColumns: 0 }, true);
  const mouse = moves[items.indexOf("mouse")];
  const kangaroo = moves[items.indexOf("kangaroo")];

  // Both are as large as a cell, until the scene shrinks the mouse in its middle.
  expect(Math.abs(mouse.x - kangaroo.x)).toBeLessThan(0.3);
  expect(Math.abs(mouse.y - kangaroo.y)).toBeLessThan(0.3);
  expect(mouse.moveMs).toBe(kangaroo.moveMs);
});

// The boat itself takes `SAIL_MS`: with any other time they would drift apart.
test("only who is aboard moves in the boat's own time", () => {
  const level = LEVELS.findIndex(({ items }) => items.length > 1);
  const passenger = 0;
  const actor = createActor(riverCrossingMachine, { input: { level } });
  actor.start();
  actor.send({ type: "TOGGLE", item: passenger });
  const { context } = actor.getSnapshot();
  const home = placeLineUp(level, context.lineUp, SHORE_COLUMNS);
  const geometry = geometryOf(home, SHORE_COLUMNS);
  const model = sceneModelOf(context, {
    isPlaying: false,
    isSailing: true,
    lossStage: null,
    hasWonBefore: false,
  });
  const inBoatTime = movesOf(model, { home, geometry, sideColumns: 0 }, true)
    .map(({ moveMs }, item) => (moveMs === SAIL_MS ? item : null))
    .filter((item) => item !== null);

  expect(inBoatTime).toEqual([passenger]);
});
