import { planDive } from "./duckDive";

/*
 * 8 cells wide, so the duck covers 10 in the first 45 of 100 seconds: a cell
 * every 4.5 seconds, from 1 cell before the scene.
 */
const swim = { lapMs: 100_000, columns: 8 };
const hull = { left: 2, right: 6 };
const at = (seconds: number) =>
  planDive({ ...swim, elapsedMs: seconds * 1000 }, hull);

test("the duck is under water for as long as any of it would touch the hull", () => {
  // Its beak reaches the hull at x = 1.4 (10.8 s), its tail leaves at 6 (31.5 s).
  expect(at(5).isInTheWay).toBe(false);
  expect(at(10.8).isInTheWay).toBe(true);
  expect(at(20).isInTheWay).toBe(true);
  expect(at(31.5).isInTheWay).toBe(true);
  expect(at(33).isInTheWay).toBe(false);
});

test.each([-3, 0, 5, 20, 33, 60, 105, 320])(
  "waiting as long as it says, and no less, brings the change (from %d s)",
  (seconds) => {
    const { isInTheWay, changesInMs } = at(seconds);

    expect(at(seconds + changesInMs / 1000 - 0.1).isInTheWay).toBe(isInTheWay);
    expect(at(seconds + changesInMs / 1000 + 0.1).isInTheWay).toBe(!isInTheWay);
  },
);
