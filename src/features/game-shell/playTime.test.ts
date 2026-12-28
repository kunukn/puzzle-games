import { formatPlayTime } from "./playTime";

test.each([
  [4_000, "4.0s"],
  [32_549, "32.5s"],
  [59_940, "59.9s"],
  // Not "60.0s": from a minute on there are no tenths.
  [59_960, "60s"],
  [60_900, "61s"],
  [998_600, "999s"],
  [3_600_000, "999s"],
])("%i ms shows as %s", (ms, text) => {
  expect(formatPlayTime(ms, "en")).toBe(text);
});
