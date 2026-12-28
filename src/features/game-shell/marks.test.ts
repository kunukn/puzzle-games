import { summaryOfMarks } from "./marks";

test("a chapter is perfect with a star on every level, not just wins", () => {
  expect(summaryOfMarks(["star", "tick", "none"])).toEqual({
    count: 2,
    isPerfect: false,
  });
  expect(summaryOfMarks(["star", "tick"])).toEqual({
    count: 2,
    isPerfect: false,
  });
  expect(summaryOfMarks(["star", "star"])).toEqual({
    count: 2,
    isPerfect: true,
  });
});
