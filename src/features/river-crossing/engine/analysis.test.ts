import { analyse, fingerprintOf, mazeOf, shapeOf } from "./analysis";
import { levelsDoc } from "./levelsDoc";
import {
  CAST,
  fearsCrowds,
  fliesAcross,
  isTheft,
  pairsOf,
  scaresOthers,
  type ItemKind,
} from "./cast";
import { LEVELS } from "./levels";
import {
  findEaten,
  findLoss,
  flyersFrom,
  isEveryoneHome,
  itemsStartingAcross,
  rideOf,
  seatsTaken,
  whyStuck,
} from "./logic";

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

/* Played by the game's own rules, which the analysis doesn't share. */
test.each(levels)("the solution of $id wins in minTrips", ({ level }) => {
  const { items, seats, minTrips } = LEVELS[level];
  const solution = analyse(LEVELS[level])?.solution ?? [];
  let there = itemsStartingAcross(LEVELS[level]);
  let here = [...items.keys()].filter((item) => !there.includes(item));
  let isAtStart = true;

  for (const aboard of solution) {
    expect(here).toEqual(expect.arrayContaining(aboard));
    expect(seatsTaken(LEVELS[level], aboard)).toBeLessThanOrEqual(seats);
    expect(whyStuck(LEVELS[level], aboard)).toBeNull();

    const left = here.filter((item) => !aboard.includes(item));
    expect(findLoss(LEVELS[level], left)).toBeNull();

    const flown = flyersFrom(LEVELS[level], left);
    [here, there] = [
      [...there, ...aboard, ...flown],
      left.filter((item) => !flown.includes(item)),
    ];
    isAtStart = !isAtStart;
  }

  expect(solution).toHaveLength(minTrips);
  expect([...here, ...there]).toHaveLength(items.length);
  expect(isEveryoneHome(LEVELS[level], isAtStart ? there : here)).toBe(true);
});

test("a boat too small for the pairs has no solution", () => {
  expect(
    analyse({ seats: 1, items: ["dog", "cat", "mouse", "cheese"] }),
  ).toBeNull();
});

test("the choice matches a sum done by hand", () => {
  // The sheep sails or stays, and only one of the two is good.
  expect(analyse({ seats: 1, items: ["sheep"] })).toMatchObject({
    choice: 1,
    forcedShare: 0,
    score: 1,
  });

  // Then the two that come after are forced: back empty, and over with the last.
  const pair = analyse({ seats: 1, items: ["wolf", "sheep"] });
  expect(pair).toMatchObject({ minTrips: 3, broughtBack: 0, score: 1.5 });
  expect(pair?.forcedShare).toBeCloseTo(2 / 3);
});

test("a route with nothing to choose scores only its trips and who comes back", () => {
  const analysis = analyse({ seats: 1, items: ["wolf", "sheep", "corn"] });

  expect(analysis).toMatchObject({ choice: 0, forcedShare: 1, score: 4 });
});

test("the classic has one way to solve it, bringing one item back", () => {
  expect(analyse({ seats: 1, items: ["wolf", "sheep", "corn"] })).toMatchObject(
    { minTrips: 7, broughtBack: 1, smallestBoat: 1 },
  );
});

test("a fingerprint ignores names and order, not numbers or seats", () => {
  const classic = fingerprintOf({ seats: 1, items: ["wolf", "sheep", "corn"] });

  expect(fingerprintOf({ seats: 1, items: ["cat", "dog", "mouse"] })).toBe(
    classic,
  );
  expect(fingerprintOf({ seats: 1, items: ["hen", "fox", "fox"] })).toBe(
    classic,
  );
  expect(
    fingerprintOf({ seats: 2, items: ["wolf", "sheep", "corn"] }),
  ).not.toBe(classic);
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep"] })).not.toBe(
    classic,
  );
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] })).not.toBe(
    classic,
  );
});

test("a guard that matters makes it another puzzle", () => {
  const guarded = fingerprintOf({ seats: 1, items: ["wolf", "sheep", "dog"] });

  // A cat guards nothing, and neither does a dog without the wolf.
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] })).not.toBe(
    guarded,
  );
  expect(fingerprintOf({ seats: 1, items: ["fox", "hen", "dog"] })).toBe(
    fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] }),
  );
  // With the dog, the wolf and the corn are no longer the same to the sheep.
  expect(
    fingerprintOf({ seats: 1, items: ["wolf", "wolf", "sheep", "dog"] }),
  ).not.toBe(
    fingerprintOf({ seats: 1, items: ["wolf", "sheep", "corn", "dog"] }),
  );
});

test("geese that guard each other make it another puzzle than hens", () => {
  const geese = { seats: 1, items: ["fox", "goose", "goose"] } as const;

  expect(fingerprintOf(geese)).not.toBe(
    fingerprintOf({ seats: 1, items: ["fox", "hen", "hen"] }),
  );
  // The fox goes first and comes back, so that no goose is ever alone with it.
  expect(analyse(geese)).toMatchObject({ minTrips: 7, broughtBack: 1 });
});

test("roosters are kept from each other, but one may stay behind", () => {
  // With one seat a rooster waits on each shore, and the corn on neither.
  expect(
    analyse({ seats: 1, items: ["corn", "rooster", "rooster"] }),
  ).toBeNull();
  expect(
    analyse({ seats: 2, items: ["corn", "rooster", "rooster"] }),
  ).toMatchObject({ minTrips: 3, broughtBack: 1, smallestBoat: 2 });
  expect(
    fingerprintOf({ seats: 2, items: ["corn", "rooster", "rooster"] }),
  ).not.toBe(fingerprintOf({ seats: 2, items: ["corn", "hen", "hen"] }));
});

test("trading places is another puzzle, which may end on either shore", () => {
  const classic = { seats: 1, items: ["wolf", "sheep", "corn"] } as const;
  const sheepAcross = { ...classic, startAcross: ["sheep"] } as const;
  const othersAcross = { ...classic, startAcross: ["wolf", "corn"] } as const;

  // One over, the sheep back, the other over.
  expect(analyse(sheepAcross)).toMatchObject({ minTrips: 3, broughtBack: 0 });
  // The sheep over, one back, nobody over, the other back.
  expect(analyse(othersAcross)).toMatchObject({ minTrips: 4, broughtBack: 0 });
  expect(
    new Set([classic, sheepAcross, othersAcross].map(fingerprintOf)).size,
  ).toBe(3);
  expect(new Set([classic, sheepAcross, othersAcross].map(mazeOf)).size).toBe(
    3,
  );
});

test("whoever is home already may have to come back to help", () => {
  const cat = { seats: 1, startHome: ["cat"] } as const;
  const flock = { ...cat, items: ["cat", "budgie", "budgie"] } as const;

  // A budgie landed beside the cat flies back, until the cat is fetched.
  expect(analyse(flock)).toMatchObject({ minTrips: 5, broughtBack: 1 });
  // The only one just sails: the level is won as it lands.
  expect(analyse({ ...cat, items: ["cat", "budgie"] })).toMatchObject({
    minTrips: 1,
    broughtBack: 0,
  });
  // Starting with the others, or across to swap with them, is another puzzle.
  const together = { seats: 1, items: flock.items } as const;
  const trading = { ...together, startAcross: ["cat"] } as const;
  expect(new Set([flock, together, trading].map(fingerprintOf)).size).toBe(3);
});

test("an empty trip counts only past someone who wants to cross", () => {
  const chain = {
    seats: 1,
    items: ["dog", "cat", "mouse", "cheese"],
    startAcross: ["dog", "cheese"],
  } as const;
  const together = { seats: 1, items: ["wolf", "sheep", "cat"] } as const;

  expect(analyse(chain)).toMatchObject({ broughtBack: 0, emptyTrips: 1 });
  // The boat goes back empty twice, but nobody there has anywhere to go.
  expect(analyse(together)).toMatchObject({ minTrips: 5, emptyTrips: 0 });
});

test("a chick makes it another puzzle than someone who sails alone", () => {
  expect(
    fingerprintOf({ seats: 2, items: ["wolf", "sheep", "chick"] }),
  ).not.toBe(fingerprintOf({ seats: 2, items: ["wolf", "sheep", "mouse"] }));
});

test("a donkey needs the corn fetched for it, unlike a hen", () => {
  const donkeys = { seats: 2, items: ["corn", "donkey", "donkey"] } as const;
  const hens = { seats: 2, items: ["corn", "hen", "hen"] } as const;

  // The corn goes over with each of them, and back in between.
  expect(analyse(donkeys)).toMatchObject({
    minTrips: 3,
    broughtBack: 1,
    bestSolutions: 1,
  });
  // The hens can also go first, together.
  expect(analyse(hens)).toMatchObject({ minTrips: 3, broughtBack: 0 });
  expect(fingerprintOf(donkeys)).not.toBe(fingerprintOf(hens));
  expect(analyse({ seats: 1, items: ["corn", "donkey"] })).toBeNull();
});

test("any animal keeps the raccoon from the food, whoever it is", () => {
  const foods = ["cheese", "cheese"] as const;
  const withCat = { seats: 1, items: [...foods, "raccoon", "cat"] } as const;
  const withFox = { seats: 1, items: [...foods, "raccoon", "fox"] } as const;
  const withFood = { seats: 1, items: [...foods, "raccoon", "corn"] } as const;

  // Nobody has to come back: the raccoon waits with the cat.
  expect(analyse(withCat)).toMatchObject({ minTrips: 7, broughtBack: 0 });
  expect(fingerprintOf(withFox)).toBe(fingerprintOf(withCat));
  // Food sees nothing, and one seat is too few for three of them.
  expect(analyse(withFood)).toBeNull();
});

test("raccoons watch each other, where sheep would eat the corn", () => {
  const thieves = ["raccoon", "raccoon", "raccoon", "raccoon"] as const;
  const sheep = ["sheep", "sheep", "sheep", "sheep"] as const;

  expect(analyse({ seats: 1, items: ["corn", ...thieves] })).toMatchObject({
    minTrips: 9,
  });
  expect(analyse({ seats: 1, items: ["corn", ...sheep] })).toBeNull();
});

test("a kangaroo saves trips by hiding a mouse, and is anybody without one", () => {
  const withKangaroo = {
    seats: 1,
    items: ["cat", "mouse", "mouse", "kangaroo"],
  } as const;
  const withSheep = {
    seats: 1,
    items: ["cat", "mouse", "mouse", "sheep"],
  } as const;

  expect(analyse(withKangaroo)).toMatchObject({ minTrips: 7, broughtBack: 0 });
  // The cat has to come back.
  expect(analyse(withSheep)).toMatchObject({ minTrips: 9, broughtBack: 1 });
  // Nobody small: it plays like any other bystander.
  expect(
    fingerprintOf({ seats: 1, items: ["wolf", "sheep", "kangaroo"] }),
  ).toBe(fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] }));
});

test("a skunk makes it another puzzle than someone who shares the boat", () => {
  const withSkunk = { seats: 2, items: ["wolf", "sheep", "skunk"] } as const;

  expect(fingerprintOf(withSkunk)).not.toBe(
    fingerprintOf({ seats: 2, items: ["wolf", "sheep", "mouse"] }),
  );
  expect(analyse(withSkunk)?.minTrips).toBe(5);
});

test("food may share the skunk's boat, so there a cow isn't like it", () => {
  const withSkunk = { seats: 2, items: ["mouse", "cheese", "skunk"] } as const;
  const withCow = { seats: 2, items: ["mouse", "cheese", "cow"] } as const;

  // The mouse, then the skunk with the cheese.
  expect(analyse(withSkunk)?.minTrips).toBe(3);
  expect(analyse(withCow)?.minTrips).toBe(5);
  expect(fingerprintOf(withSkunk)).not.toBe(fingerprintOf(withCow));
});

test("a cow that fills the boat plays like a skunk, one that doesn't not", () => {
  const withCow = ["wolf", "sheep", "dog", "cow"] as const;
  const withSkunk = ["wolf", "sheep", "dog", "skunk"] as const;

  expect(fingerprintOf({ seats: 2, items: withCow })).toBe(
    fingerprintOf({ seats: 2, items: withSkunk }),
  );
  expect(fingerprintOf({ seats: 3, items: withCow })).not.toBe(
    fingerprintOf({ seats: 3, items: withSkunk }),
  );
});

test("an elephant plays like a cow until there is a mouse to fear", () => {
  const items = ["mouse", "cheese"] as const;
  const withElephant = { seats: 2, items: [...items, "elephant"] } as const;
  const withCow = { seats: 2, items: [...items, "cow"] } as const;

  // The mouse makes room for the elephant: it goes back, and over once more.
  expect(analyse(withElephant)).toMatchObject({ minTrips: 5, broughtBack: 1 });
  expect(analyse(withCow)).toMatchObject({ minTrips: 5, broughtBack: 0 });
  expect(fingerprintOf({ seats: 2, items: ["dog", "elephant"] })).toBe(
    fingerprintOf({ seats: 2, items: ["dog", "cow"] }),
  );
});

test("an owl makes the classic harder, and food doesn't wake it", () => {
  const classic = ["wolf", "sheep", "corn"] as const;

  // With a harmless cat for the owl it takes 7 trips, and no more care.
  expect(analyse({ seats: 1, items: [...classic, "owl"] })?.minTrips).toBe(9);
  expect(
    fingerprintOf({ seats: 2, items: ["fox", "hen", "corn", "owl"] }),
  ).not.toBe(fingerprintOf({ seats: 2, items: ["fox", "hen", "fox", "owl"] }));
});

test("a sparrow saves trips by riding on the cow, unlike a mouse", () => {
  const withSparrow = { seats: 2, items: ["cat", "cow", "sparrow"] } as const;
  const withMouse = { seats: 2, items: ["cat", "cow", "mouse"] } as const;

  // The cat eats both, so only the ride differs: two of them sail as one.
  expect(analyse(withSparrow)?.minTrips).toBe(3);
  expect(analyse(withMouse)?.minTrips).toBe(5);
  // With three seats the cow doesn't fill the boat, so only the ride tells them apart.
  expect(fingerprintOf({ ...withSparrow, seats: 3 })).not.toBe(
    fingerprintOf({ ...withMouse, seats: 3 }),
  );
});

test("a budgie that flies across saves trips, or has to be fetched back", () => {
  const withBudgie = { seats: 1, items: ["wolf", "sheep", "budgie"] } as const;
  const withHen = { seats: 1, items: ["wolf", "sheep", "hen"] } as const;

  // The sheep sails, the budgie flies, and only the wolf is left.
  expect(analyse(withBudgie)).toMatchObject({ minTrips: 3, broughtBack: 0 });
  expect(analyse(withHen)).toMatchObject({ minTrips: 5, broughtBack: 0 });
  // It flies after the corn, which it would eat there.
  expect(
    analyse({ seats: 1, items: ["wolf", "corn", "budgie"] }),
  ).toMatchObject({ minTrips: 5, broughtBack: 1 });
  // With nobody to fly from it is anybody who eats corn.
  expect(fingerprintOf({ seats: 1, items: ["corn", "budgie", "sheep"] })).toBe(
    fingerprintOf({ seats: 1, items: ["corn", "sheep", "hen"] }),
  );
});

test("a boat too small for the cow doesn't count as the smallest", () => {
  expect(
    analyse({ seats: 2, items: ["wolf", "sheep", "cow"] })?.smallestBoat,
  ).toBe(2);
});

test("a shape ignores numbers too", () => {
  const pair = shapeOf({ seats: 1, items: ["wolf", "sheep"] });

  expect(shapeOf({ seats: 1, items: ["fox", "fox", "hen"] })).toBe(pair);
  expect(shapeOf({ seats: 1, items: ["fox", "hen", "cat"] })).not.toBe(pair);
});

test("a maze ignores the animals and their rules, not what the rules do", () => {
  const classic = mazeOf({ seats: 1, items: ["wolf", "sheep", "corn"] });

  expect(mazeOf({ seats: 1, items: ["hen", "fox", "fox"] })).toBe(classic);
  expect(mazeOf({ seats: 2, items: ["wolf", "sheep", "corn"] })).not.toBe(
    classic,
  );
  expect(mazeOf({ seats: 1, items: ["wolf", "sheep", "dog"] })).not.toBe(
    classic,
  );
});

test("a maze sees two puzzles as one where their fingerprints differ", () => {
  // A cow in three seats is a hen in two, and the cheese a second rooster.
  const cow = { seats: 3, items: ["mouse", "cheese", "cow"] } as const;
  const hen = { seats: 2, items: ["hen", "rooster", "rooster"] } as const;
  // Beside the classic only the wolf and the sheep could wake the owl.
  const owl = { seats: 1, items: ["wolf", "sheep", "corn", "owl"] } as const;
  const cat = { seats: 1, items: ["wolf", "sheep", "corn", "cat"] } as const;

  expect(mazeOf(cow)).toBe(mazeOf(hen));
  expect(fingerprintOf(cow)).not.toBe(fingerprintOf(hen));
  expect(mazeOf(owl)).toBe(mazeOf(cat));
  expect(fingerprintOf(owl)).not.toBe(fingerprintOf(cat));
});

test("an owl that can wake makes another maze than a cat", () => {
  const withOwl = ["wolf", "sheep", "corn", "cat", "owl"] as const;
  const withCat = ["wolf", "sheep", "corn", "cat", "cat"] as const;

  expect(mazeOf({ seats: 2, items: withOwl })).not.toBe(
    mazeOf({ seats: 2, items: withCat }),
  );
});

/* What a level repeats, by a text that is equal for two of the same. */
function findRepeats(describe: (level: (typeof LEVELS)[number]) => string) {
  const firstWith = new Map<string, string>();
  const repeats: string[] = [];

  for (const level of LEVELS) {
    const text = describe(level);
    const first = firstWith.get(text);
    if (first) repeats.push(`${level.id} repeats ${first}`);
    else firstWith.set(text, level.id);
  }

  return repeats;
}

/* Every load the boat sails with, an empty one included. */
function loadsFrom(level: number, shore: readonly number[]): number[][] {
  let loads: number[][] = [[]];
  for (const item of shore) {
    loads = loads.flatMap((load) => [load, [...load, item]]);
  }

  return loads.filter(
    (load) =>
      seatsTaken(LEVELS[level], load) <= LEVELS[level].seats &&
      whyStuck(LEVELS[level], load) === null,
  );
}

/*
 * Trips a player can make that lose only because of the owl, the lion or the
 * raccoon. Played by the game's own rules, and not counted where another pair
 * is to blame too.
 */
function countLossesBy(
  type: "crowd" | "scare" | "theft",
  level: number,
): number {
  const everyone = [...LEVELS[level].items.keys()];
  const startingAcross = itemsStartingAcross(LEVELS[level]);
  const waiting = everyone.filter((item) => !startingAcross.includes(item));
  // Who stands on the boat's shore, and which shore that is.
  const positions = [{ here: waiting, isAtStart: true }];
  const known = new Set([`true:${waiting}`]);
  let losses = 0;

  for (const { here, isAtStart } of positions) {
    const crossed = isAtStart
      ? everyone.filter((item) => !here.includes(item))
      : here;
    if (isEveryoneHome(LEVELS[level], crossed)) continue;

    for (const load of loadsFrom(level, here)) {
      const left = here.filter((item) => !load.includes(item));
      const loss = findLoss(LEVELS[level], left);
      const eaten = findEaten(LEVELS[level], left);
      const isToBlame =
        type === "theft"
          ? loss?.type === "pair" && isTheft(loss.pair)
          : loss?.type === type && !eaten;
      if (isToBlame) losses++;
      if (loss) continue;

      const flown = flyersFrom(LEVELS[level], left);
      const landed = everyone.filter(
        (item) => !left.includes(item) || flown.includes(item),
      );
      const key = `${!isAtStart}:${landed}`;
      if (known.has(key)) continue;

      known.add(key);
      positions.push({ here: landed, isAtStart: !isAtStart });
    }
  }

  return losses;
}

/* The fewest trips that win while whoever starts at home stays there. */
function minTripsWithoutHelp(level: number): number {
  const everyone = [...LEVELS[level].items.keys()];
  const helpers = itemsStartingAcross(LEVELS[level]);
  const positions = [{ crossed: helpers, trips: 0 }];
  const known = new Set([`0:${helpers}`]);

  for (const { crossed, trips } of positions) {
    if (isEveryoneHome(LEVELS[level], crossed)) return trips;

    const isAtStart = trips % 2 === 0;
    const here = everyone.filter(
      (item) => crossed.includes(item) !== isAtStart,
    );
    for (const load of loadsFrom(level, here)) {
      if (load.some((item) => helpers.includes(item))) continue;

      const left = here.filter((item) => !load.includes(item));
      if (findLoss(LEVELS[level], left)) continue;

      const moved = [...load, ...flyersFrom(LEVELS[level], left)];
      const landed = everyone.filter(
        (item) => crossed.includes(item) !== moved.includes(item),
      );
      const key = `${(trips + 1) % 2}:${landed}`;
      if (known.has(key)) continue;

      known.add(key);
      positions.push({ crossed: landed, trips: trips + 1 });
    }
  }

  return Infinity;
}

/* Whether safe trips can lead to where no win is left, by the game's own rules. */
function hasDeadEnd(level: number): boolean {
  const everyone = [...LEVELS[level].items.keys()];
  const startingAcross = itemsStartingAcross(LEVELS[level]);
  const positions = [{ crossed: startingAcross, isAtStart: true }];
  const keyOf = ({ crossed, isAtStart }: (typeof positions)[number]) =>
    `${isAtStart}:${crossed.toSorted((a, b) => a - b)}`;
  const cameFrom = new Map<string, string[]>([[keyOf(positions[0]), []]]);
  const winnable = new Set<string>();

  for (const position of positions) {
    const { crossed, isAtStart } = position;
    const key = keyOf(position);
    if (isEveryoneHome(LEVELS[level], crossed)) {
      winnable.add(key);
      continue;
    }

    const here = everyone.filter(
      (item) => crossed.includes(item) !== isAtStart,
    );
    for (const load of loadsFrom(level, here)) {
      const left = here.filter((item) => !load.includes(item));
      if (findLoss(LEVELS[level], left)) continue;

      const moved = [...load, ...flyersFrom(LEVELS[level], left)];
      const next = {
        crossed: everyone.filter(
          (item) => crossed.includes(item) !== moved.includes(item),
        ),
        isAtStart: !isAtStart,
      };
      const sources = cameFrom.get(keyOf(next));
      if (sources) sources.push(key);
      else {
        cameFrom.set(keyOf(next), [key]);
        positions.push(next);
      }
    }
  }

  // A set takes in what is added to it while it is walked through.
  for (const key of winnable) {
    for (const source of cameFrom.get(key) ?? []) winnable.add(source);
  }

  return winnable.size < positions.length;
}

/* How levels are chosen and ordered: decision 0005. */
/*
 * One seat and no other trait, so they matter only to those they make a pair with.
 * Sending a budgie across doesn't count: it is never there with a kangaroo.
 */
const BYSTANDERS = (Object.keys(CAST) as ItemKind[]).filter((kind) => {
  const { sendsAcross: _, ...traits } = CAST[kind];

  return JSON.stringify(traits) === JSON.stringify({ seats: 1 });
});

describe("the levels", () => {
  const shapes = LEVELS.map(shapeOf);
  const analyses = LEVELS.flatMap((level) => analyse(level) ?? []);
  const scores = analyses.map(({ score }) => score);

  test("never repeat a puzzle", () => {
    expect(findRepeats(fingerprintOf)).toEqual([]);
  });

  test("never repeat a maze, but for the first roosters", () => {
    // Both show an animal for the first time, so the pair stays (0005).
    expect(findRepeats(mazeOf)).toEqual([
      "two-roosters repeats mouse-cheese-cow",
    ]);
  });

  // The maze test only sees an owl that never wakes if the level has a twin.
  test("never have an owl that no trip can wake", () => {
    const withOwl = levels.filter(({ level }) =>
      LEVELS[level].items.some(fearsCrowds),
    );
    const asleep = withOwl.filter(
      ({ level }) => countLossesBy("crowd", level) === 0,
    );

    expect(withOwl).not.toEqual([]);
    expect(asleep).toEqual([]);
  });

  test("never have a lion that scares nobody", () => {
    const withLion = levels.filter(({ level }) =>
      LEVELS[level].items.some(scaresOthers),
    );
    const tame = withLion.filter(
      ({ level }) => countLossesBy("scare", level) === 0,
    );

    expect(withLion).not.toEqual([]);
    expect(tame).toEqual([]);
  });

  test("never have a raccoon that no trip leaves alone with the food", () => {
    const withRaccoon = levels.filter(({ level }) =>
      LEVELS[level].items.includes("raccoon"),
    );
    const honest = withRaccoon.filter(
      ({ level }) => countLossesBy("theft", level) === 0,
    );

    expect(withRaccoon).not.toEqual([]);
    expect(honest).toEqual([]);
  });

  /* With a bystander in its place, each takes more trips or brings more back. */
  test("never have a kangaroo whose pouch makes no difference", () => {
    const withKangaroo = LEVELS.filter(({ items }) =>
      items.includes("kangaroo"),
    );
    const idle = withKangaroo.filter((level) => {
      const bystander = BYSTANDERS.find(
        (kind) =>
          !level.items.includes(kind) &&
          pairsOf(kind).every(
            ({ eater, prey }) =>
              !level.items.includes(eater) && !level.items.includes(prey),
          ),
      );
      if (!bystander) throw new Error(`Nobody to take part in "${level.id}"`);

      const replace = (kind: ItemKind) =>
        kind === "kangaroo" ? bystander : kind;
      const without = analyse({
        seats: level.seats,
        items: level.items.map(replace),
        startAcross: level.startAcross?.map(replace),
        startHome: level.startHome?.map(replace),
      });

      return (
        without?.minTrips === level.minTrips &&
        without.broughtBack === level.minBroughtBack
      );
    });

    expect(withKangaroo).not.toEqual([]);
    expect(idle).toEqual([]);
  });

  /* A hen eats corn too, and with no fox or kangaroo there that is all it does. */
  test("never have a budgie whose flight makes no difference", () => {
    const withBudgie = LEVELS.filter(({ items }) => items.includes("budgie"));
    const replace = (kind: ItemKind) => (kind === "budgie" ? "hen" : kind);
    const idle = withBudgie.filter((level) => {
      const without = analyse({
        seats: level.seats,
        items: level.items.map(replace),
        startAcross: level.startAcross?.map(replace),
        startHome: level.startHome?.map(replace),
      });

      return (
        without?.minTrips === level.minTrips &&
        without.broughtBack === level.minBroughtBack
      );
    });

    expect(withBudgie).not.toEqual([]);
    expect(idle).toEqual([]);
  });

  /* Sailing the same items back doesn't undo a trip that someone flew on. */
  test("never leave the player stuck after the budgie flew", () => {
    const withBudgie = levels.filter(({ level }) =>
      LEVELS[level].items.some(fliesAcross),
    );
    const stuck = withBudgie.filter(({ level }) => hasDeadEnd(level));

    expect(withBudgie).not.toEqual([]);
    expect(stuck).toEqual([]);
  });

  test("never have someone at home already who needn't help", () => {
    const withHelp = levels.filter(({ level }) => LEVELS[level].startHome);
    const idle = withHelp.filter(
      ({ level }) => minTripsWithoutHelp(level) <= LEVELS[level].minTrips,
    );

    expect(withHelp).not.toEqual([]);
    expect(idle).toEqual([]);
  });

  test("never have a sparrow that solves it without a ride", () => {
    const withSparrow = levels.filter(({ level }) =>
      LEVELS[level].items.includes("sparrow"),
    );
    const onFoot = withSparrow.filter(
      ({ level }) =>
        !analyse(LEVELS[level])?.solution.some((load) =>
          rideOf(LEVELS[level], load),
        ),
    );

    expect(withSparrow).not.toEqual([]);
    expect(onFoot).toEqual([]);
  });

  // Of the animals, only the sheep and the goat eat cabbage, and corn would add a sign (0005).
  test("have cabbage only with a sheep or a goat, and without corn or birds", () => {
    const withCabbage = LEVELS.filter(({ items }) => items.includes("cabbage"));
    const odd = withCabbage.filter(
      ({ items }) =>
        !items.some((kind) => ["sheep", "goat"].includes(kind)) ||
        items.some((kind) =>
          ["corn", "hen", "goose", "rooster", "sparrow", "raccoon"].includes(
            kind,
          ),
        ),
    );

    expect(withCabbage).not.toEqual([]);
    expect(odd).toEqual([]);
  });

  // It may stand in for the second of two sheep (0005).
  test("have a goat, and beside a sheep only one of each", () => {
    const countOf = (kind: ItemKind, items: readonly ItemKind[]) =>
      items.filter((item) => item === kind).length;
    const withGoat = LEVELS.filter(({ items }) => items.includes("goat"));
    const withBoth = withGoat.filter(({ items }) => items.includes("sheep"));
    const crowded = withBoth.filter(
      ({ items }) => countOf("sheep", items) + countOf("goat", items) > 2,
    );

    expect(withGoat).not.toEqual([]);
    expect(withBoth).not.toEqual([]);
    expect(crowded).toEqual([]);
  });

  test("carry the score they were measured at", () => {
    const stored = LEVELS.map(({ id, score }) => `${id}: ${score.toFixed(1)}`);
    const measured = LEVELS.map(
      ({ id }, level) => `${id}: ${scores[level].toFixed(1)}`,
    );

    expect(stored).toEqual(measured);
  });

  test("share a shape at most four times, and never two in a row", () => {
    const crowded = LEVELS.filter(
      (_, level) =>
        shapes.filter((shape) => shape === shapes[level]).length > 4,
    );
    const inARow = LEVELS.filter(
      (_, level) => level > 0 && shapes[level] === shapes[level - 1],
    );

    expect(crowded).toEqual([]);
    expect(inARow).toEqual([]);
  });

  test("get harder: none is easier than the one eight before it", () => {
    const easier = LEVELS.filter(
      (_, level) => level >= 8 && scores[level] < scores[level - 8],
    );

    expect(easier).toEqual([]);
  });

  test("dip at most one point below the hardest so far", () => {
    const deepDips = LEVELS.filter(
      (_, level) => scores[level] < Math.max(...scores.slice(0, level + 1)) - 1,
    );

    expect(deepDips).toEqual([]);
  });

  // One surprise in a short row of forced trips is fun, a long row is work (0005).
  test("with nothing to choose have at most seven trips", () => {
    const forced = analyses.filter(({ forcedShare }) => forcedShare === 1);

    expect(forced.filter(({ minTrips }) => minTrips > 7)).toEqual([]);
  });

  test("with little to choose are rare: at most one in any ten", () => {
    const narrow = levels.filter(
      ({ level }) =>
        analyses[level].minTrips >= 7 && analyses[level].forcedShare >= 0.7,
    );
    const crowded = narrow.filter(
      ({ level }, index) => index > 0 && level - narrow[index - 1].level < 10,
    );

    expect(narrow).not.toEqual([]);
    expect(crowded).toEqual([]);
  });

  test("are never too hard", () => {
    expect(LEVELS.filter((_, level) => scores[level] > 16)).toEqual([]);
  });
});

/* Failing after a level changed? Run: pnpm test:run analysis -u */
test("docs/river-crossing/levels.md is up to date", async () => {
  await expect(levelsDoc()).toMatchFileSnapshot(
    "../../../../docs/river-crossing/levels.md",
  );
});
