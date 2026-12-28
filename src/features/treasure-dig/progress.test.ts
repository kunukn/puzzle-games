import { LEVELS } from "./logic";
import { markOf, useProgress } from "./progress";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
});

const { recordWin } = useProgress.getState();
const best = (level: number) =>
  useProgress.getState().bestWins[LEVELS[level].id];

/* The first level has 6 digs, the last 7: the star needs 3 of them left. */
test.each([
  [0, 3, "star"],
  [0, 4, "tick"],
  [LEVELS.length - 1, 4, "star"],
  [LEVELS.length - 1, 5, "tick"],
] as const)("on level %i, %i digs earn a %s", (level, digs, mark) => {
  expect(markOf(level, { digs })).toBe(mark);
});

test("fewer digs beat a faster win, and time decides between equals", () => {
  recordWin(0, { digs: 3, timeMs: 9_000 });
  recordWin(0, { digs: 5, timeMs: 1_000 });
  recordWin(0, { digs: 3, timeMs: 8_000 });
  recordWin(0, { digs: 3, timeMs: 8_500 });

  expect(best(0)).toEqual({ digs: 3, timeMs: 8_000 });
});
