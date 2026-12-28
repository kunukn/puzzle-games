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

/* The squares that are no mistake. */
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

  actor.send({ type: "NEW_GAME", level: LEVELS.length - 1 });

  const { value, context } = actor.getSnapshot();
  expect(value).toBe("playing");
  const { columns, rows } = LEVELS[LEVELS.length - 1];
  expect(context.puzzle.left).toHaveLength(columns * rows);
  expect(context.found).toEqual([]);
  expect(context.misses).toEqual([]);
});

describe("the time played", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("counts from the start, but not while the page is hidden", () => {
    const actor = startGame();
    const { mistakes } = actor.getSnapshot().context.puzzle;

    // The page tells it is in view when the game opens: nothing starts twice.
    actor.send({ type: "RESUME" });
    vi.advanceTimersByTime(3_000);
    actor.send({ type: "PAUSE" });
    vi.advanceTimersByTime(60_000);
    actor.send({ type: "RESUME" });
    vi.advanceTimersByTime(2_000);
    tap(actor, ...mistakes);

    expect(actor.getSnapshot().value).toBe("won");
    expect(actor.getSnapshot().context.playedMs).toBe(5_000);

    // Once won, coming back to the page doesn't start it again.
    actor.send({ type: "RESUME" });
    vi.advanceTimersByTime(1_000);
    actor.send({ type: "PAUSE" });
    expect(actor.getSnapshot().context.playedMs).toBe(5_000);
  });

  test("starts from zero in a new game", () => {
    const actor = startGame();
    vi.advanceTimersByTime(9_000);
    actor.send({ type: "NEW_GAME" });
    vi.advanceTimersByTime(1_000);
    tap(actor, ...actor.getSnapshot().context.puzzle.mistakes);

    expect(actor.getSnapshot().context.playedMs).toBe(1_000);
  });
});
