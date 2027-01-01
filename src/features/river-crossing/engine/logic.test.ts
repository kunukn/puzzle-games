import { seededRandomInt } from "@/features/game-shell/seededRandom";
import {
  isChase,
  isCompany,
  isSmall,
  sendsAcross,
  type ItemKind,
} from "./cast";
import { LEVELS, minAgeOf } from "./levels";
import {
  drawLineUp,
  findEaten,
  findLoss,
  flyersFrom,
  hideOf,
  isEveryoneHome,
  isHomeShore,
  isTradingPlaces,
  itemsStartingAcross,
  seatsTaken,
  starsFor,
  whyStuck,
  type Puzzle,
  type Win,
} from "./logic";
import { pairsIn } from "./rules";

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

const levels = LEVELS.map((level, index) => ({
  id: level.id,
  number: index + 1,
  level,
}));

/* The lowest score each age is given to: the steps in 0005. */
test("the recommended age goes up with the score", () => {
  const scoresByAge = new Map<number, number[]>();
  for (const { score } of LEVELS) {
    const age = minAgeOf(score);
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
 * boat is on): the fewest trips that solve a level, and the fewest items taken
 * away from home and the fewest carried in that many, each by itself. Null if
 * nothing solves it.
 */
function solve(puzzle: Puzzle): Required<Win> | null {
  const { items, seats } = puzzle;
  const all = [...items.keys()];
  const everyone = 2 ** items.length - 1;
  const has = (set: number, item: number) => ((set >> item) & 1) === 1;
  const crossed = itemsStartingAcross(puzzle).reduce(
    (set, item) => set | (1 << item),
    0,
  );
  const seen = new Set([`${crossed}:start`]);
  let positions = [{ crossed, isAtStart: true, broughtBack: 0, carried: 0 }];

  for (let trips = 0; positions.length > 0; trips++) {
    const solved = positions.find(({ crossed }) =>
      isEveryoneHome(
        puzzle,
        all.filter((item) => has(crossed, item)),
      ),
    );
    if (solved) {
      const { broughtBack, carried } = solved;

      return { trips, broughtBack, carried };
    }

    const next = new Map<string, (typeof positions)[number]>();
    for (const { crossed, isAtStart, broughtBack, carried } of positions) {
      const here = isAtStart ? everyone & ~crossed : crossed;

      for (let load = 0; load <= everyone; load++) {
        if ((load & ~here) !== 0) continue;

        const aboard = all.filter((item) => has(load, item));
        const left = all.filter((item) => has(here & ~load, item));
        if (seatsTaken(puzzle, aboard) > seats) continue;
        if (whyStuck(puzzle, aboard) || findLoss(puzzle, left)) continue;

        const flown = flyersFrom(puzzle, left).reduce(
          (set, item) => set | (1 << item),
          0,
        );
        const position = {
          crossed: crossed ^ load ^ flown,
          isAtStart: !isAtStart,
          broughtBack:
            broughtBack +
            aboard.filter((item) =>
              isHomeShore(puzzle, item, isAtStart ? "start" : "goal"),
            ).length,
          carried: carried + aboard.length,
        };
        const key = `${position.crossed}:${position.isAtStart ? "start" : "goal"}`;
        if (seen.has(key)) continue;

        const known = next.get(key);
        next.set(key, {
          ...position,
          broughtBack: Math.min(
            position.broughtBack,
            known?.broughtBack ?? Infinity,
          ),
          carried: Math.min(position.carried, known?.carried ?? Infinity),
        });
      }
    }
    for (const key of next.keys()) seen.add(key);
    positions = [...next.values()];
  }

  return null;
}

describe.each(levels)("level $number ($id)", ({ level }) => {
  test("can be solved, in minTrips with minBroughtBack and minCarried at best", () => {
    const { minTrips, minBroughtBack, minCarried } = level;

    expect(solve(level)).toEqual({
      trips: minTrips,
      broughtBack: minBroughtBack,
      carried: minCarried,
    });
  });
});

test("any kind can stand first or last in line", () => {
  const items: Puzzle["items"] = ["fox", "hen", "corn", "corn", "cow"];
  const first = new Set<string>();
  const last = new Set<string>();

  for (const seed of SEEDS) {
    const inLine = drawLineUp({ items }, seededRandomInt(seed)).map(
      (item) => items[item],
    );
    first.add(inLine[0]);
    last.add(inLine[inLine.length - 1]);
  }

  expect(first).toEqual(new Set(items));
  expect(last).toEqual(new Set(items));
});

test("whoever has to be first in line is", () => {
  const items: Puzzle["items"] = ["fox", "hen", "corn", "cow"];
  const firsts = SEEDS.map(
    (seed) => items[drawLineUp({ items }, seededRandomInt(seed), ["corn"])[0]],
  );

  expect(new Set(firsts)).toEqual(new Set(["corn"]));
});

test("level ids are unique, since progress is saved under them", () => {
  expect(new Set(LEVELS.map(({ id }) => id)).size).toBe(LEVELS.length);
});

describe("levels where the two sides trade places", () => {
  const trading = LEVELS.filter(({ startAcross }) => startAcross);

  test("there are some, and the rest start on one shore", () => {
    const together = LEVELS.filter(
      ({ startAcross, startHome }) => !startAcross && !startHome,
    );

    expect(trading).not.toEqual([]);
    expect(
      together.filter((level) => itemsStartingAcross(level).length > 0),
    ).toEqual([]);
  });

  test("a kind is on one side only, with someone on each", () => {
    const lopsided = trading.filter((level) => {
      const { items, startAcross = [] } = level;
      const isMissing = startAcross.some((kind) => !items.includes(kind));

      return (
        isMissing || itemsStartingAcross(level).length % items.length === 0
      );
    });

    expect(lopsided).toEqual([]);
  });

  test("nobody is in trouble before the first trip", () => {
    const unsafe = trading.filter((level) =>
      findLoss(level, itemsStartingAcross(level)),
    );

    expect(unsafe).toEqual([]);
  });

  test("everyone is home only once both sides have crossed", () => {
    const puzzle: Puzzle = {
      seats: 1,
      items: ["wolf", "sheep", "corn"],
      startAcross: ["sheep"],
    };
    const [wolf, sheep, corn] = puzzle.items.keys();

    expect(itemsStartingAcross(puzzle)).toEqual([sheep]);
    expect(isEveryoneHome(puzzle, [sheep])).toBe(false);
    expect(isEveryoneHome(puzzle, [wolf, sheep, corn])).toBe(false);
    expect(isEveryoneHome(puzzle, [])).toBe(false);
    expect(isEveryoneHome(puzzle, [wolf, corn])).toBe(true);
  });
});

describe("levels where someone is home already", () => {
  const helped = LEVELS.filter(({ startHome }) => startHome);

  test("there are some, and there the two sides never trade places", () => {
    expect(helped).not.toEqual([]);
    expect(helped.filter(({ startAcross }) => startAcross)).toEqual([]);
  });

  test("a kind is on one side only, with someone on each", () => {
    const lopsided = helped.filter((level) => {
      const { items, startHome = [] } = level;
      const isMissing = startHome.some((kind) => !items.includes(kind));

      return (
        isMissing || itemsStartingAcross(level).length % items.length === 0
      );
    });

    expect(lopsided).toEqual([]);
  });

  test("nobody is in trouble or flies off before the first trip", () => {
    const unsafe = helped.filter((level) => {
      const across = itemsStartingAcross(level);

      return findLoss(level, across) || flyersFrom(level, across).length > 0;
    });

    expect(unsafe).toEqual([]);
  });

  test("who starts at home counts as home, until it is fetched", () => {
    const puzzle: Puzzle = {
      seats: 1,
      items: ["cat", "budgie", "budgie"],
      startHome: ["cat"],
    };
    const [cat, budgie, otherBudgie] = puzzle.items.keys();

    expect(itemsStartingAcross(puzzle)).toEqual([cat]);
    expect(isHomeShore(puzzle, cat, "goal")).toBe(true);
    expect(isHomeShore(puzzle, cat, "start")).toBe(false);
    expect(isTradingPlaces(puzzle)).toBe(false);
    expect(isEveryoneHome(puzzle, [budgie, otherBudgie])).toBe(false);
    expect(isEveryoneHome(puzzle, [cat, budgie, otherBudgie])).toBe(true);
  });
});

/* Anyone at all: a rule is about who is there, on a level or not. */
function groupOf(...items: ItemKind[]) {
  return { items };
}

test("only the wolf with the goat, and the goat with the cabbage, are unsafe", () => {
  const group = groupOf("wolf", "goat", "cabbage");
  const [wolf, goat, cabbage] = group.items.keys();

  expect(findEaten(group, [wolf, goat])).toMatchObject({
    eater: wolf,
    prey: goat,
  });
  expect(findEaten(group, [cabbage, goat])).toMatchObject({
    eater: goat,
    prey: cabbage,
  });
  expect(findEaten(group, [wolf, cabbage])).toBeNull();
  expect(findEaten(group, [goat])).toBeNull();
});

test("a dog on the same shore keeps the wolf from the sheep, nothing else", () => {
  const group = groupOf("wolf", "sheep", "corn", "dog", "cat");
  const [wolf, sheep, corn, dog, cat] = group.items.keys();

  expect(findEaten(group, [wolf, sheep])).toMatchObject({
    eater: wolf,
    prey: sheep,
  });
  expect(findEaten(group, [wolf, sheep, dog])).toBeNull();
  expect(findEaten(group, [sheep, corn, dog])).toMatchObject({
    eater: sheep,
    prey: corn,
  });
  expect(findEaten(group, [wolf, sheep, dog, cat])).toMatchObject({
    eater: dog,
    prey: cat,
  });
});

test("a fox takes a goose on its own, but not one of two", () => {
  const group = groupOf("corn", "fox", "goose", "goose");
  const [corn, fox, goose, otherGoose] = group.items.keys();

  expect(findEaten(group, [fox, goose])).toMatchObject({
    eater: fox,
    prey: goose,
  });
  expect(findEaten(group, [fox, otherGoose])).toMatchObject({
    prey: otherGoose,
  });
  expect(findEaten(group, [fox, goose, otherGoose])).toBeNull();
  expect(findEaten(group, [goose])).toBeNull();
  expect(findEaten(group, [corn, goose, otherGoose])).toMatchObject({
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
  const group = groupOf("corn", "hen", "rooster", "rooster");
  const [corn, hen, rooster, otherRooster] = group.items.keys();

  expect(findEaten(group, [hen, rooster, otherRooster])).toMatchObject({
    eater: rooster,
    prey: otherRooster,
  });
  expect(findEaten(group, [hen, rooster])).toBeNull();
  expect(findEaten(group, [corn, otherRooster])).toMatchObject({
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
  const group = groupOf("dog", "cat", "mouse", "elephant");
  const [dog, cat, mouse, elephant] = group.items.keys();
  const eaten = findEaten(group, [elephant, mouse]);

  expect(eaten).toMatchObject({ eater: mouse, prey: elephant });
  expect(eaten && isChase(eaten.pair)).toBe(true);
  expect(findEaten(group, [dog, elephant])).toBeNull();
  expect(findEaten(group, [cat, elephant])).toBeNull();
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
  const group = groupOf("corn", "corn", "hen", "hen", "owl");
  const [corn, otherCorn, hen, otherHen, owl] = group.items.keys();

  expect(findLoss(group, [owl, hen, otherHen])).toEqual({
    type: "crowd",
    culprit: owl,
  });
  expect(findLoss(group, [owl, hen])).toBeNull();
  expect(findLoss(group, [owl, corn, otherCorn])).toBeNull();
  // Without the owl, two hens are only two hens.
  expect(findLoss(group, [hen, otherHen])).toBeNull();
  expect(findLoss(group, [owl, hen, corn])).toMatchObject({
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
  const group = groupOf("sheep", "corn", "owl", "lion");
  const [sheep, corn, owl, lion] = group.items.keys();

  // The sheep runs before it can eat the corn.
  expect(findLoss(group, [sheep, corn, owl, lion])).toEqual({
    type: "scare",
    culprit: lion,
    scared: [sheep, owl],
  });
  expect(findLoss(group, [corn, lion])).toBeNull();
  expect(findLoss(group, [lion])).toBeNull();
});

test("an elephant on the same shore keeps the lion calm, and nobody else", () => {
  const group = groupOf("cat", "mouse", "elephant", "lion");
  const [cat, mouse, elephant, lion] = group.items.keys();

  expect(findLoss(group, [cat, elephant, lion])).toBeNull();
  expect(findLoss(group, [cat, mouse, lion])).toMatchObject({ type: "scare" });
  // The mouse still scares the elephant.
  expect(findLoss(group, [mouse, elephant, lion])).toMatchObject({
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
  const group = groupOf("cat", "cow", "sparrow");
  const [cat, cow, sparrow] = group.items.keys();

  expect(seatsTaken(group, [cow])).toBe(2);
  expect(seatsTaken(group, [cow, sparrow])).toBe(2);
  expect(seatsTaken(group, [sparrow, cow])).toBe(2);
  expect(seatsTaken(group, [sparrow])).toBe(1);
  expect(seatsTaken(group, [cat, sparrow])).toBe(2);
});

test("the sparrow eats corn, and the cow doesn't keep the cat from it", () => {
  const group = groupOf("corn", "cat", "cow", "sparrow");
  const [corn, cat, cow, sparrow] = group.items.keys();

  expect(findEaten(group, [corn, cow, sparrow])).toMatchObject({
    eater: sparrow,
    prey: corn,
  });
  expect(findEaten(group, [cat, cow, sparrow])).toMatchObject({
    eater: cat,
    prey: sparrow,
  });
  expect(findEaten(group, [cow, sparrow])).toBeNull();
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

test("the budgie flies from the cat, the dog and the wolf, before it eats the corn", () => {
  const group = groupOf("corn", "sheep", "cat", "dog", "wolf", "budgie");
  const [corn, sheep, cat, dog, wolf, budgie] = group.items.keys();

  for (const sender of [cat, dog, wolf]) {
    expect(flyersFrom(group, [corn, sender, budgie])).toEqual([budgie]);
    expect(findLoss(group, [corn, sender, budgie])).toBeNull();
  }
  // All of them, however many there are.
  const flock = groupOf("cat", "budgie", "budgie", "budgie");
  expect(flyersFrom(flock, [0, 1, 3])).toEqual([1, 3]);
  expect(flyersFrom(group, [corn, sheep, budgie])).toEqual([]);
  expect(findLoss(group, [corn, budgie])).toMatchObject({
    eater: budgie,
    prey: corn,
  });
  // It saves nobody else.
  expect(findLoss(group, [sheep, wolf, budgie])).toMatchObject({
    eater: wolf,
    prey: sheep,
  });
});

test("a budgie comes with someone to fly from, and no lion or kangaroo", () => {
  const withBudgie = LEVELS.filter(({ items }) => items.includes("budgie"));
  const odd = withBudgie.filter(
    ({ items }) =>
      !items.some(sendsAcross) ||
      // From the lion a bird flies off for good, and would it hide or fly?
      items.includes("lion") ||
      items.includes("kangaroo") ||
      // A child would expect these to eat it.
      items.includes("fox") ||
      items.includes("owl"),
  );

  expect(withBudgie).not.toEqual([]);
  expect(odd).toEqual([]);
});

test("the cat eats a chick left with it, who may be alone ashore", () => {
  const group = groupOf("cat", "chick");
  const [cat, chick] = group.items.keys();

  expect(findEaten(group, [cat, chick])).toMatchObject({
    eater: cat,
    prey: chick,
  });
  expect(findEaten(group, [chick])).toBeNull();
});

test("the skunk shuns animals and the chick needs one, so never together", () => {
  const group = groupOf("cat", "mouse", "chick", "skunk");
  const [cat, mouse, chick, skunk] = group.items.keys();

  expect(whyStuck(group, [])).toBeNull();
  expect(whyStuck(group, [skunk])).toBeNull();
  expect(whyStuck(group, [skunk, cat])).toBe("crowded");
  expect(whyStuck(group, [chick])).toBe("lonely");
  expect(whyStuck(group, [chick, mouse])).toBeNull();
  expect(whyStuck(group, [chick, skunk])).toBe("crowded");
});

test("an animal is company for the chick, but food is not", () => {
  const group = groupOf("corn", "cheese", "hen", "cat", "chick");
  const [corn, cheese, hen, cat, chick] = group.items.keys();

  expect(whyStuck(group, [chick, corn])).toBe("lonely");
  expect(whyStuck(group, [cheese, chick])).toBe("lonely");
  expect(whyStuck(group, [chick, corn, cheese])).toBe("lonely");
  expect(whyStuck(group, [chick, hen])).toBeNull();
  // Even the one who would eat it ashore.
  expect(whyStuck(group, [chick, cat])).toBeNull();
  expect(whyStuck(group, [chick, corn, hen])).toBeNull();
  // Without a chick, food may sail on its own.
  expect(whyStuck(group, [corn, cheese])).toBeNull();
});

test("food only comes with someone who eats it, or with a chick", () => {
  const withLooseFood = LEVELS.filter(
    ({ items }) =>
      !items.includes("chick") &&
      items.some(
        (kind) =>
          !isCompany(kind) &&
          !pairsIn({ items }).some(({ prey }) => prey === kind),
      ),
  );

  expect(withLooseFood).toEqual([]);
});

test("the skunk minds the animals beside it, but not the food", () => {
  const group = groupOf("mouse", "cheese", "skunk");
  const [mouse, cheese, skunk] = group.items.keys();

  expect(whyStuck(group, [skunk, cheese])).toBeNull();
  expect(whyStuck(group, [skunk, mouse])).toBe("crowded");
  // The food doesn't make up for the animal.
  expect(whyStuck(group, [skunk, cheese, mouse])).toBe("crowded");
});

test("the donkey needs food beside it, and no animal makes up for it", () => {
  const group = groupOf("corn", "rooster", "donkey", "donkey");
  const [corn, rooster, donkey, otherDonkey] = group.items.keys();

  expect(whyStuck(group, [donkey])).toBe("hungry");
  expect(whyStuck(group, [donkey, rooster, otherDonkey])).toBe("hungry");
  expect(whyStuck(group, [donkey, corn])).toBeNull();
  // One corn is enough for both.
  expect(whyStuck(group, [donkey, otherDonkey, corn])).toBeNull();
  expect(whyStuck(group, [rooster])).toBeNull();

  // Ashore it is the other way around.
  expect(findEaten(group, [donkey, corn])).toMatchObject({
    eater: donkey,
    prey: corn,
  });
  expect(findEaten(group, [donkey, otherDonkey])).toBeNull();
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
  const group = groupOf("corn", "cheese", "hen", "raccoon");
  const [corn, cheese, hen, raccoon] = group.items.keys();

  expect(findEaten(group, [raccoon, corn])).toMatchObject({
    eater: raccoon,
    prey: corn,
  });
  // Food sees nothing.
  expect(findEaten(group, [raccoon, corn, cheese])).not.toBeNull();
  expect(findEaten(group, [raccoon, cheese, hen])).toBeNull();
  // Whoever watches still eats what it likes.
  expect(findEaten(group, [raccoon, corn, hen])).toMatchObject({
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

test("the kangaroo hides one small animal ashore, and nobody else", () => {
  const group = groupOf("cat", "mouse", "mouse", "fox", "goose", "kangaroo");
  const [cat, mouse, otherMouse, fox, goose, kangaroo] = group.items.keys();

  expect(findLoss(group, [cat, mouse, kangaroo])).toBeNull();
  expect(findLoss(group, [cat, mouse])).not.toBeNull();
  // Only one fits.
  expect(findLoss(group, [cat, mouse, otherMouse, kangaroo])).not.toBeNull();
  // Too big for the pouch.
  expect(findLoss(group, [fox, goose, kangaroo])).not.toBeNull();
});

test("whoever hides eats nothing and wakes nobody", () => {
  const group = groupOf("corn", "hen", "owl", "cat", "kangaroo");
  const [corn, hen, owl, , kangaroo] = group.items.keys();

  expect(findLoss(group, [corn, hen, kangaroo])).toBeNull();
  // Only the kangaroo is there for the owl, until the cat joins them.
  expect(findLoss(group, [owl, hen, kangaroo])).toBeNull();
  expect(findLoss(group, [...group.items.keys()])).not.toBeNull();
});

test("the kangaroo hides the one in danger, wherever it stands", () => {
  const group = groupOf("chick", "hen", "fox", "kangaroo");
  const [chick, hen, fox, kangaroo] = group.items.keys();

  for (const shore of [
    [chick, hen, fox, kangaroo],
    [kangaroo, fox, hen, chick],
  ]) {
    expect(hideOf(group, shore)).toEqual({ hidden: hen, hider: kangaroo });
  }
});

test("a kangaroo comes alone, with a small animal to hide", () => {
  const withKangaroo = LEVELS.filter(({ items }) => items.includes("kangaroo"));

  expect(withKangaroo).not.toEqual([]);
  expect(
    withKangaroo.filter(
      ({ items }) =>
        items.filter((kind) => kind === "kangaroo").length > 1 ||
        !items.some(isSmall),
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
  const target = { minTrips: 7, minBroughtBack: 1, minCarried: 5 };

  expect(
    [7, 9, 11, 41].map((trips) => starsFor(target, { trips, broughtBack: 1 })),
  ).toEqual([3, 2, 1, 1]);
});

test("needless ferrying in the fewest trips costs the third star, and no more", () => {
  const target = { minTrips: 3, minBroughtBack: 0, minCarried: 2 };

  expect(
    [0, 1, 2].map((broughtBack) => starsFor(target, { trips: 3, broughtBack })),
  ).toEqual([3, 2, 2]);
});

test("a passenger too many costs the third star, also with nobody brought back", () => {
  const target = { minTrips: 5, minBroughtBack: 1, minCarried: 2 };

  expect(
    [2, 3, 4].map((carried) =>
      starsFor(target, { trips: 5, broughtBack: 1, carried }),
    ),
  ).toEqual([3, 2, 2]);
});

test("with trips to spare, one needless ferrying still earns two stars", () => {
  const target = { minTrips: 3, minBroughtBack: 0, minCarried: 2 };

  expect(
    [0, 1, 2].map((broughtBack) => starsFor(target, { trips: 5, broughtBack })),
  ).toEqual([2, 2, 1]);
});
