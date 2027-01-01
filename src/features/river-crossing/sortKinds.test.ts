import { CAST, type ItemKind } from "./engine/cast";
import { sortKinds } from "./sortKinds";

test("the food comes first, then the animals from small to big", () => {
  expect(
    sortKinds(["elephant", "corn", "wolf", "mouse", "cheese", "mouse"]),
  ).toEqual(["corn", "cheese", "mouse", "mouse", "wolf", "elephant"]);
});

test("whoever takes more seats comes later", () => {
  const seats = sortKinds(Object.keys(CAST) as ItemKind[]).map(
    (kind) => CAST[kind].seats,
  );

  expect(seats).toEqual(seats.toSorted((a, b) => a - b));
});

test("the lion is the last of those with one seat, after the heavier donkey", () => {
  expect(sortKinds(["cow", "lion", "donkey", "mouse"])).toEqual([
    "mouse",
    "donkey",
    "lion",
    "cow",
  ]);
});
