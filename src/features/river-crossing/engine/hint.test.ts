import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { createActor, SimulatedClock } from "xstate";
import { bestLoad, needlessTrips, pointersFor } from "./hint";
import { LEVELS } from "./levels";
import { findLoss, whyStuck } from "./logic";
import {
  canToggle,
  itemsOn,
  riverCrossingMachine,
  SAIL_MS,
  winOf,
} from "./machine";

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

function startLevel(level: number) {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, { input: { level }, clock });
  actor.start();
  const context = () => actor.getSnapshot().context;

  return {
    context,
    state: () => actor.getSnapshot().value,
    tap: (item: number) => actor.send({ type: "TOGGLE", item }),
    sail() {
      actor.send({ type: "SAIL" });
      clock.increment(SAIL_MS);
    },
    /* Taps whatever the hint points at, then sails; throws if it can't. */
    followHint() {
      if (actor.getSnapshot().value !== "playing") {
        throw new Error("The game is over");
      }

      const { trips } = context();
      let pointers = pointersFor(context());
      while (!pointers.isSail) {
        const [item] = pointers.items;
        if (!canToggle(context(), item)) throw new Error("A tap does nothing");

        this.tap(item);
        pointers = pointersFor(context());
      }
      this.sail();
      if (context().trips === trips) throw new Error("The boat can't sail");
    },
  };
}

function levelOf(id: string) {
  return LEVELS.findIndex((level) => level.id === id);
}

test.each(levels)("following every hint on $id earns 3 stars", ({ level }) => {
  const { minTrips, minBroughtBack, minCarried } = LEVELS[level];
  const game = startLevel(level);

  for (let trip = 0; trip < minTrips; trip++) game.followHint();

  expect(game.state()).toBe("won");
  expect(winOf(game.context())).toEqual({
    trips: minTrips,
    broughtBack: minBroughtBack,
    carried: minCarried,
  });
  expect(needlessTrips(level, game.context().loads ?? [])).not.toContain(true);
});

test.each(levels)("hints lead out of any muddle on $id", ({ level }) => {
  const randomInt = seededRandomInt(level);
  const game = startLevel(level);
  const wanderTrips = 12;

  // Random taps, sailing whenever it is safe.
  for (let tap = 0; tap < 400 && game.state() === "playing"; tap++) {
    const { aboard, boatSide, trips } = game.context();
    if (trips === wanderTrips) break;

    const ashore = itemsOn(boatSide, game.context());
    const isSafe =
      !whyStuck(LEVELS[level], aboard) && !findLoss(LEVELS[level], ashore);
    if (isSafe && randomInt(3) === 0) game.sail();
    else game.tap(randomInt(LEVELS[level].items.length));
  }
  const { trips } = game.context();

  // At worst, everything done so far is undone first.
  for (let trip = 0; trip < trips + LEVELS[level].minTrips; trip++) {
    if (game.state() !== "playing") break;
    game.followHint();
  }
  expect(game.state()).toBe("won");
});

test("taking the other of two wolves is as good, so nobody has to swap", () => {
  const level = levelOf("two-wolves-dog");
  const wolves = [0, 1];

  for (const wolf of wolves) {
    const position = { level, crossed: [2, 3, 4], boatSide: "start" as const };

    expect(bestLoad({ ...position, aboard: [wolf] })).toEqual([wolf]);
  }
});

test("the cat comes back for the other budgies, also with one across already", () => {
  const level = levelOf("home-cat-and-budgies");
  const [cat, budgie] = LEVELS[level].items.keys();

  // The budgies that fly then aren't all there will be on the far shore.
  expect(
    bestLoad({ level, aboard: [], crossed: [cat, budgie], boatSide: "goal" }),
  ).toEqual([cat]);
});

test("a budgie that could have flown makes its own trip needless, not a later one", () => {
  const level = levelOf("home-cat-and-budgies");
  const [cat, budgie, other] = LEVELS[level].items.keys();

  expect(needlessTrips(level, [[budgie], [cat], [other], [], [cat]])).toEqual([
    true,
    false,
    true,
    false,
    false,
  ]);
});

test("a trip that makes someone come back is needless, and so is taking back two", () => {
  const [dog, cat, mouse, cheese] = [0, 1, 2, 3];

  // The dog, the cat and the mouse can't be left, so one of them has to return.
  expect(
    needlessTrips(levelOf("chain-three-seats"), [
      [dog, cat, mouse],
      [cat, mouse],
      [cat, mouse, cheese],
    ]),
  ).toEqual([true, true, false]);
});

test("sailing back and forth wastes trips, not passengers", () => {
  const [goat, cabbage, wolf] = [1, 2, 0];

  expect(
    needlessTrips(levelOf("classic"), [
      [goat],
      [goat],
      [goat],
      [],
      [cabbage],
      [goat],
      [wolf],
      [],
      [goat],
    ]),
  ).not.toContain(true);
});

test("with the skunk aboard, a hint empties one side of the boat first", () => {
  const [wolf, , skunk] = [0, 1, 2];
  const game = startLevel(levelOf("first-skunk"));

  game.tap(skunk);
  game.tap(wolf);
  const { items, isSail } = pointersFor(game.context());

  expect(isSail).toBe(false);
  expect([wolf, skunk]).toEqual(expect.arrayContaining([...items]));
});

test("whoever is wrongly in the boat gets out before others get in", () => {
  const [wolf, goat] = [0, 1];
  const game = startLevel(levelOf("classic"));

  game.tap(wolf);
  expect(pointersFor(game.context())).toEqual({ items: [wolf], isSail: false });
  game.tap(wolf);
  expect(pointersFor(game.context())).toEqual({
    items: [goat],
    isSail: false,
  });
  game.tap(goat);
  expect(pointersFor(game.context())).toEqual({ items: [], isSail: true });
});
