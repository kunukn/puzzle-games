import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { isChase, isCompany } from "./cast";
import { LEVELS, minAgeOf, SWAP_LESSON_LEVEL } from "./levels";
import {
  drawLineUp,
  findEaten,
  findLoss,
  isEveryoneHome,
  isHomeShore,
  itemsStartingAcross,
  pairsOnLevel,
  seatsTaken,
  starsFor,
  whyStuck,
  type Win,
} from "./logic";

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

/* The lowest score each age is given to: the steps in 0005. */
test("the recommended age goes up with the score", () => {
  const scoresByAge = new Map<number, number[]>();
  for (const [level, { score }] of LEVELS.entries()) {
    const age = minAgeOf(level);
    scoresByAge.set(age, [...(scoresByAge.get(age) ?? []), score]);
  }

  const steps = [...scoresByAge]
    .map(([age, scores]) => ({ age, from: Math.floor(Math.min(...scores)) }))
    .sort((a, b) => a.age - b.age);

  expect(steps).toEqual([
    { age: 5, from: 1 },
    { age: 6, from: 4 },
    { age: 8, from: 5 },
    { age: 10, from: 7 },
    { age: 12, from: 9 },
  ]);
});

/*
 * Breadth-first search over every position (who has crossed, which side the
 * boat is on): the fewest trips that solve a level and the fewest items taken
 * away from home in that many, or null if nothing solves it.
 */
function solve(level: number): Win | null {
  const { items, seats } = LEVELS[level];
  const all = [...items.keys()];
  const everyone = 2 ** items.length - 1;
  const has = (set: number, item: number) => ((set >> item) & 1) === 1;
  const crossed = itemsStartingAcross(level).reduce(
    (set, item) => set | (1 << item),
    0,
  );
  const seen = new Set([`${crossed}:start`]);
  let positions = [{ crossed, isAtStart: true, broughtBack: 0 }];

  for (let trips = 0; positions.length > 0; trips++) {
    const solved = positions.find(({ crossed }) =>
      isEveryoneHome(
        level,
        all.filter((item) => has(crossed, item)),
      ),
    );
    if (solved) return { trips, broughtBack: solved.broughtBack };

    const next = new Map<string, (typeof positions)[number]>();
    for (const { crossed, isAtStart, broughtBack } of positions) {
      const here = isAtStart ? everyone & ~crossed : crossed;

      for (let load = 0; load <= everyone; load++) {
        if ((load & ~here) !== 0) continue;

        const aboard = all.filter((item) => has(load, item));
        const left = all.filter((item) => has(here & ~load, item));
        if (seatsTaken(level, aboard) > seats) continue;
        if (whyStuck(level, aboard) || findLoss(level, left)) continue;

        const position = {
          crossed: crossed ^ load,
          isAtStart: !isAtStart,
          broughtBack:
            broughtBack +
            aboard.filter((item) =>
              isHomeShore(level, item, isAtStart ? "start" : "goal"),
            ).length,
        };
        const key = `${position.crossed}:${position.isAtStart ? "start" : "goal"}`;
        if (seen.has(key)) continue;

        const known = next.get(key);
        if (known && known.broughtBack <= position.broughtBack) continue;

        next.set(key, position);
      }
    }
    for (const key of next.keys()) seen.add(key);
    positions = [...next.values()];
  }

  return null;
}

describe.each(levels)("level $level ($id)", ({ level }) => {
  test("can be solved, in minTrips with minBroughtBack at best", () => {
    const { minTrips, minBroughtBack } = LEVELS[level];

    expect(solve(level)).toEqual({
      trips: minTrips,
      broughtBack: minBroughtBack,
    });
  });
});

test("any kind can stand first or last in line", () => {
  const level = LEVELS.findIndex(({ id }) => id === "second-seat");
  const { items } = LEVELS[level];
  const first = new Set<string>();
  const last = new Set<string>();

  for (const seed of SEEDS) {
    const inLine = drawLineUp(level, seededRandomInt(seed)).map(
      (item) => items[item],
    );
    first.add(inLine[0]);
    last.add(inLine[inLine.length - 1]);
  }

  expect(first).toEqual(new Set(items));
  expect(last).toEqual(new Set(items));
});

test("level ids are unique, since progress is saved under them", () => {
  expect(new Set(LEVELS.map(({ id }) => id)).size).toBe(LEVELS.length);
});

describe("levels where the two sides trade places", () => {
  const trading = levels.filter(({ level }) => LEVELS[level].startAcross);

  test("there are some, and the rest start on one shore", () => {
    const together = levels.filter(({ level }) => !LEVELS[level].startAcross);

    expect(trading).not.toEqual([]);
    expect(
      together.filter(({ level }) => itemsStartingAcross(level).length > 0),
    ).toEqual([]);
  });

  test("a kind is on one side only, with someone on each", () => {
    const lopsided = trading.filter(({ level }) => {
      const { items, startAcross = [] } = LEVELS[level];
      const isMissing = startAcross.some((kind) => !items.includes(kind));

      return (
        isMissing || itemsStartingAcross(level).length % items.length === 0
      );
    });

    expect(lopsided).toEqual([]);
  });

  test("nobody is in trouble before the first trip", () => {
    const unsafe = trading.filter(({ level }) =>
      findLoss(level, itemsStartingAcross(level)),
    );

    expect(unsafe).toEqual([]);
  });

  test("the arrow is for one item, always on the left", () => {
    const across = itemsStartingAcross(SWAP_LESSON_LEVEL);
    const firsts = Array.from(
      { length: 50 },
      () => drawLineUp(SWAP_LESSON_LEVEL)[0],
    );

    expect(across).toHaveLength(1);
    expect(new Set(firsts)).toEqual(new Set(across));
  });

  test("everyone is home only once both sides have crossed", () => {
    const level = LEVELS.findIndex(({ id }) => id === "trade-classic");
    const [wolf, sheep, corn] = LEVELS[level].items.keys();

    expect(itemsStartingAcross(level)).toEqual([sheep]);
    expect(isEveryoneHome(level, [sheep])).toBe(false);
    expect(isEveryoneHome(level, [wolf, sheep, corn])).toBe(false);
    expect(isEveryoneHome(level, [])).toBe(false);
    expect(isEveryoneHome(level, [wolf, corn])).toBe(true);
  });
});

test("only the wolf with the goat, and the goat with the cabbage, are unsafe", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");
  const [wolf, goat, cabbage] = [0, 1, 2];

  expect(findEaten(classic, [wolf, goat])).toMatchObject({
    eater: wolf,
    prey: goat,
  });
  expect(findEaten(classic, [cabbage, goat])).toMatchObject({
    eater: goat,
    prey: cabbage,
  });
  expect(findEaten(classic, [wolf, cabbage])).toBeNull();
  expect(findEaten(classic, [goat])).toBeNull();
});

test("a dog on the same shore keeps the wolf from the sheep, nothing else", () => {
  const farm = LEVELS.findIndex(({ id }) => id === "farm-dog");
  const [wolf, sheep, corn, , dog, cat] = LEVELS[farm].items.keys();

  expect(findEaten(farm, [wolf, sheep])).toMatchObject({
    eater: wolf,
    prey: sheep,
  });
  expect(findEaten(farm, [wolf, sheep, dog])).toBeNull();
  expect(findEaten(farm, [sheep, corn, dog])).toMatchObject({
    eater: sheep,
    prey: corn,
  });
  expect(findEaten(farm, [wolf, sheep, dog, cat])).toMatchObject({
    eater: dog,
    prey: cat,
  });
});

test("a fox takes a goose on its own, but not one of two", () => {
  const level = LEVELS.findIndex(({ id }) => id === "geese-corn-cow");
  const [corn, fox, , , , goose, otherGoose] = LEVELS[level].items.keys();

  expect(findEaten(level, [fox, goose])).toMatchObject({
    eater: fox,
    prey: goose,
  });
  expect(findEaten(level, [fox, otherGoose])).toMatchObject({
    prey: otherGoose,
  });
  expect(findEaten(level, [fox, goose, otherGoose])).toBeNull();
  expect(findEaten(level, [goose])).toBeNull();
  expect(findEaten(level, [corn, goose, otherGoose])).toMatchObject({
    eater: goose,
    prey: corn,
  });
});

test("geese come in pairs or more, with a fox and without the dog", () => {
  const withGoose = LEVELS.filter(({ items }) => items.includes("goose"));
  const odd = withGoose.filter(
    ({ items }) =>
      items.filter((kind) => kind === "goose").length < 2 ||
      !items.includes("fox") ||
      items.includes("dog"),
  );

  expect(withGoose).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("two roosters left together quarrel, one bothers only the corn", () => {
  const level = LEVELS.findIndex(({ id }) => id === "hen-and-roosters");
  const [corn, hen, rooster, otherRooster] = LEVELS[level].items.keys();

  expect(findEaten(level, [hen, rooster, otherRooster])).toMatchObject({
    eater: rooster,
    prey: otherRooster,
  });
  expect(findEaten(level, [hen, rooster])).toBeNull();
  expect(findEaten(level, [corn, otherRooster])).toMatchObject({
    eater: otherRooster,
    prey: corn,
  });
});

test("roosters come in twos, without the fox a child would fear for them", () => {
  const withRooster = LEVELS.filter(({ items }) => items.includes("rooster"));
  const odd = withRooster.filter(
    ({ items }) =>
      items.filter((kind) => kind === "rooster").length !== 2 ||
      items.includes("fox"),
  );

  expect(withRooster).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("the elephant runs from the mouse, and from nobody else", () => {
  const level = LEVELS.findIndex(({ id }) => id === "dog-cat-elephant");
  const [dog, cat, mouse, elephant] = LEVELS[level].items.keys();
  const eaten = findEaten(level, [elephant, mouse]);

  expect(eaten).toMatchObject({ eater: mouse, prey: elephant });
  expect(eaten && isChase(eaten.pair)).toBe(true);
  expect(findEaten(level, [dog, elephant])).toBeNull();
  expect(findEaten(level, [cat, elephant])).toBeNull();
});

test("an elephant comes alone, with a mouse or a lion, or it would be a cow", () => {
  const withElephant = LEVELS.filter(({ items }) => items.includes("elephant"));
  const odd = withElephant.filter(
    ({ items }) =>
      items.filter((kind) => kind === "elephant").length > 1 ||
      !(items.includes("mouse") || items.includes("lion")),
  );

  expect(withElephant).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("the owl flies off from two other animals, but not from food", () => {
  const level = LEVELS.findIndex(({ id }) => id === "corn-hens-owl-two-seats");
  const [corn, otherCorn, hen, otherHen, owl] = LEVELS[level].items.keys();

  expect(findLoss(level, [owl, hen, otherHen])).toEqual({
    type: "crowd",
    culprit: owl,
  });
  expect(findLoss(level, [owl, hen])).toBeNull();
  expect(findLoss(level, [owl, corn, otherCorn])).toBeNull();
  // Without the owl, two hens are only two hens.
  expect(findLoss(level, [hen, otherHen])).toBeNull();
  expect(findLoss(level, [owl, hen, corn])).toMatchObject({
    type: "pair",
    eater: hen,
    prey: corn,
  });
});

test("an owl comes alone, without a mouse or a chick a child would fear for", () => {
  const withOwl = LEVELS.filter(({ items }) => items.includes("owl"));
  const odd = withOwl.filter(
    ({ items }) =>
      items.filter((kind) => kind === "owl").length > 1 ||
      items.includes("mouse") ||
      items.includes("chick"),
  );

  expect(withOwl).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("the lion scares off every animal left with it, but no food", () => {
  const level = LEVELS.findIndex(({ id }) => id === "lion-and-owl");
  const [sheep, corn, , owl, lion] = LEVELS[level].items.keys();

  // The sheep runs before it can eat the corn.
  expect(findLoss(level, [sheep, corn, owl, lion])).toEqual({
    type: "scare",
    culprit: lion,
    scared: [sheep, owl],
  });
  expect(findLoss(level, [corn, lion])).toBeNull();
  expect(findLoss(level, [lion])).toBeNull();
});

test("an elephant on the same shore keeps the lion calm, and nobody else", () => {
  const level = LEVELS.findIndex(({ id }) => id === "lion-loop");
  const [cat, mouse, elephant, lion] = LEVELS[level].items.keys();

  expect(findLoss(level, [cat, elephant, lion])).toBeNull();
  expect(findLoss(level, [cat, mouse, lion])).toMatchObject({ type: "scare" });
  // The mouse still scares the elephant.
  expect(findLoss(level, [mouse, elephant, lion])).toMatchObject({
    type: "pair",
    eater: mouse,
    prey: elephant,
  });
});

test("a lion comes alone", () => {
  const withLion = LEVELS.filter(({ items }) => items.includes("lion"));

  expect(withLion).not.toEqual([]);
  expect(
    withLion.filter(
      ({ items }) => items.filter((kind) => kind === "lion").length > 1,
    ),
  ).toEqual([]);
});

test("the sparrow rides on the cow in the boat, and takes a seat without it", () => {
  const level = LEVELS.findIndex(({ id }) => id === "sparrow-cat-cow");
  const [cat, cow, sparrow] = LEVELS[level].items.keys();

  expect(seatsTaken(level, [cow])).toBe(2);
  expect(seatsTaken(level, [cow, sparrow])).toBe(2);
  expect(seatsTaken(level, [sparrow, cow])).toBe(2);
  expect(seatsTaken(level, [sparrow])).toBe(1);
  expect(seatsTaken(level, [cat, sparrow])).toBe(2);
});

test("the sparrow eats corn, and the cow doesn't keep the cat from it", () => {
  const level = LEVELS.findIndex(({ id }) => id === "sparrow-corn-lion");
  const [corn, cat, cow, , sparrow] = LEVELS[level].items.keys();

  expect(findEaten(level, [corn, cow, sparrow])).toMatchObject({
    eater: sparrow,
    prey: corn,
  });
  expect(findEaten(level, [cat, cow, sparrow])).toMatchObject({
    eater: cat,
    prey: sparrow,
  });
  expect(findEaten(level, [cow, sparrow])).toBeNull();
});

test("a sparrow comes alone, with one to ride on and nobody who would eat it", () => {
  const withSparrow = LEVELS.filter(({ items }) => items.includes("sparrow"));
  const odd = withSparrow.filter(
    ({ items }) =>
      items.filter((kind) => kind === "sparrow").length > 1 ||
      // One kind to ride on, so that the sign in the rules shows the right one.
      items.includes("cow") === items.includes("elephant") ||
      // A child would expect these to eat it.
      items.includes("fox") ||
      items.includes("owl"),
  );

  expect(withSparrow).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("the cat eats a chick left with it, who may be alone ashore", () => {
  const level = LEVELS.findIndex(({ id }) => id === "dog-cat-chick");
  const [, , , cat, chick] = LEVELS[level].items.keys();

  expect(findEaten(level, [cat, chick])).toMatchObject({
    eater: cat,
    prey: chick,
  });
  expect(findEaten(level, [chick])).toBeNull();
});

test("the skunk shuns animals and the chick needs one, so never together", () => {
  const level = LEVELS.findIndex(({ id }) => id === "skunk-and-chick");
  const [cat, mouse, chick, skunk] = LEVELS[level].items.keys();

  expect(whyStuck(level, [])).toBeNull();
  expect(whyStuck(level, [skunk])).toBeNull();
  expect(whyStuck(level, [skunk, cat])).toBe("crowded");
  expect(whyStuck(level, [chick])).toBe("lonely");
  expect(whyStuck(level, [chick, mouse])).toBeNull();
  expect(whyStuck(level, [chick, skunk])).toBe("crowded");
});

test("an animal is company for the chick, but food is not", () => {
  const level = LEVELS.findIndex(({ id }) => id === "hens-dog-chick-cow");
  const { items } = LEVELS[level];
  const [corn, cheese, hen, cat, chick] = (
    ["corn", "cheese", "hen", "cat", "chick"] as const
  ).map((kind) => items.indexOf(kind));

  expect(whyStuck(level, [chick, corn])).toBe("lonely");
  expect(whyStuck(level, [cheese, chick])).toBe("lonely");
  expect(whyStuck(level, [chick, corn, cheese])).toBe("lonely");
  expect(whyStuck(level, [chick, hen])).toBeNull();
  // Even the one who would eat it ashore.
  expect(whyStuck(level, [chick, cat])).toBeNull();
  expect(whyStuck(level, [chick, corn, hen])).toBeNull();
  // Without a chick, food may sail on its own.
  expect(whyStuck(level, [corn, cheese])).toBeNull();
});

test("food only comes with someone who eats it, or with a chick", () => {
  const withLooseFood = LEVELS.filter(
    ({ items }, level) =>
      !items.includes("chick") &&
      items.some(
        (kind) =>
          !isCompany(kind) &&
          !pairsOnLevel(level).some(({ prey }) => prey === kind),
      ),
  );

  expect(withLooseFood).toEqual([]);
});

test("the skunk minds the animals beside it, but not the food", () => {
  const level = LEVELS.findIndex(({ id }) => id === "skunk-cheese-cow");
  const { items } = LEVELS[level];
  const [mouse, cheese, skunk] = (["mouse", "cheese", "skunk"] as const).map(
    (kind) => items.indexOf(kind),
  );

  expect(whyStuck(level, [skunk, cheese])).toBeNull();
  expect(whyStuck(level, [skunk, mouse])).toBe("crowded");
  // The food doesn't make up for the animal.
  expect(whyStuck(level, [skunk, cheese, mouse])).toBe("crowded");
});

test("the donkey needs food beside it, and no animal makes up for it", () => {
  const level = LEVELS.findIndex(({ id }) => id === "donkeys-and-roosters");
  const [corn, rooster, , donkey, otherDonkey] = LEVELS[level].items.keys();

  expect(whyStuck(level, [donkey])).toBe("hungry");
  expect(whyStuck(level, [donkey, rooster, otherDonkey])).toBe("hungry");
  expect(whyStuck(level, [donkey, corn])).toBeNull();
  // One corn is enough for both.
  expect(whyStuck(level, [donkey, otherDonkey, corn])).toBeNull();
  expect(whyStuck(level, [rooster])).toBeNull();

  // Ashore it is the other way around.
  expect(findEaten(level, [donkey, corn])).toMatchObject({
    eater: donkey,
    prey: corn,
  });
  expect(findEaten(level, [donkey, otherDonkey])).toBeNull();
});

// The seat shows corn, and a chick has a wish of its own (0005).
test("a donkey comes with corn, and without other food or a chick", () => {
  const withDonkey = LEVELS.filter(({ items }) => items.includes("donkey"));

  expect(withDonkey).not.toEqual([]);
  expect(
    withDonkey.filter(
      ({ items }) =>
        !items.includes("corn") ||
        items.some((kind) => ["cheese", "cabbage", "chick"].includes(kind)),
    ),
  ).toEqual([]);
});

test("the raccoon takes the food only while no other animal sees it", () => {
  const level = LEVELS.findIndex(({ id }) => id === "raccoon-and-hens");
  const [corn, cheese, hen, , raccoon] = LEVELS[level].items.keys();

  expect(findEaten(level, [raccoon, corn])).toMatchObject({
    eater: raccoon,
    prey: corn,
  });
  // Food sees nothing.
  expect(findEaten(level, [raccoon, corn, cheese])).not.toBeNull();
  expect(findEaten(level, [raccoon, cheese, hen])).toBeNull();
  // Whoever watches still eats what it likes.
  expect(findEaten(level, [raccoon, corn, hen])).toMatchObject({
    eater: hen,
    prey: corn,
  });
});

// Would thieves watch each other, or an owl with its eyes shut (0005)?
test("a raccoon comes alone, and without an owl, a chick or cabbage", () => {
  const withRaccoon = LEVELS.filter(({ items }) => items.includes("raccoon"));

  expect(withRaccoon).not.toEqual([]);
  expect(
    withRaccoon.filter(
      ({ items }) =>
        items.filter((kind) => kind === "raccoon").length > 1 ||
        items.some((kind) => ["owl", "chick", "cabbage"].includes(kind)),
    ),
  ).toEqual([]);
});

test("a skunk only comes where its rule matters, and never two", () => {
  const withSkunk = LEVELS.filter(({ items }) => items.includes("skunk"));

  expect(withSkunk.filter(({ seats }) => seats === 1)).toEqual([]);
  expect(
    withSkunk.filter(
      ({ items }) => items.filter((kind) => kind === "skunk").length > 1,
    ),
  ).toEqual([]);
});

test("stars drop as trips are wasted, but a win always earns one", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");

  expect(
    [7, 9, 11, 41].map((trips) => starsFor(classic, { trips, broughtBack: 1 })),
  ).toEqual([3, 2, 1, 1]);
});

test("needless ferrying in the fewest trips costs the third star, and no more", () => {
  const chain = LEVELS.findIndex(({ id }) => id === "chain-three-seats");

  expect(
    [0, 1, 2].map((broughtBack) => starsFor(chain, { trips: 3, broughtBack })),
  ).toEqual([3, 2, 2]);
});

test("with trips to spare, one needless ferrying still earns two stars", () => {
  const chain = LEVELS.findIndex(({ id }) => id === "chain-three-seats");

  expect(
    [0, 1, 2].map((broughtBack) => starsFor(chain, { trips: 5, broughtBack })),
  ).toEqual([2, 2, 1]);
});
