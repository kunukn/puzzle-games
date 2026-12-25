# 0003 — Scores count steps, and time is never shown

- **Updated:** 2026-12-24

## Context

A score gives a reason to play again, but these are thinking games for kids, and a clock pushes them to rush.

## Decision

Fewer steps is better: digs, taps or trips, whatever the game counts. No game has a time limit or shows a timer.

- **High scores** keep the 10 best games per game and level, on this device.
- **Time only breaks ties.** It is recorded but never shown.
- **Fixed levels earn stars instead.** River Crossing gives up to three for few trips, and has no high-score list.

## Alternatives considered

- **A visible timer or a time limit.** Rushes kids.
- **High scores for River Crossing.** Its levels are fixed, with a known best answer, so stars for coming close say more than a top 10.
- **A separate high-score page.** The list sits under the board instead, for the level being played.

## Consequences

- Every new game must count something where fewer is better.
- `compareEntries` in `highScores.ts` holds the ranking.
- River Crossing's stars need the exact fewest trips per level; a solver in its `logic.test.ts` checks them.
