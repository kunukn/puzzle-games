# Find 5 Mistakes

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision record 0012.
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/find-mistakes`: two screens that differ in five squares; tap them on either screen.
`logic.ts` (rules, 10 levels), `machine.ts` (playing → won | gaveUp), `progress.ts` (saved
progress), `figures.ts` (colours and shapes). No time limit; a wrong tap never loses, it only
costs the star.

## How it is built

- A level is a recipe in `RECIPES`; its `score` is worked out from it
  (`scoreOf`), and the test wants every level to score higher than the last. Never
  rename an id.
- A figure is a string, `"red circle"`; `Tile.tsx` draws any shape in any colour. It
  takes 75% of a large square and up to all of a small one.
- Grids stay small enough for the screen: 100×100 would be under 4px per
  square on a phone. Board width is capped by `svh` (`Screens.tsx`), so
  the whole page fits from 360×640 up (`e2e/find-mistakes-fit.spec.ts`). `--page-rest`
  there is the height of everything but the grids: change it with the layout.
- Lone odd squares appear on both screens as decoys.
- The clock runs from the start, not from the first tap (0003).
- No sound, no hint, and a reload starts the level over.

## Next up

- [ ] Play the 10 levels (0012). Is the climb right, and is 9, with three colours,
      harder than 8? Then more levels, larger grids among them.
- [ ] Less plain figures (0012). One set per ten levels, starting with the animal
      faces in `AnimalFace.tsx`, then lookalikes.
- [ ] Polish ideas: sounds (0006), a hint button, a daily puzzle,
      arrow keys on the grid (now up to 108 Tab stops before the dock), a
      check on a real phone.
- [ ] Then take it out of alpha (`stage` in `src/features/landing/games.ts`), which also gives it
      a card on the published landing page: it needs an entry in `GAME_PAGES` and a rewrite in
      `vercel.json` (root `MEMORY.md`, "Search and link previews").
