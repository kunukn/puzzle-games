import { LEVELS } from "@/features/river-crossing/logic";
import { markingCountOf } from "./ItemPicture";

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
