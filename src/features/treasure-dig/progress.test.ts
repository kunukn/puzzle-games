import { LEVELS } from "./logic";
import { markOf, useProgress } from "./progress";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
});

const { recordWin } = useProgress.getState();
const best = (level: number) =>
  useProgress.getState().bestWins[LEVELS[level].id];

const LAST_SEARCH = LEVELS.findLastIndex(({ oldClues }) => !oldClues);
const OLD_MAP = LEVELS.findIndex(({ oldClues }) => oldClues);

/* The first search has 6 digs, the last 7: the star needs 3 of them left. */
test.each([
  [0, 3, "star"],
  [0, 4, "tick"],
  [LAST_SEARCH, 4, "star"],
  [LAST_SEARCH, 5, "tick"],
  // An old map only on the first try.
  [OLD_MAP, 1, "star"],
  [OLD_MAP, 2, "tick"],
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
