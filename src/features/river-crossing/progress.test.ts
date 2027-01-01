import {
  levelNumberOf,
  savedLevel,
  useLevels,
} from "@/features/game-shell/levels";
import { createActor } from "xstate";
import { chapterOf, levelsOf } from "@/features/game-shell/chapters";
import { LEVELS } from "./engine/levels";
import { riverCrossingMachine } from "./engine/machine";
import {
  bestTime,
  chapterCrown,
  chapterStars,
  deleteProgress,
  earnedStars,
  isUnlocked,
  useProgress,
} from "./progress";
import { savedGameOf, saveGame, useSavedGame } from "./savedGame";
import { drawCoats, drawScenery } from "./scenery";

beforeEach(() => {
  localStorage.clear();
  useProgress.setState(useProgress.getInitialState(), true);
  useLevels.setState(useLevels.getInitialState(), true);
  useSavedGame.setState(useSavedGame.getInitialState(), true);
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

test("more stars beat fewer trips", () => {
  const level = LEVELS.findIndex(({ startAcross }) => startAcross);
  const { minTrips, minBroughtBack } = LEVELS[level];

  recordWin(level, { trips: minTrips + 1, broughtBack: minBroughtBack + 2 });
  expect(earnedStars(bestWins(), level)).toBe(1);

  recordWin(level, { trips: minTrips + 2, broughtBack: minBroughtBack });
  expect(earnedStars(bestWins(), level)).toBe(2);

  recordWin(level, { trips: minTrips + 1, broughtBack: minBroughtBack + 2 });
  expect(earnedStars(bestWins(), level)).toBe(2);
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

test("a win from before carrying counted keeps its stars, a new one is judged by it", () => {
  const level = LEVELS.findIndex(({ id }) => id === "home-cat-and-budgies");
  const { minTrips, minBroughtBack, minCarried } = LEVELS[level];
  const win = { trips: minTrips, broughtBack: minBroughtBack };

  recordWin(level, { ...win, carried: minCarried + 1 });
  expect(earnedStars(bestWins(), level)).toBe(2);

  recordWin(level, win);
  expect(earnedStars(bestWins(), level)).toBe(3);

  recordWin(level, { ...win, carried: minCarried + 1 });
  expect(earnedStars(bestWins(), level)).toBe(3);
});

test("stars come before time, and equal wins keep the faster one", () => {
  const { minTrips } = LEVELS[0];
  const win = (extraTrips: number, timeMs?: number) => {
    recordWin(0, { trips: minTrips + extraTrips, broughtBack: 0, timeMs });

    return bestTime(bestWins(), 0);
  };

  expect(win(2, 5_000)).toBe(5_000);
  expect(win(0, 40_000)).toBe(40_000);
  expect(win(2, 3_000)).toBe(40_000);
  expect(win(0, 50_000)).toBe(40_000);
  expect(win(0, 30_000)).toBe(30_000);
  expect(win(0)).toBe(30_000);
});

test("a level won before time was kept gets one from an equal win", () => {
  const { minTrips } = LEVELS[0];
  recordWin(0, { trips: minTrips, broughtBack: 0 });
  expect(bestTime(bestWins(), 0)).toBeUndefined();

  recordWin(0, { trips: minTrips, broughtBack: 0, timeMs: 90_000 });
  expect(bestTime(bestWins(), 0)).toBe(90_000);
});

test("deleting progress starts this game over, and no other", async () => {
  recordWin(0, { trips: 1, broughtBack: 0 });
  useLevels.getState().setLevel("riverCrossing", 1);
  useLevels.getState().setLevel("treasureDig", 2);
  // On the level the game goes back to, or it would be left out anyway.
  saveGame(
    createActor(riverCrossingMachine, { input: { level: 0 } }).getSnapshot()
      .context,
    { scenery: drawScenery(0, null), coats: drawCoats(0, () => 0) },
  );

  deleteProgress();
  // As after a reload: only what was saved is left.
  await useProgress.persist.rehydrate();
  await useLevels.persist.rehydrate();
  await useSavedGame.persist.rehydrate();

  expect(openLevels()).toEqual([0]);
  expect(savedLevel("riverCrossing", LEVELS.length)).toBe(0);
  expect(savedLevel("treasureDig", 3)).toBe(2);
  expect(savedGameOf(0)).toBeUndefined();
});

test("a finished last level needs no level after it", () => {
  recordWin(LEVELS.length - 1, { trips: 99, broughtBack: 9 });

  expect(earnedStars(bestWins(), LEVELS.length - 1)).toBe(1);
  expect(openLevels()).toEqual([0, LEVELS.length - 1]);
});

test("level numbers climb, and a gap stays inside its page of the level map", () => {
  const numbers = LEVELS.map((_, level) => levelNumberOf(LEVELS, level));
  const outOfOrder = numbers.filter(
    (number, level) => level > 0 && number <= numbers[level - 1],
  );
  const onAnotherPage = numbers.filter(
    (number, level) => chapterOf(number - 1) !== chapterOf(level),
  );

  expect(outOfOrder).toEqual([]);
  expect(onAnotherPage).toEqual([]);
});

test("a chapter counts only its own stars", () => {
  const [first, second] = [
    levelsOf(0, LEVELS.length),
    levelsOf(1, LEVELS.length),
  ];
  const win = (level: number) =>
    recordWin(level, {
      trips: LEVELS[level].minTrips,
      broughtBack: LEVELS[level].minBroughtBack,
    });

  for (const level of first) win(level);
  expect(chapterStars(bestWins(), 1)).toBe(0);

  win(second[0]);
  expect(chapterStars(bestWins(), 0)).toBe(30);
  expect(chapterStars(bestWins(), 1)).toBe(3);
});

test("two stars win a level, but only three count towards a better crown", () => {
  const levels = levelsOf(1, LEVELS.length);
  const win = (level: number, extraTrips: number) =>
    recordWin(level, {
      trips: LEVELS[level].minTrips + extraTrips,
      broughtBack: LEVELS[level].minBroughtBack,
    });

  for (const level of levels.slice(1)) win(level, 2);
  expect(chapterCrown(bestWins(), 1)).toBeUndefined();

  win(levels[0], 2);
  expect(chapterCrown(bestWins(), 1)).toBe("bronze");

  for (const level of levels.slice(1)) win(level, 0);
  expect(chapterCrown(bestWins(), 1)).toBe("silver");

  win(levels[0], 0);
  expect(chapterCrown(bestWins(), 1)).toBe("gold");
  expect(chapterCrown(bestWins(), 0)).toBeUndefined();
});
