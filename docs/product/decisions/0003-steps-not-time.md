# 0003 — Scores count steps, and time is never shown

- **Updated:** 2026-12-25

## Context

A score gives a reason to play again, but these are thinking games for kids, and a clock pushes them to rush.

## Decision

Fewer steps is better: digs, taps or trips, whatever the game counts. No game has a time limit or shows a timer.

- **High scores** keep the 10 best games per game and level, on this device.
- **Time only breaks ties.** It is recorded but never shown.
- **Fixed levels earn stars instead.** River Crossing gives up to three for few trips, and has no high-score list.
- **Needless ferrying costs River Crossing's third star.** Three stars take the fewest trips and no more animals brought back than the level needs. The dot of the trip back that goes over turns orange, like a trip too many. A tap on the dots explains both (0001).

## Alternatives considered

- **A visible timer or a time limit.** Rushes kids.
- **High scores for River Crossing.** Its levels are fixed, with a known best answer, so stars for coming close say more than a top 10.
- **Every animal brought back for nothing counts as two trips.** One number to compare, but a win in the fewest trips could drop to one star.
- **A badge for no needless ferrying, beside the stars.** One more sign to explain.
- **A separate high-score page.** The list sits under the board instead, for the level being played.

## Consequences

- Every new game must count something where fewer is better.
- `compareEntries` in `highScores.ts` holds the ranking.
- River Crossing's stars need the exact fewest trips per level, and the fewest animals brought back in that many; a solver in its `logic.test.ts` checks both.
- Only the total brought back is checked, so the orange dot can be a later trip than the needless one.
- Wins saved before ferrying counted keep their stars.
