# Bugs

Out-of-scope bugs found during development. Newest at the bottom.

```text
2026-12-25
Component: src/features/river-crossing/components/Scene.tsx
Expected: With reduced motion on, the boat and items move at once.
Actual: They still glide (900 ms for a crossing). Without `motion-safe:transition-[…]` the browser's default `transition-property: all` applies, and the inline `transitionDuration` still animates it.
Repro: Turn on reduced motion, open /river-crossing, tap the sheep, then sail.
Workaround: none. When fixing, let the losing tune in useRiverCrossingSounds.ts start at once too.
```
