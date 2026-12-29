import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { createActor, SimulatedClock } from "xstate";
import { LEVELS } from "./logic";
import {
  HINT_AFTER_LOSSES,
  isBoatCalled,
  playedMsOf,
  riverCrossingMachine,
  SAIL_MS,
  winOf,
} from "./machine";

function levelOf(id: string) {
  return LEVELS.findIndex((level) => level.id === id);
}

function startLevel(id: string) {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, {
    input: { level: levelOf(id) },
    clock,
  });
  actor.start();

  return {
    actor,
    context: () => actor.getSnapshot().context,
    state: () => actor.getSnapshot().value,
    tap: (item: number) => actor.send({ type: "TOGGLE", item }),
    depart: () => actor.send({ type: "SAIL" }),
    arrive: () => clock.increment(SAIL_MS),
    /* Loads these items, crosses and lands. */
    cross(...items: number[]) {
      for (const item of items) actor.send({ type: "TOGGLE", item });
      actor.send({ type: "SAIL" });
      clock.increment(SAIL_MS);
    },
  };
}

const [WOLF, SHEEP, CORN] = [0, 1, 2];

test("the classic is won by bringing the sheep back once", () => {
  const game = startLevel("classic");

  game.cross(SHEEP);
  game.cross();
  game.cross(CORN);
  game.cross(SHEEP);
  game.cross(WOLF);
  game.cross();
  expect(game.state()).toBe("playing");
  game.cross(SHEEP);

  expect(game.state()).toBe("won");
  expect(winOf(game.context())).toEqual({ trips: 7, broughtBack: 1 });
});

test("everyone ferried back counts, until the level starts over", () => {
  const game = startLevel("chain-three-seats");
  const [dog, cat, mouse, cheese] = [0, 1, 2, 3];

  game.cross(dog, cat, mouse);
  game.cross(cat, mouse);
  game.cross(cat, mouse, cheese);

  expect(game.state()).toBe("won");
  expect(winOf(game.context())).toEqual({ trips: 3, broughtBack: 2 });

  game.actor.send({ type: "START" });
  expect(winOf(game.context())).toEqual({ trips: 0, broughtBack: 0 });
});

test("two sides that trade places win once everyone is home", () => {
  const game = startLevel("trade-classic");
  expect(game.context().crossed).toEqual([SHEEP]);

  game.cross(CORN);
  expect(game.context().landed).toEqual([CORN]);
  game.cross(SHEEP);
  // Home is the start shore here, so the sheep hops there.
  expect(game.context().landed).toEqual([SHEEP]);
  expect(game.state()).toBe("playing");
  game.cross(WOLF);

  expect(game.state()).toBe("won");
  expect(winOf(game.context())).toEqual({ trips: 3, broughtBack: 0 });
});

test("where sides trade places, leaving home counts from either shore", () => {
  const game = startLevel("trade-classic");

  game.cross(CORN);
  game.cross(CORN);
  expect(winOf(game.context())).toEqual({ trips: 2, broughtBack: 1 });
  game.cross();
  game.cross(SHEEP);
  game.cross(SHEEP);
  expect(winOf(game.context())).toEqual({ trips: 5, broughtBack: 2 });
  expect(game.state()).toBe("playing");
});

test("sailing off while the wolf is with the sheep loses", () => {
  const game = startLevel("classic");

  game.cross(CORN);

  expect(game.state()).toBe("lost");
  expect(game.context().loss).toMatchObject({ eater: WOLF, prey: SHEEP });
});

test("the far shore is checked too, when the boat leaves it", () => {
  const game = startLevel("classic");

  game.cross(SHEEP);
  game.cross();
  game.cross(CORN);
  expect(game.state()).toBe("playing");
  game.cross();

  expect(game.state()).toBe("lost");
  expect(game.context().loss).toMatchObject({ eater: SHEEP, prey: CORN });
});

test("the wolf strikes once the dog that guards the sheep sails off", () => {
  const game = startLevel("skunk-and-dog");
  const [wolf, sheep, dog, skunk] = [0, 1, 2, 3];

  game.cross(skunk);
  game.cross();
  expect(game.state()).toBe("playing");
  game.cross(dog);

  expect(game.state()).toBe("lost");
  expect(game.context().loss).toMatchObject({ eater: wolf, prey: sheep });
});

test("the boat waits until the chick has company, from either shore", () => {
  const game = startLevel("chicks-and-cows");
  const [, , , , chick, otherChick] =
    LEVELS[levelOf("chicks-and-cows")].items.keys();

  game.cross(chick);
  expect(game.state()).toBe("playing");
  expect(game.context()).toMatchObject({ trips: 0, aboard: [chick] });

  // Another chick will do.
  game.cross(SHEEP, otherChick);
  expect(game.context()).toMatchObject({ trips: 1, aboard: [] });

  game.cross(chick);
  expect(game.context()).toMatchObject({ trips: 1, aboard: [chick] });
});

test("the boat waits until the skunk is its only animal", () => {
  const game = startLevel("first-skunk");
  const [wolf, , skunk] = [0, 1, 2];

  game.cross(skunk, wolf);
  expect(game.state()).toBe("playing");
  expect(game.context()).toMatchObject({ trips: 0, aboard: [skunk, wolf] });

  // Without the skunk, the other two may share the boat.
  game.tap(skunk);
  game.cross(SHEEP);
  expect(game.context()).toMatchObject({ trips: 1, aboard: [] });
});

test("the skunk and the cheese cross together", () => {
  const game = startLevel("skunk-cheese-cow");
  const [, cheese, , skunk] = [0, 1, 2, 3];

  game.cross(skunk, cheese);
  expect(game.context()).toMatchObject({ trips: 1, crossed: [skunk, cheese] });
});

test("a full boat takes no more, until someone gets out", () => {
  const game = startLevel("classic");

  game.tap(WOLF);
  game.tap(SHEEP);
  expect(game.context().aboard).toEqual([WOLF]);

  game.tap(WOLF);
  game.tap(SHEEP);
  expect(game.context().aboard).toEqual([SHEEP]);
});

test("sailing off from an owl with two others loses", () => {
  const game = startLevel("two-cats-owl");
  const [cat, , owl] = [0, 1, 2];

  game.tap(cat);
  game.actor.send({ type: "SAIL" });
  // One cat is left with it: fine.
  expect(game.context().loss).toBeNull();

  game.actor.send({ type: "START" });
  game.actor.send({ type: "SAIL" });
  expect(game.actor.getSnapshot().value).toBe("lost");
  expect(game.context().loss).toEqual({ type: "crowd", owl });
});

test("a cow fills two seats", () => {
  const game = startLevel("first-cow");
  const [sheep, cow] = [0, 1];

  game.tap(sheep);
  game.tap(cow);
  expect(game.context().aboard).toEqual([sheep]);

  game.tap(sheep);
  game.tap(cow);
  game.tap(sheep);
  expect(game.context().aboard).toEqual([cow]);
});

test("only items on the boat's side can get in", () => {
  const game = startLevel("classic");

  game.cross(SHEEP);
  game.tap(WOLF);

  expect(game.context().aboard).toEqual([]);
});

test("a tap on the far shore calls the boat, until the next move", () => {
  const game = startLevel("mouse-cheese-cow");
  const [mouse, cheese, cow] = [0, 1, 2];
  const isCalled = () => isBoatCalled(game.context());

  game.cross(cheese, cow);
  game.tap(mouse);
  expect(isCalled()).toBe(true);

  game.tap(cow);
  expect(isCalled()).toBe(false);

  game.tap(mouse);
  game.depart();
  expect(isCalled()).toBe(false);
});

test("a tap beside a full boat doesn't call it: it is already there", () => {
  const game = startLevel("classic");

  game.tap(WOLF);
  game.tap(SHEEP);

  expect(isBoatCalled(game.context())).toBe(false);
});

test("whoever can't board is refused, until the next move", () => {
  const game = startLevel("classic");
  const refused = () => game.context().refusedItem;

  // The boat is full.
  game.tap(WOLF);
  expect(refused()).toBeNull();
  game.tap(SHEEP);
  expect(refused()).toBe(SHEEP);
  game.tap(WOLF);
  expect(refused()).toBeNull();

  // The boat is on the other shore.
  game.cross(SHEEP);
  game.tap(CORN);
  expect(refused()).toBe(CORN);
  game.depart();
  expect(refused()).toBeNull();
});

test("only a second tap in a row on the same item is answered with a no", () => {
  const game = startLevel("classic");
  let refusals = 0;
  game.actor.on("refused", () => refusals++);
  game.tap(WOLF);

  game.tap(SHEEP);
  game.tap(CORN);
  expect(refusals).toBe(0);
  game.tap(CORN);
  expect(refusals).toBe(1);

  // A move in between makes it a first tap again.
  game.tap(WOLF);
  game.tap(WOLF);
  game.tap(CORN);
  expect(refusals).toBe(1);
});

test("a boat that can't leave isn't called", () => {
  const game = startLevel("first-chick");
  const [wolf, sheep, chick] = [0, 1, 2];

  game.cross(sheep, chick);
  game.tap(chick);
  game.tap(wolf);
  expect(isBoatCalled(game.context())).toBe(false);

  // With company the chick can sail, so now the boat can come.
  game.tap(sheep);
  game.tap(wolf);
  expect(isBoatCalled(game.context())).toBe(true);
});

test("taps while sailing do nothing", () => {
  const game = startLevel("classic");

  game.tap(SHEEP);
  game.depart();
  game.tap(SHEEP);
  game.depart();
  expect(game.context()).toMatchObject({ aboard: [SHEEP], trips: 1 });

  game.arrive();
  expect(game.context()).toMatchObject({ aboard: [], crossed: [SHEEP] });
});

test("starting over mid-trip drops that trip", () => {
  const game = startLevel("classic");

  game.tap(SHEEP);
  game.depart();
  game.actor.send({ type: "START" });
  game.arrive();

  expect(game.state()).toBe("playing");
  expect(game.context()).toMatchObject({
    level: levelOf("classic"),
    aboard: [],
    crossed: [],
    boatSide: "start",
    trips: 0,
  });
});

test("the line-up holds through a game and is drawn again on a restart", () => {
  const actor = createActor(riverCrossingMachine, {
    input: { level: levelOf("farm-dog"), randomInt: seededRandomInt(1) },
  }).start();
  const lineUp = () => actor.getSnapshot().context.lineUp;
  const first = lineUp();

  actor.send({ type: "TOGGLE", item: SHEEP });
  expect(lineUp()).toEqual(first);

  actor.send({ type: "START" });
  expect(lineUp()).not.toEqual(first);
});

test("a restart keeps the scenery, and another level gets a new look", () => {
  const game = startLevel("classic");
  const first = game.context().scenery;

  game.cross();
  game.actor.send({ type: "START" });
  expect(game.context().scenery).toEqual(first);

  game.actor.send({ type: "START", level: levelOf("chain-cow") });
  expect(game.context().scenery.look).not.toBe(first.look);
});

test("nobody changes their looks until another level opens", () => {
  const game = startLevel("classic");
  const first = game.context().coats;

  game.actor.send({ type: "SHUFFLE_SCENERY" });
  game.actor.send({ type: "START" });
  expect(game.context().coats).toEqual(first);

  game.actor.send({ type: "START", level: levelOf("chain-cow") });
  game.actor.send({ type: "START", level: levelOf("classic") });
  expect(game.context().coats).not.toEqual(first);
});

test("shuffling the weather mid-trip changes only the look", () => {
  const game = startLevel("classic");
  const { look } = game.context().scenery;
  game.tap(SHEEP);
  game.depart();

  game.actor.send({ type: "SHUFFLE_SCENERY" });
  expect(game.context().scenery.look).not.toBe(look);
  expect(game.state()).toBe("sailing");

  game.arrive();
  expect(game.state()).toBe("playing");
  expect(game.context()).toMatchObject({ crossed: [SHEEP], trips: 1 });
});

test("the first level opens sunny, but can be shuffled", () => {
  const game = startLevel(LEVELS[0].id);
  expect(game.context().scenery.look).toBe("sunny");

  game.actor.send({ type: "SHUFFLE_SCENERY" });
  expect(game.context().scenery.look).not.toBe("sunny");
});

test("another level can start after a loss", () => {
  const game = startLevel("classic");
  game.cross();

  game.actor.send({ type: "START", level: levelOf("chain-cow") });

  expect(game.state()).toBe("playing");
  expect(game.context()).toMatchObject({
    level: levelOf("chain-cow"),
    loss: null,
  });
});

describe("the hint", () => {
  type Game = ReturnType<typeof startLevel>;
  const loseOnce = (game: Game) => {
    game.actor.send({ type: "START" });
    game.cross();
    expect(game.state()).toBe("lost");
  };
  const askForHint = (game: Game) => {
    game.actor.send({ type: "HINT" });

    return game.context().isHintShown;
  };

  test("is offered after enough losses, and only on that level", () => {
    const game = startLevel("classic");

    for (let loss = 1; loss < HINT_AFTER_LOSSES; loss++) loseOnce(game);
    game.actor.send({ type: "START" });
    expect(askForHint(game)).toBe(false);

    loseOnce(game);
    game.actor.send({ type: "START" });
    expect(askForHint(game)).toBe(true);

    game.actor.send({ type: "START", level: levelOf("guard-dog") });
    expect(askForHint(game)).toBe(false);
  });

  test("is offered to a player who sails on and on without losing", () => {
    const game = startLevel("classic");
    const { minTrips } = LEVELS[levelOf("classic")];

    // The sheep, there and back: safe, and it leads nowhere.
    for (let trip = 0; trip < minTrips; trip++) game.cross(SHEEP);
    expect(askForHint(game)).toBe(false);

    for (let trip = 0; trip < minTrips; trip++) game.cross(SHEEP);
    expect(askForHint(game)).toBe(true);
  });

  test("goes when the player starts over mid-game, and has to be earned again", () => {
    const game = startLevel("classic");
    for (let loss = 0; loss < HINT_AFTER_LOSSES; loss++) loseOnce(game);
    game.actor.send({ type: "START" });
    expect(game.context().isHintOffered).toBe(true);

    game.tap(SHEEP);
    game.actor.send({ type: "START" });
    expect(askForHint(game)).toBe(false);

    for (let loss = 1; loss < HINT_AFTER_LOSSES; loss++) loseOnce(game);
    game.actor.send({ type: "START" });
    expect(askForHint(game)).toBe(false);
    loseOnce(game);
    game.actor.send({ type: "START" });
    expect(askForHint(game)).toBe(true);
  });

  test("still comes for a player who starts over between losses", () => {
    const game = startLevel("classic");

    for (let loss = 0; loss < HINT_AFTER_LOSSES; loss++) {
      expect(askForHint(game)).toBe(false);
      game.actor.send({ type: "START" });
      game.tap(SHEEP);
      loseOnce(game);
    }
    game.actor.send({ type: "START" });

    expect(askForHint(game)).toBe(true);
  });

  test("covers one trip, however many taps that takes", () => {
    const game = startLevel("classic");
    for (let loss = 0; loss < HINT_AFTER_LOSSES; loss++) loseOnce(game);
    game.actor.send({ type: "START" });
    askForHint(game);

    game.tap(WOLF);
    game.tap(WOLF);
    game.tap(SHEEP);
    expect(game.context().isHintShown).toBe(true);

    game.depart();
    expect(game.context().isHintShown).toBe(false);
  });

  test("is gone when a won level is played again", () => {
    const game = startLevel("two-trips");
    for (let loss = 0; loss < HINT_AFTER_LOSSES; loss++) loseOnce(game);
    game.actor.send({ type: "START" });

    game.cross(WOLF);
    game.cross();
    game.cross(SHEEP);
    expect(game.state()).toBe("won");
    game.actor.send({ type: "START" });

    expect(askForHint(game)).toBe(false);
  });
});

describe("the clock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const wait = (ms: number) => vi.advanceTimersByTime(ms);
  const playedMs = (game: ReturnType<typeof startLevel>) =>
    playedMsOf(game.context());

  test("runs from the first move until everyone is across", () => {
    const game = startLevel("first-trip");
    wait(20_000);
    expect(playedMs(game)).toBe(0);

    game.tap(0);
    wait(3_000);
    game.depart();
    wait(SAIL_MS);
    game.arrive();
    expect(game.state()).toBe("won");

    wait(5_000);
    expect(playedMs(game)).toBe(3_000 + SAIL_MS);
  });

  test("stands still while the page is hidden", () => {
    const game = startLevel("classic");
    game.actor.send({ type: "PAUSE" });
    game.actor.send({ type: "RESUME" });
    wait(1_000);
    expect(playedMs(game)).toBe(0);

    game.tap(SHEEP);
    wait(1_000);
    game.actor.send({ type: "PAUSE" });
    wait(60_000);
    game.actor.send({ type: "RESUME" });
    wait(2_000);

    expect(playedMs(game)).toBe(3_000);
  });

  test("coming back to a won level leaves its time alone", () => {
    const game = startLevel("first-trip");
    game.tap(0);
    wait(1_000);
    game.depart();
    game.arrive();

    game.actor.send({ type: "RESUME" });
    wait(9_000);

    expect(playedMs(game)).toBe(1_000);
  });

  test("starts from zero after a loss", () => {
    const game = startLevel("classic");
    game.tap(CORN);
    wait(4_000);
    game.depart();
    expect(game.state()).toBe("lost");

    game.actor.send({ type: "START" });
    wait(1_000);

    expect(playedMs(game)).toBe(0);
  });
});
