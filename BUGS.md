# Bugs

Out-of-scope bugs found during development. Newest at the bottom.

```text
2026-12-26
Component: src/index.css (--animate-cheer), src/features/river-crossing/components/Scene.tsx
Expected: On a win the animals hop one after the other (--cheer-delay per item).
Actual: Everyone hops at once. @theme puts --animate-cheer on :root, where its var(--cheer-delay, 300ms) is already replaced by 300ms.
Repro: Win any level with two or more animals.
Workaround: none
```
