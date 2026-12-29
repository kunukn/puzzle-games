import { EATING_PAIRS } from "@/features/river-crossing/engine/logic";
import { findLossSetups } from "./riverLosses";

test("the losses page shows every eating pair, the owl and the lion", () => {
  const keys = findLossSetups().map(({ key }) => key);

  expect(keys.toSorted()).toEqual(
    [...EATING_PAIRS.map(({ key }) => key), "owl", "lion"].toSorted(),
  );
});
