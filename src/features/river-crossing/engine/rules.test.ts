import { CAST, type ItemKind } from "./cast";
import { LEVELS } from "./levels";
import { findLoss } from "./logic";
import { isAboutShore, isBrokenBy, rulesOf } from "./rules";

function typesOf(...items: ItemKind[]) {
  return rulesOf({ items }).map(({ type }) => type);
}

test("pairs come first, then the boat's own rules, then who minds the others", () => {
  expect(
    typesOf(
      "lion",
      "owl",
      "kangaroo",
      "sparrow",
      "cow",
      "donkey",
      "chick",
      "budgie",
      "wolf",
      "corn",
    ),
  ).toEqual([
    "pair",
    "pair",
    "pair",
    "needsCompany",
    "needsFood",
    "rides",
    "hides",
    "fliesAcross",
    "crowd",
    "scare",
  ]);
  expect(typesOf("skunk", "fox", "hen")).toEqual(["pair", "shunsCompany"]);
});

test("only what can happen here is a rule", () => {
  expect(typesOf("wolf", "corn", "cow")).toEqual([]);
  expect(typesOf("sparrow")).toEqual([]);
  expect(typesOf("kangaroo", "fox", "corn")).toEqual([]);
  expect(typesOf("budgie", "sheep")).toEqual([]);
  // One rooster has nobody to quarrel with.
  expect(typesOf("rooster")).toEqual([]);
  expect(typesOf("rooster", "rooster")).toEqual(["pair"]);
});

test("who keeps a rule from being broken is told only when there", () => {
  expect(rulesOf({ items: ["wolf", "sheep"] })).toMatchObject([
    { guard: null },
  ]);
  expect(rulesOf({ items: ["wolf", "sheep", "dog"] })).toMatchObject([
    { guard: "dog" },
  ]);
  expect(rulesOf({ items: ["lion", "sheep"] })).toMatchObject([
    { calmer: null },
  ]);
  expect(rulesOf({ items: ["lion", "elephant"] })).toMatchObject([
    { calmer: "elephant" },
  ]);
});

/* Another trait that makes a rule has to be listed too. */
test("everyone with a rule of their own has it listed", () => {
  const everyone = Object.keys(CAST) as ItemKind[];
  const listed = rulesOf({ items: everyone }).flatMap((rule) =>
    rule.type === "pair" ? [] : [rule.kind],
  );

  expect(new Set(listed)).toEqual(
    new Set([
      "chick",
      "skunk",
      "donkey",
      "sparrow",
      "kangaroo",
      "budgie",
      "owl",
      "lion",
    ]),
  );
});

test("every loss breaks exactly one of the rules shown on its level", () => {
  const unexplained = LEVELS.flatMap((level) => {
    const rules = rulesOf(level);
    const everyone = [...level.items.keys()];

    return Array.from({ length: 2 ** everyone.length }, (_, bits) =>
      everyone.filter((item) => (bits >> item) & 1),
    ).filter((shore) => {
      const loss = findLoss(level, shore);
      const broken = loss ? rules.filter((rule) => isBrokenBy(rule, loss)) : [];

      return loss && (broken.length !== 1 || !isAboutShore(broken[0]));
    });
  });

  expect(unexplained).toEqual([]);
});
