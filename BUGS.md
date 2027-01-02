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
2027-01-02
Component: FadedPicture in src/features/river-crossing/components/RiverCrossingHelp.tsx
Expected: in the "?" help, a small round faded picture with "A faded picture shows who goes there" beside it, as in Chromium
Actual: in Safari on iPadOS 27.2 the circle is a pill as wide as the card, and its text is pushed out of view
Repro: open /river-crossing?level=42 in Safari on an iPad (also the simulator) and tap the "?"
Workaround: none
```
