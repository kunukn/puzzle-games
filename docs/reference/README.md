# Reference

Code and notes for things we may build, so nobody starts from zero. **The app uses none of it.** Move a part into `src/` when it's needed, with its tests, and delete it here.

| For                         | Start from                                                              |
| --------------------------- | ----------------------------------------------------------------------- |
| A daily puzzle              | [daily/](daily/): day numbers, seeded random numbers, streaks           |
| Liar's Code, Chain of Locks | [code-breaking/](code-breaking/): scoring a guess, codes that still fit |
| Offline play and launch     | [offline-and-launch.md](offline-and-launch.md)                          |

`pnpm test` only runs tests in `src/`, so run these after moving them there.

## A daily puzzle

- The puzzle follows from the day number alone (`seededRandomInt(dailyNumber())` in place of `cryptoRandomInt`), so everyone gets the same one with no server.
- After launch, changing the generator, `FIRST_DAY` or the rules that draw from it changes puzzles players compare. Pin a few days in a test.
- One attempt a day, with its own save, apart from normal games.
- Store results per day and work the streaks out from them. Stored counters drift.
- Days change at local midnight. Count calendar dates, not 24-hour blocks: clock changes make 23- and 25-hour days.
