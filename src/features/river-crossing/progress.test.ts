import { LEVELS, levelsOf } from "./logic";
import {
  chapterStars,
  earnedStars,
  isChapterUnlocked,
  isUnlocked,
  useProgress,
} from "./progress";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
});

const bestWins = () => useProgress.getState().bestWins;
const { recordWin } = useProgress.getState();

function openLevels() {
  return [...LEVELS.keys()].filter((level) => isUnlocked(bestWins(), level));
}

test("each win opens the next level, and only that one", () => {
  expect(openLevels()).toEqual([0]);

  recordWin(0, { trips: 1, broughtBack: 0 });
  expect(openLevels()).toEqual([0, 1]);

  recordWin(1, { trips: 3, broughtBack: 0 });
  expect(openLevels()).toEqual([0, 1, 2]);
});

test("a worse replay keeps the better stars, a better one raises them", () => {
  const { minTrips } = LEVELS[0];
  expect(earnedStars(bestWins(), 0)).toBe(0);

  recordWin(0, { trips: minTrips + 2, broughtBack: 0 });
  expect(earnedStars(bestWins(), 0)).toBe(2);

  recordWin(0, { trips: minTrips + 8, broughtBack: 0 });
  expect(earnedStars(bestWins(), 0)).toBe(2);

  recordWin(0, { trips: minTrips, broughtBack: 0 });
  expect(earnedStars(bestWins(), 0)).toBe(3);
});

test("two half-good wins don't add up to three stars", () => {
  const level = LEVELS.findIndex(({ id }) => id === "chain-three-seats");
  const { minTrips } = LEVELS[level];

  recordWin(level, { trips: minTrips + 2, broughtBack: 0 });
  recordWin(level, { trips: minTrips, broughtBack: 1 });
  recordWin(level, { trips: minTrips + 2, broughtBack: 0 });
  expect(earnedStars(bestWins(), level)).toBe(2);

  recordWin(level, { trips: minTrips, broughtBack: 0 });
  expect(earnedStars(bestWins(), level)).toBe(3);
});

test("wins saved before ferrying counted keep their stars", async () => {
  localStorage.setItem(
    "puzzle-games:river-crossing",
    JSON.stringify({
      state: { bestTrips: { "first-trip": 1, "two-trips": 5 } },
      version: 1,
    }),
  );
  await useProgress.persist.rehydrate();

  expect([0, 1, 2].map((level) => earnedStars(bestWins(), level))).toEqual([
    3, 2, 0,
  ]);
  expect(openLevels()).toEqual([0, 1, 2]);
});

test("a finished last level needs no level after it", () => {
  recordWin(LEVELS.length - 1, { trips: 99, broughtBack: 9 });

  expect(earnedStars(bestWins(), LEVELS.length - 1)).toBe(1);
  expect(openLevels()).toEqual([0, LEVELS.length - 1]);
});

test("a chapter opens with its first level and counts only its own stars", () => {
  const [first, second] = [levelsOf(0), levelsOf(1)];
  const win = (level: number) =>
    recordWin(level, {
      trips: LEVELS[level].minTrips,
      broughtBack: LEVELS[level].minBroughtBack,
    });

  for (const level of first.slice(0, -1)) win(level);
  expect(isChapterUnlocked(bestWins(), 0)).toBe(true);
  expect(isChapterUnlocked(bestWins(), 1)).toBe(false);

  win(first[first.length - 1]);
  expect(isChapterUnlocked(bestWins(), 1)).toBe(true);
  expect(isChapterUnlocked(bestWins(), 2)).toBe(false);
  expect(chapterStars(bestWins(), 1)).toBe(0);

  win(second[0]);
  expect(chapterStars(bestWins(), 0)).toBe(30);
  expect(chapterStars(bestWins(), 1)).toBe(3);
});
