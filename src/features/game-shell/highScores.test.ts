import {
  insertEntry,
  MAX_ENTRIES,
  qualifies,
  useHighScores,
  type HighScoreEntry,
} from "./highScores";

function entry(overrides: Partial<HighScoreEntry>): HighScoreEntry {
  return {
    id: 1,
    animal: "frog",
    steps: 5,
    elapsedMs: 60_000,
    achievedAt: 1,
    ...overrides,
  };
}

/* A full list whose worst entry took 9 steps. */
const fullList = Array.from({ length: MAX_ENTRIES }, (_, index) =>
  entry({ id: index + 1, steps: index === MAX_ENTRIES - 1 ? 9 : 3 }),
);

describe("insertEntry", () => {
  test("ranks fewer steps above a faster time", () => {
    const quickButLong = entry({ id: 1, steps: 6, elapsedMs: 1_000 });
    const slowButShort = entry({ id: 2, steps: 4, elapsedMs: 90_000 });

    const ranked = insertEntry([quickButLong], slowButShort);

    expect(ranked.map((item) => item.id)).toEqual([2, 1]);
  });

  test("breaks a tie in steps with the faster time", () => {
    const slow = entry({ id: 1, steps: 4, elapsedMs: 90_000 });
    const fast = entry({ id: 2, steps: 4, elapsedMs: 30_000 });

    expect(insertEntry([slow], fast).map((item) => item.id)).toEqual([2, 1]);
  });

  test("drops the worst entry once the list is full", () => {
    const ranked = insertEntry(fullList, entry({ id: 99, steps: 2 }));

    expect(ranked).toHaveLength(MAX_ENTRIES);
    expect(ranked[0].id).toBe(99);
    expect(ranked.some((item) => item.steps === 9)).toBe(false);
  });

  test("saves a game only once, even if Save is tapped twice", () => {
    const once = insertEntry([], entry({ id: 7 }));

    expect(insertEntry(once, entry({ id: 7 }))).toHaveLength(1);
  });
});

describe("qualifies", () => {
  test("lets any run onto a list with room", () => {
    expect(qualifies([], { steps: 99, elapsedMs: 0 })).toBe(true);
  });

  test("keeps a full list's worst-or-equal runs out", () => {
    expect(qualifies(fullList, { steps: 9, elapsedMs: 60_000 })).toBe(false);
    expect(qualifies(fullList, { steps: 8, elapsedMs: 60_000 })).toBe(true);
  });
});

describe("useHighScores", () => {
  beforeEach(() => {
    useHighScores.setState({ lists: {}, lastAnimal: null });
  });

  test("keeps each level's list apart and remembers the animal", () => {
    const { addEntry } = useHighScores.getState();

    addEntry("treasureDig", 0, {
      id: 1,
      animal: "frog",
      steps: 3,
      elapsedMs: 1,
    });
    addEntry("treasureDig", 2, {
      id: 2,
      animal: "turtle",
      steps: 8,
      elapsedMs: 1,
    });

    const { lists, lastAnimal } = useHighScores.getState();
    expect(lists["treasureDig:0"].map((item) => item.animal)).toEqual(["frog"]);
    expect(lists["treasureDig:2"].map((item) => item.animal)).toEqual([
      "turtle",
    ]);
    expect(lastAnimal).toBe("turtle");
  });
});

test("scores saved with a replaced animal show the new one", async () => {
  localStorage.setItem(
    "puzzle:highscores",
    JSON.stringify({
      state: {
        lists: {
          "treasureDig:0": [
            { ...entry({}), animal: "fox" },
            { ...entry({ id: 2 }), animal: "lion" },
          ],
        },
        lastAnimal: "cat",
      },
      version: 1,
    }),
  );

  await useHighScores.persist.rehydrate();

  const { lists, lastAnimal } = useHighScores.getState();
  expect(lists["treasureDig:0"].map(({ animal }) => animal)).toEqual([
    "penguin",
    "turtle",
  ]);
  expect(lastAnimal).toBe("koala");
});

test("a lion saved by the version before is now a turtle", async () => {
  localStorage.setItem(
    "puzzle:highscores",
    JSON.stringify({
      state: {
        lists: { "treasureDig:0": [{ ...entry({}), animal: "lion" }] },
        lastAnimal: "lion",
      },
      version: 2,
    }),
  );

  await useHighScores.persist.rehydrate();

  const { lists, lastAnimal } = useHighScores.getState();
  expect(lists["treasureDig:0"][0].animal).toBe("turtle");
  expect(lastAnimal).toBe("turtle");
});
