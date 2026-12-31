import { sortKinds } from "./sortKinds";

test("the food comes first, then the animals from small to big", () => {
  expect(
    sortKinds(["elephant", "corn", "wolf", "mouse", "cheese", "mouse"]),
  ).toEqual(["corn", "cheese", "mouse", "mouse", "wolf", "elephant"]);
});
