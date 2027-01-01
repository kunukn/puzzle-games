# Bugs

Out-of-scope bugs found during development. Newest at the bottom.

```text
2026-12-29
Component: src/features/landing/pages/Landing.test.tsx ("opens the game's page")
Expected: passes every time
Actual: failed once for River Crossing and Treasure Dig ("Unable to find role heading"). Probably the game's chunk took longer to load than the 1 second findByRole waits; that is not proven
Repro: not reliable; seen once with pnpm test:run, check and e2e running at the same time, then not in 3 more such runs
Workaround: run the tests again
```

```text
2027-01-01
Component: scripts/simulate-players.ts (puzzleOf)
Expected: the budgie flies to the other shore when it is left with a cat, a dog or a wolf, as in the game
Actual: the script never calls flyersFrom, so the budgie stays where it is. The simulated players get another puzzle on the budgie levels: the fewest trips are 5 instead of 3 on first-budgie, and trade-budgie-and-hens, trade-budgie-and-wolf and trade-budgie-and-donkey are too long too
Repro: pnpm simulate-players, then compare the budgie levels with docs/river-crossing/levels.md
Workaround: leave the budgie levels out when reading the tables
```
