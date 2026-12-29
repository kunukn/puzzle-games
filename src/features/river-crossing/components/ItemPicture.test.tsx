import { ANIMALS } from "@/features/game-shell/animals";
import { CAST } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { render } from "@testing-library/react";
import { ItemPicture, markingCountOf, RAINY_COW_COUNT } from "./ItemPicture";

test("no level has more of a kind than there are markings", () => {
  const tooMany = LEVELS.flatMap(({ id, items }) =>
    [...new Set(items)]
      .filter(
        (kind) =>
          items.filter((other) => other === kind).length > markingCountOf(kind),
      )
      .map((kind) => `${id}: ${kind}`),
  );

  expect(tooMany).toEqual([]);
});

test("no animal is both a player's face and in the game (0002)", () => {
  expect(ANIMALS.filter(({ key }) => key in CAST)).toEqual([]);
});

test("the cow's rain hats come with every marking, not one hat each", () => {
  const pictures = Array.from(
    { length: RAINY_COW_COUNT },
    (_, marking) =>
      render(<ItemPicture kind="cow" outfit="rain" marking={marking} />)
        .container.innerHTML,
  );

  expect(new Set(pictures).size).toBe(RAINY_COW_COUNT);
});
