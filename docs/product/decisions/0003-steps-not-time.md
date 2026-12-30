# 0003 — Scores count steps, and no clock shows while playing

- **Updated:** 2026-12-30

## Context

A score gives a reason to play again, but these are thinking games, and a clock pushes players to rush, kids most of all.

## Decision

Fewer steps is better: digs, taps or trips, whatever the game counts. No game has a time limit, or shows a clock while playing.

- **Levels earn stars.** River Crossing gives up to three for few trips (0005), Find 5 Mistakes one for no wrong tap (0012), and Treasure Dig one for digs to spare or a first try (0013). Only the best win per level is kept, on this device.
- **Time only breaks ties** between equal wins.
- **A win's time shows afterwards,** in tiny print and never counted for the stars: under the stars once a level is won, and the best win's time on the level and in the level map. A win with better stars replaces the time, also with a slower one; between equal wins the faster stays.
- **Only playing counts.** The clock starts with the first move, so looking at the puzzle first is free; in Find 5 Mistakes and Treasure Dig it starts with the puzzle, as looking is the game, or there is nothing to look at yet. It stands still while the page is hidden, and starts from zero after a loss. Nobody is told it runs.
- **Always in seconds:** "32.5s", from a minute on "61s", and never more than "999s".
- **Needless ferrying costs River Crossing's third star.** Three stars take the fewest trips and no more animals brought back than the level needs. Where two sides trade places (0005), that is whoever is taken away from home. The dot of the trip back that goes over turns orange, like a trip too many. A tap on the dots explains both (0001).
- **Two stars are for one slip in River Crossing:** the fewest trips whatever was brought back, or up to two more trips with at most one more brought back than the level needs. Any other win earns one.

## Alternatives considered

- **A visible timer or a time limit.** Rushes kids.
- **A cheer for beating your own time.** It would reward rushing.
- **Minutes and seconds** ("1:01"). One more thing to read, and wider in the small level boxes.
- **High scores,** a top 10 per level under the board, with an animal face picked after a win. The rule until 2026-12-29. Stars for coming close to a good answer say more, and a list per level is too much with many levels. Lists saved before are left on the device, unseen.
- **Every animal brought back for nothing counts as two trips.** One number to compare, but a win in the fewest trips could drop to one star.
- **Two stars for up to two more trips, whatever was brought back.** The rule until 2026-12-30. On levels of up to six trips it was hard to get only one star.
- **Two stars for up to two more trips with nobody more brought back.** Simpler, but 24 levels could then only give three stars or one. With two stars only for the fewest trips it would be 107.
- **A badge for no needless ferrying, beside the stars.** One more sign to explain.

## Consequences

- Every new game must count something where fewer is better.
- `isBetter` in each game's `progress.ts` says which win is the best.
- River Crossing's stars need the exact fewest trips per level, and the fewest animals brought back in that many; a solver in its `logic.test.ts` checks both.
- Only the total brought back is checked, so the orange dot can be a later trip than the needless one.
- The stricter two stars can take one from a win saved before 2026-12-30.
- Wins saved before ferrying counted keep their stars.
- Levels won before time was kept show none until an equal or better win.
