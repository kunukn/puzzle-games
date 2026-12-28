import { createActor } from "xstate";
import { LEVELS } from "./logic";
import { treasureDigMachine } from "./machine";

/* RNG always returning 0 → the treasure is in the top-left square (0). */
function startGame(level = 0) {
  const actor = createActor(treasureDigMachine, {
    input: { level, randomInt: () => 0 },
  });
  actor.start();

  return actor;
}

function dig(actor: ReturnType<typeof startGame>, ...squares: number[]) {
  for (const square of squares) actor.send({ type: "DIG", square });
}

/* Squares away from the treasure in square 0, enough to use up any limit. */
const misses = (count: number) =>
  Array.from({ length: count }, (_, index) => index + 1);

test("finding the treasure wins, and the dig counts as a step", () => {
  const actor = startGame();
  dig(actor, 12, 0);

  const snapshot = actor.getSnapshot();
  expect(snapshot.value).toBe("won");
  expect(snapshot.context.digs).toHaveLength(2);
});

test("using up the digs without finding it loses", () => {
  const { maxDigs } = LEVELS[0];
  const actor = startGame(0);

  dig(actor, ...misses(maxDigs - 1));
  expect(actor.getSnapshot().value).toBe("playing");

  dig(actor, maxDigs);
  expect(actor.getSnapshot().value).toBe("lost");
});

test("digging a square twice or off the grid costs no dig", () => {
  const actor = startGame();
  dig(actor, 3, 3, -1, 999);

  expect(actor.getSnapshot().context.digs).toHaveLength(1);
});

test("digs after the game is over are ignored", () => {
  const actor = startGame();
  dig(actor, 0, 5);

  expect(actor.getSnapshot().context.digs).toHaveLength(1);
});

test("a new game on another level starts fresh, even mid-game", () => {
  const actor = startGame(0);
  dig(actor, 7);

  actor.send({ type: "NEW_GAME", level: 2 });

  const { value, context } = actor.getSnapshot();
  expect(value).toBe("playing");
  expect(context.level).toBe(2);
  expect(context.digs).toEqual([]);
});

describe("the time played", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("counts from the start until the end, but not while the page is hidden", () => {
    const actor = startGame();
    vi.advanceTimersByTime(3_000);
    dig(actor, 12);
    actor.send({ type: "PAUSE" });
    vi.advanceTimersByTime(60_000);
    actor.send({ type: "RESUME" });
    vi.advanceTimersByTime(2_000);
    dig(actor, 0);
    vi.advanceTimersByTime(9_000);

    expect(actor.getSnapshot().value).toBe("won");
    expect(actor.getSnapshot().context.playedMs).toBe(5_000);
  });
});
