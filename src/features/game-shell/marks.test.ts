import { summaryOfMarks } from "./marks";

test("a tick counts as won, but only a star brings a better crown", () => {
  expect(summaryOfMarks(["star", "tick", "none"])).toEqual({
    count: 2,
    crown: undefined,
  });
  expect(summaryOfMarks(["star", "tick", "tick"])).toEqual({
    count: 3,
    crown: "bronze",
  });
  expect(summaryOfMarks(["star", "star", "star"])).toEqual({
    count: 3,
    crown: "gold",
  });
});
