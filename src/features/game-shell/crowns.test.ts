import { crownOf } from "./crowns";

test("silver takes the best win on 7 of 10 levels, gold on all", () => {
  const crownWith = (best: number) => crownOf({ levels: 10, won: 10, best });

  expect(crownWith(0)).toBe("bronze");
  expect(crownWith(6)).toBe("bronze");
  expect(crownWith(7)).toBe("silver");
  expect(crownWith(9)).toBe("silver");
  expect(crownWith(10)).toBe("gold");
});

test("a level not yet won means no crown, however good the rest", () => {
  expect(crownOf({ levels: 10, won: 9, best: 9 })).toBeUndefined();
});

test("a chapter of 7 levels needs 5 for silver", () => {
  expect(crownOf({ levels: 7, won: 7, best: 4 })).toBe("bronze");
  expect(crownOf({ levels: 7, won: 7, best: 5 })).toBe("silver");
});
