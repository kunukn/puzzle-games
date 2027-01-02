import { createActor, SimulatedClock } from "xstate";
import { type ItemKind } from "./cast";
import { LEVELS } from "./levels";
import { riverCrossingMachine, SAIL_MS } from "./machine";
import { sceneModelOf, type LossStage } from "./sceneModel";

function play(id: string) {
  const level = LEVELS.findIndex((config) => config.id === id);
  const { items } = LEVELS[level];
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, { input: { level }, clock });
  actor.start();

  return {
    items,
    /* The first of its kind. */
    tap: (kind: ItemKind) =>
      actor.send({ type: "TOGGLE", item: items.indexOf(kind) }),
    sail() {
      actor.send({ type: "SAIL" });
      clock.increment(SAIL_MS);
    },
    leave: () => actor.send({ type: "SAIL" }),
    land: () => clock.increment(SAIL_MS),
    model: (lossStage: LossStage | null = null, hasWonBefore = false) =>
      sceneModelOf(actor.getSnapshot().context, {
        isPlaying: actor.getSnapshot().matches("playing"),
        isSailing: actor.getSnapshot().matches("sailing"),
        lossStage,
        hasWonBefore,
      }),
  };
}

/* Each item's part once the captain has left everyone alone. */
function rolesIn(id: string, stage: LossStage) {
  const game = play(id);
  game.sail();

  return game.model(stage).items.map(({ lossRole }) => lossRole);
}

describe("a loss", () => {
  test("nobody plays a part until the boat has landed", () => {
    expect(rolesIn("classic", "waiting")).toEqual([null, null, null]);
  });

  test("the eater warns, then strikes", () => {
    // Wolf, goat and cabbage.
    expect(rolesIn("classic", "alert")).toEqual([
      { type: "warns" },
      null,
      null,
    ]);
    expect(rolesIn("classic", "strike")).toEqual([
      { type: "strikes", prey: 1 },
      { type: "eaten" },
      null,
    ]);
  });

  test("chased prey flees and isn't eaten", () => {
    // Wolf, sheep, dog and cat.
    expect(rolesIn("dog-and-cat", "strike")).toEqual([
      null,
      null,
      { type: "strikes", prey: 3 },
      { type: "flees", from: 2 },
    ]);
  });

  test("everyone flees from the lion", () => {
    // Two wolves, a sheep and the lion.
    expect(rolesIn("lion-and-wolves", "strike")).toEqual([
      { type: "flees", from: 3 },
      { type: "flees", from: 3 },
      { type: "flees", from: 3 },
      { type: "scares" },
    ]);
  });

  test("the lion wakes the owl, which flies off as the others run", () => {
    // Two wolves, the owl and the lion.
    expect(rolesIn("lion-wolves-owl", "alert")).toEqual([
      null,
      null,
      { type: "startled" },
      { type: "warns" },
    ]);
    expect(rolesIn("lion-wolves-owl", "strike")).toEqual([
      { type: "flees", from: 3 },
      { type: "flees", from: 3 },
      { type: "fliesOff", from: 3 },
      { type: "scares" },
    ]);
  });

  test("the sparrow flies from the lion", () => {
    // A cat, a cow, the lion and the sparrow.
    expect(rolesIn("sparrow-cow-lion", "strike")).toEqual([
      { type: "flees", from: 2 },
      { type: "flees", from: 2 },
      { type: "scares" },
      { type: "fliesOff", from: 2 },
    ]);
  });

  test("the others wake the owl, and it flies off", () => {
    // Two cats and the owl.
    expect(rolesIn("two-cats-owl", "alert")).toEqual([
      { type: "wakes" },
      { type: "wakes" },
      { type: "warns" },
    ]);
    expect(rolesIn("two-cats-owl", "strike")).toEqual([
      null,
      null,
      { type: "fliesOff", from: null },
    ]);
  });
});

describe("in the boat", () => {
  test("whoever sits behind a cow is two seats further on", () => {
    const { tap, model, items } = play("lion-two-cows");
    tap("cow");
    tap("lion");

    expect(model().items[items.indexOf("cow")].seat).toBe(0);
    expect(model().items[items.indexOf("lion")].seat).toBe(2);
  });

  test.each([
    { kind: "cow", id: "sparrow-cat-cow" },
    { kind: "elephant", id: "sparrow-elephant-lion" },
  ] as const)(
    "the sparrow takes the $kind's seat, whoever got in first",
    ({ kind, id }) => {
      const { tap, model, items } = play(id);
      const carrier = items.indexOf(kind);
      tap("sparrow");
      expect(model().items[items.indexOf("sparrow")].carrier).toBeNull();

      tap(kind);
      expect(model().items[items.indexOf("sparrow")]).toMatchObject({
        seat: 0,
        carrier,
      });
      expect(model().items[carrier]).toMatchObject({ seat: 0, carrier: null });
    },
  );

  function barredKinds({ model }: ReturnType<typeof play>) {
    return model()
      .items.filter(({ isBarred }) => isBarred)
      .map(({ kind }) => kind);
  }

  test("the animal beside a skunk is barred, not the skunk", () => {
    const game = play("first-skunk");
    game.tap("skunk");
    expect(barredKinds(game)).toEqual([]);

    game.tap("wolf");
    expect(barredKinds(game)).toEqual(["wolf"]);
  });

  test("food beside a chick is barred only once the boat is full", () => {
    const [full, roomy] = ["corn-hen-cat-chick", "chick-and-dog"].map(play);
    for (const { tap } of [full, roomy]) {
      tap("chick");
      tap("corn");
    }

    expect(barredKinds(full)).toEqual(["corn"]);
    expect(barredKinds(roomy)).toEqual([]);
  });

  test("whoever takes the corn's seat beside a donkey is barred", () => {
    const [full, roomy] = ["donkey-and-hen", "donkeys-and-roosters"].map(play);
    full.tap("donkey");
    full.tap("hen");
    roomy.tap("donkey");
    roomy.tap("rooster");

    expect(barredKinds(full)).toEqual(["hen"]);
    expect(barredKinds(roomy)).toEqual([]);
    expect(roomy.model().boat.stuck).toBe("hungry");
  });
});

test("the budgie is on its way until the boat lands, also when that is lost", () => {
  const game = play("first-budgie");
  const budgie = () => game.model().items[game.items.indexOf("budgie")];
  expect(budgie()).toMatchObject({ side: "start", isFlyingAcross: false });

  game.tap("sheep");
  game.leave();
  expect(budgie()).toMatchObject({ side: "goal", isFlyingAcross: true });
  game.land();
  expect(budgie()).toMatchObject({ side: "goal", isFlyingAcross: false });

  // The wolf and the sheep are left behind: it still gets away.
  const lost = play("first-budgie");
  lost.leave();
  const isFlyingAt = (stage: LossStage) =>
    lost.model(stage).items[lost.items.indexOf("budgie")].isFlyingAcross;
  expect(isFlyingAt("waiting")).toBe(true);
  expect(isFlyingAt("alert")).toBe(false);
});

test("the mouse hides with the kangaroo from the boat's leaving to its landing", () => {
  const { tap, leave, land, sail, model, items } = play(
    "kangaroo-mouse-elephant",
  );
  const kangaroo = items.indexOf("kangaroo");
  const mouse = () => model().items[items.indexOf("mouse")];
  expect(mouse().carrier).toBeNull();

  tap("elephant");
  leave();
  expect(mouse()).toMatchObject({ carrier: kangaroo, seat: null });
  land();
  expect(mouse().carrier).toBe(kangaroo);

  // On its way back to them, and then there.
  leave();
  expect(mouse().carrier).toBe(kangaroo);
  land();
  expect(mouse().carrier).toBeNull();

  // Each in a seat of its own.
  tap("mouse");
  tap("kangaroo");
  sail();
  expect(mouse()).toMatchObject({ carrier: null, side: "goal" });
});

test("the mouse comes out to meet a boat that is landing, but stays in as it leaves", () => {
  const level = LEVELS.findIndex(({ id }) => id === "kangaroo-mouse-elephant");
  const { items } = LEVELS[level];
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, { input: { level }, clock });
  actor.start();
  const isHiding = () =>
    sceneModelOf(actor.getSnapshot().context, {
      isPlaying: false,
      isSailing: true,
      isLanding: true,
      lossStage: null,
      hasWonBefore: false,
    }).items[items.indexOf("mouse")].carrier !== null;

  actor.send({ type: "SAIL" });
  expect(isHiding()).toBe(true);
  clock.increment(SAIL_MS);
  actor.send({ type: "SAIL" });
  expect(isHiding()).toBe(false);
});

test("a lion is calm only while the elephant is with it", () => {
  const { tap, model, items } = play("lion-and-elephant");
  const isLionCalm = () => model().items[items.indexOf("lion")].isCalmed;
  expect(isLionCalm()).toBe(true);

  tap("elephant");
  expect(isLionCalm()).toBe(false);
});

test("a wolf is watched only while the dog is with it", () => {
  const { tap, model, items } = play("dog-and-sheep");
  const watchedKinds = () =>
    items.filter((_, item) => model().items[item].isWatched);
  expect(watchedKinds()).toEqual(["wolf"]);

  tap("dog");
  expect(watchedKinds()).toEqual([]);

  tap("wolf");
  expect(watchedKinds()).toEqual(["wolf"]);
});

test("the raccoon is tempted only ashore, with food and no other animal", () => {
  const { tap, model, items } = play("raccoon-and-cow");
  const temptedKinds = () =>
    items.filter((_, item) => model().items[item].isTempted);
  expect(temptedKinds()).toEqual([]);

  tap("cow");
  expect(temptedKinds()).toEqual(["raccoon"]);

  // In the boat, with the food ashore.
  tap("raccoon");
  expect(temptedKinds()).toEqual([]);

  tap("raccoon");
  tap("cow");
  expect(temptedKinds()).toEqual([]);
});

test("every donkey ashore with the corn is tempted, whoever else is there", () => {
  const { tap, model, items } = play("donkeys-and-roosters");
  const donkeys = () =>
    model()
      .items.filter((_, item) => items[item] === "donkey")
      .map(({ isTempted }) => isTempted);
  expect(donkeys()).toEqual([true, true]);

  tap("donkey");
  expect(donkeys().toSorted()).toEqual([false, true]);

  tap("corn");
  expect(donkeys()).toEqual([false, false]);
});

test("the way back is shown until the level is won or the animal is fetched", () => {
  const { tap, sail, model, items } = play("trade-classic");
  const sheep = items.indexOf("sheep");
  expect(model().swapLesson).toBeNull();

  tap("corn");
  sail();
  expect(model().swapLesson).toBe(sheep);
  expect(model(null, true).swapLesson).toBeNull();

  tap("sheep");
  expect(model().swapLesson).toBeNull();
});
