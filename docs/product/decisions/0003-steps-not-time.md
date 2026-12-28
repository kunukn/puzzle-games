# 0003 — Scores count steps, and no clock shows while playing

- **Updated:** 2026-12-29

## Context

A score gives a reason to play again, but these are thinking games, and a clock pushes players to rush, kids most of all.

## Decision

Fewer steps is better: digs, taps or trips, whatever the game counts. No game has a time limit, or shows a clock while playing.

- **High scores** keep the 10 best games per game and level, on this device. Only games with a few star levels have them.
- **Time only breaks ties.** The high scores record it but don't show it.
- **Games with numbered levels show a win's time afterwards,** in tiny print and never counted for the stars: under the stars once a level is won, and the best win's time on the level and in the level map. A win with better stars replaces the time, also with a slower one; between equal wins the faster stays.
- **Only playing counts.** The clock starts with the first move, so looking at the puzzle first is free; in Find 5 Mistakes it starts with the puzzle, as looking is the game. It stands still while the page is hidden, and starts from zero after a loss. Nobody is told it runs.
- **Always in seconds:** "32.5s", from a minute on "61s", and never more than "999s".
- **Fixed levels earn stars instead.** River Crossing gives up to three for few trips, and Find 5 Mistakes one for no wrong tap (0012). Neither has a high-score list.
- **Needless ferrying costs River Crossing's third star.** Three stars take the fewest trips and no more animals brought back than the level needs. The dot of the trip back that goes over turns orange, like a trip too many. A tap on the dots explains both (0001).

## Alternatives considered

- **A visible timer or a time limit.** Rushes kids.
- **A cheer for beating your own time.** It would reward rushing.
- **Minutes and seconds** ("1:01"). One more thing to read, and wider in the small level boxes.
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
- Levels won before time was kept show none until an equal or better win.
