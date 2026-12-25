import type { RandomInt } from "@/features/game-shell/random";

const MS_PER_DAY = 86_400_000;

/*
 * Daily #1, as a local calendar date. Set it to the launch day, then never
 * move it: that renumbers every day and changes each day's puzzle.
 */
const FIRST_DAY = { year: 2027, monthIndex: 0, day: 1 };

/*
 * The calendar date as UTC midnight, which makes the gap between two dates a
 * whole number of days. Local midnights don't: a daylight-saving day is 23 or
 * 25 hours long.
 */
function calendarDay(year: number, monthIndex: number, day: number): number {
  return Date.UTC(year, monthIndex, day) / MS_PER_DAY;
}

/* Which daily puzzle a moment belongs to; it changes at local midnight. */
export function dailyNumber(now = new Date()): number {
  const today = calendarDay(now.getFullYear(), now.getMonth(), now.getDate());
  const firstDay = calendarDay(
    FIRST_DAY.year,
    FIRST_DAY.monthIndex,
    FIRST_DAY.day,
  );

  return today - firstDay + 1;
}

/* Local midnight that starts the given daily's day, for showing its date. */
export function dailyDate(number: number): Date {
  return new Date(
    FIRST_DAY.year,
    FIRST_DAY.monthIndex,
    FIRST_DAY.day + number - 1,
  );
}

export function msUntilNextDaily(now = new Date()): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );

  return nextMidnight.getTime() - now.getTime();
}

/*
 * mulberry32: a small seeded generator, so the same seed gives the same
 * draws on every device. Not for secrets: anyone can replay it. Pass it to a
 * game's rules in place of `cryptoRandomInt`, with the day number as the seed.
 */
export function seededRandomInt(seed: number): RandomInt {
  let state = seed >>> 0;

  return (max) => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    const fraction = ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;

    return Math.floor(fraction * max);
  };
}

export type DailyResult = { isWon: boolean; steps: number };

/* Keyed by daily number. A day that was never finished has no entry. */
export type DailyResults = Record<number, DailyResult>;

/*
 * Streaks are worked out from the per-day results instead of being stored as
 * counters, so a streak can never disagree with the days behind it.
 */
export function summarizeStreaks(
  results: DailyResults,
  today: number,
): { currentStreak: number; bestStreak: number } {
  const wonDays = Object.entries(results)
    .filter(([, result]) => result.isWon)
    .map(([day]) => Number(day))
    .toSorted((a, b) => a - b);

  let bestStreak = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of wonDays) {
    run = previous !== null && day === previous + 1 ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
    previous = day;
  }

  // Today's puzzle can still be won, so an unplayed today doesn't end a streak.
  let day = results[today] ? today : today - 1;
  let currentStreak = 0;
  while (results[day]?.isWon) {
    currentStreak++;
    day--;
  }

  return { currentStreak, bestStreak };
}
