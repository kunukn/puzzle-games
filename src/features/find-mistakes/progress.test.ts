import { LEVELS } from "./logic";
import { markOf, useProgress } from "./progress";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
});

const { recordWin } = useProgress.getState();
const bestWins = () => useProgress.getState().bestWins;

test("a win earns a tick, and a star once no tap was wrong", () => {
  expect(markOf(bestWins()[LEVELS[0].id])).toBe("none");

  recordWin(0, { misses: 2, timeMs: 5_000 });
  expect(markOf(bestWins()[LEVELS[0].id])).toBe("tick");

  recordWin(0, { misses: 0, timeMs: 9_000 });
  expect(markOf(bestWins()[LEVELS[0].id])).toBe("star");
});

test("a star is never lost to a faster win, and time decides between equals", () => {
  recordWin(0, { misses: 0, timeMs: 9_000 });
  recordWin(0, { misses: 1, timeMs: 1_000 });
  recordWin(0, { misses: 0, timeMs: 8_000 });
  recordWin(0, { misses: 0, timeMs: 8_500 });

  expect(bestWins()[LEVELS[0].id]).toEqual({ misses: 0, timeMs: 8_000 });
});
