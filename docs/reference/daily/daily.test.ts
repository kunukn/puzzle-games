import { describe, expect, it } from "vitest";
import {
  dailyDate,
  dailyNumber,
  type DailyResults,
  msUntilNextDaily,
  seededRandomInt,
  summarizeStreaks,
} from "./daily";

/*
 * The daylight-saving tests need `process.env.TZ = "Europe/Copenhagen"` at the
 * top of vitest.config.ts. Setting it inside a test does nothing: worker
 * threads ignore TZ changes.
 */

describe("dailyNumber", () => {
  // The launch date is the spec here: it fixes which puzzle each number names.
  it("starts at #1 on 1 January 2027", () => {
    expect(dailyNumber(new Date(2027, 0, 1, 12))).toBe(1);
  });

  it("changes at local midnight and stays the same all day", () => {
    const morning = dailyNumber(new Date(2026, 11, 9, 0, 0, 0));
    const lastSecond = dailyNumber(new Date(2026, 11, 9, 23, 59, 59));
    const nextDay = dailyNumber(new Date(2026, 11, 10, 0, 0, 0));

    expect(lastSecond).toBe(morning);
    expect(nextDay).toBe(morning + 1);
  });

  describe("where clocks change for daylight saving", () => {
    // Without this the tests below pass in any zone, testing nothing.
    it("runs on days 23 and 25 hours long (TZ is pinned in vitest.config.ts)", () => {
      const hoursOf = (year: number, month: number, day: number) =>
        (new Date(year, month, day + 1).getTime() -
          new Date(year, month, day).getTime()) /
        3_600_000;

      expect([hoursOf(2027, 2, 28), hoursOf(2027, 9, 31)]).toEqual([23, 25]);
    });

    /*
     * 28 March 2027 is 23 hours long and 31 October 2027 is 25. Counting
     * elapsed 24-hour blocks would put the half hours on the wrong day.
     */
    it.each([
      ["spring forward", new Date(2027, 2, 27), new Date(2027, 2, 30)],
      ["fall back", new Date(2027, 9, 30), new Date(2027, 10, 2)],
    ])("gives each calendar day one number across %s", (_label, from, to) => {
      const first = dailyNumber(from);
      const days = dailyNumber(to) - first;
      const year = from.getFullYear();
      const month = from.getMonth();

      expect(days).toBe(3);
      for (let offset = 0; offset <= days; offset++) {
        const day = from.getDate() + offset;

        expect(dailyNumber(new Date(year, month, day, 0, 30))).toBe(
          first + offset,
        );
        expect(dailyNumber(new Date(year, month, day, 23, 30))).toBe(
          first + offset,
        );
      }
    });

    it("shows a number the date it is played on", () => {
      for (const date of [new Date(2027, 2, 29, 9), new Date(2027, 10, 1, 9)]) {
        const shown = dailyDate(dailyNumber(date));

        expect(shown.toDateString()).toBe(date.toDateString());
      }
    });
  });
});

describe("msUntilNextDaily", () => {
  it("counts down to local midnight", () => {
    expect(msUntilNextDaily(new Date(2026, 11, 9, 23, 59, 59))).toBe(1000);
    expect(msUntilNextDaily(new Date(2026, 11, 9, 18, 0, 0))).toBe(
      6 * 60 * 60 * 1000,
    );
  });
});

describe("seededRandomInt", () => {
  it("replays the same draws for a day, and others for the next", () => {
    const draw = (seed: number) => {
      const randomInt = seededRandomInt(seed);

      return Array.from({ length: 8 }, () => randomInt(100));
    };

    expect(draw(1)).toEqual(draw(1));
    expect(draw(1)).not.toEqual(draw(2));
  });
});

describe("summarizeStreaks", () => {
  const won = { isWon: true, steps: 3 };
  const lost = { isWon: false, steps: 6 };

  it("keeps yesterday's streak while today is unplayed", () => {
    const results: DailyResults = { 1: won, 2: won, 3: won, 5: won, 6: won };

    expect(summarizeStreaks(results, 7)).toEqual({
      currentStreak: 2,
      bestStreak: 3,
    });
  });

  it("ends the streak on a loss today", () => {
    expect(summarizeStreaks({ 5: won, 6: won, 7: lost }, 7)).toEqual({
      currentStreak: 0,
      bestStreak: 2,
    });
  });
});
