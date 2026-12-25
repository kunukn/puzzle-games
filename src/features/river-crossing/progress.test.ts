import { LEVELS } from "./logic";
import { earnedStars, isUnlocked, useProgress } from "./progress";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
});

const bestTrips = () => useProgress.getState().bestTrips;
const { recordWin } = useProgress.getState();

function openLevels() {
  return [...LEVELS.keys()].filter((level) => isUnlocked(bestTrips(), level));
}

test("each win opens the next level, and only that one", () => {
  expect(openLevels()).toEqual([0]);

  recordWin(0, 1);
  expect(openLevels()).toEqual([0, 1]);

  recordWin(1, 3);
  expect(openLevels()).toEqual([0, 1, 2]);
});

test("a worse replay keeps the better stars, a better one raises them", () => {
  const { minTrips } = LEVELS[0];
  expect(earnedStars(bestTrips(), 0)).toBe(0);

  recordWin(0, minTrips + 2);
  expect(earnedStars(bestTrips(), 0)).toBe(2);

  recordWin(0, minTrips + 8);
  expect(earnedStars(bestTrips(), 0)).toBe(2);

  recordWin(0, minTrips);
  expect(earnedStars(bestTrips(), 0)).toBe(3);
});

test("a finished last level needs no level after it", () => {
  recordWin(LEVELS.length - 1, 99);

  expect(earnedStars(bestTrips(), LEVELS.length - 1)).toBe(1);
  expect(openLevels()).toEqual([0, LEVELS.length - 1]);
});
