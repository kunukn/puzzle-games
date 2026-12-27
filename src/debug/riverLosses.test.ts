import { EATING_PAIRS } from "@/features/river-crossing/logic";
import { findLossSetups } from "./riverLosses";

test("the losses page shows every eating pair and the owl", () => {
  const keys = findLossSetups().map(({ key }) => key);

  expect(keys.toSorted()).toEqual(
    [...EATING_PAIRS.map(({ key }) => key), "owl"].toSorted(),
  );
});
