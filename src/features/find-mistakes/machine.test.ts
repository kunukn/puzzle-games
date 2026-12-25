import { createActor } from "xstate";
import { LEVELS } from "./logic";
import { findMistakesMachine } from "./machine";

/* RNG always returning 0 → every mistake takes the first free square. */
function startGame(level = 0) {
  const actor = createActor(findMistakesMachine, {
    input: { level, randomInt: () => 0 },
  });
  actor.start();

  return actor;
}

function tap(actor: ReturnType<typeof startGame>, ...squares: number[]) {
  for (const square of squares) actor.send({ type: "TAP", square });
}

/* The squares that are no mistake, on a level that needs exact taps. */
function wrongSquares(actor: ReturnType<typeof startGame>) {
  const { left, mistakes } = actor.getSnapshot().context.puzzle;

  return [...left.keys()].filter((square) => !mistakes.includes(square));
}

test("finding all five mistakes wins", () => {
  const actor = startGame();
  const { mistakes } = actor.getSnapshot().context.puzzle;

  tap(actor, ...mistakes.slice(0, 4));
  expect(actor.getSnapshot().value).toBe("playing");

  tap(actor, mistakes[4]);
  const { value, context } = actor.getSnapshot();
  expect(value).toBe("won");
  expect(context.misses).toEqual([]);
  expect(context.finishedAt).toBeGreaterThan(0);
});

test("wrong taps are counted but never end the game", () => {
  const actor = startGame();
  const wrong = wrongSquares(actor);

  tap(actor, ...wrong);

  const { value, context } = actor.getSnapshot();
  expect(value).toBe("playing");
  expect(context.misses).toEqual(wrong);
});

test("tapping the same place again, or off the grid, costs nothing", () => {
  const actor = startGame();
  const [mistake] = actor.getSnapshot().context.puzzle.mistakes;
  const [wrong] = wrongSquares(actor);

  tap(actor, mistake, mistake, wrong, wrong, -1, 999);

  const { found, misses } = actor.getSnapshot().context;
  expect(found).toEqual([mistake]);
  expect(misses).toEqual([wrong]);
});

test("a near tap finds the mistake itself, once", () => {
  const actor = startGame(LEVELS.findIndex(({ tolerance }) => tolerance === 1));
  const [mistake] = actor.getSnapshot().context.puzzle.mistakes;

  tap(actor, mistake + 1, mistake);

  const { found, misses } = actor.getSnapshot().context;
  expect(found).toEqual([mistake]);
  expect(misses).toEqual([]);
});

test("giving up ends the game without a win, and later taps are ignored", () => {
  const actor = startGame();
  const [mistake] = actor.getSnapshot().context.puzzle.mistakes;

  actor.send({ type: "GIVE_UP" });
  tap(actor, mistake);

  const { value, context } = actor.getSnapshot();
  expect(value).toBe("gaveUp");
  expect(context.found).toEqual([]);
});

test("a new game on another level starts fresh, even mid-game", () => {
  const actor = startGame(0);
  tap(actor, actor.getSnapshot().context.puzzle.mistakes[0]);
  tap(actor, wrongSquares(actor)[0]);

  actor.send({ type: "NEW_GAME", level: 2 });

  const { value, context } = actor.getSnapshot();
  expect(value).toBe("playing");
  expect(context.level).toBe(2);
  expect(context.puzzle.left).toHaveLength(LEVELS[2].columns * LEVELS[2].rows);
  expect(context.found).toEqual([]);
  expect(context.misses).toEqual([]);
});
