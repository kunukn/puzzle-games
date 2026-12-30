# Treasure Dig

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision record 0013.
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/treasure-dig`: a treasure is hidden on a map, and every dig gives a clue to where it is.
`logic.ts` (rules, 7 levels), `machine.ts` (XState: playing → won | lost), `progress.ts`
(saved progress).

## How it is built

- Distance is king moves (Chebyshev), so rings are squares.
- Levels 1–3 are searches. A careful player needs at most 3 / 4 / 4 digs; `logic.test.ts` runs a
  solver to keep `SPARE_DIGS` (3, which earn the star) on each.
- From level 4 on they are old maps (`oldClues`): `drawMap` puts clues on the map that leave one square,
  none of them needless. They are ordinary digs, kept apart as `oldDigs` in the machine.
- With `palmCount` an old map has palms (`palms` in the machine), and `PalmClue.tsx` above the board
  says that the chest is beside one. The map is a little smaller then (`TreasureDig.tsx`), so that
  the page fits from 360×640 up.
- An old map has one dig, and a miss brings a new map. The machine counts the misses from map to
  map (`missedDigs`), until a win or another level. A win's `digs` has them too (`digCountOf`),
  so a first try is 1 dig, which earns the star (`markOf`).
- The map is `dir="ltr"` (never mirrors).
- The `score` is set by hand, a guess. Never rename an id.
- The "?" help shows a 5×5 example map for the current level's clue, drawn with the game's own
  `possibleSquares` / `ringSquares`.

| Level | Grid | Digs | Clues                               | Fading help |
| ----- | ---- | ---- | ----------------------------------- | ----------- |
| 1     | 5×5  | 6    | arrow to the treasure               | yes         |
| 2     | 6×6  | 7    | distance; last dig's ring lit       | no          |
| 3     | 7×7  | 7    | distance as dice dots only          | no          |
| 4     | 5×5  | 1    | old map: two of dots                | no          |
| 5     | 6×6  | 1    | old map: three of dots              | no          |
| 6     | 6×6  | 1    | old map: an arrow and two of dots   | no          |
| 7     | 6×6  | 1    | old map: beside a palm, two of dots | no          |

## The plan for more levels

A search can't carry many levels: a larger map, vaguer clues or a second treasure hardly
reward thinking more (measured in 0013). So the new levels are old maps, with a search in
between now and then as a break. About five levels per idea, 30 to 40 in all, one idea at a
time:

1. More clues to combine: two, then three (built: 4 and 5).
2. Arrows and dots on one map (built: 6).
3. Landmarks: palms on the map, and a picture clue, "beside a palm" (built: 7). Next: a palm and a
   rock clue with one hole. Measured, below.
4. Two chests, red and blue, with holes in their colours. Measured, below. Each colour needs a
   pattern too, for colour-blind children.
5. A trail, with two shovels: the clues lead to a bottle, which gives the last clue to the chest.
6. Rocks or water that the steps go around.
7. Vaguer clues: hot, warm or cold.
8. Two shovels: the clues leave a few squares, and the first dig must tell them apart.
9. Covered holes: only some clues show, and the player may open more. The star is for opening few.
   Some luck comes back.

Breaks between the hard ones, instead of a search:

- The wrong hole: the chest shows, and the player taps the one hole whose dots don't fit. Cheap
  to build, and it teaches counting the steps.
- Footprints: follow arrows from an X. For the youngest; map reading more than a puzzle.

### Measured (2026-12-29)

Random maps, by the rules of 0013: one answer, no needless clue. This says whether there are
enough maps and whether the clues must be combined, not whether they are fun. "Works" is how
many random maps are good; levels 4 and 5 have 14% and 18%.

- **Landmarks work.** Beside means touching, also slantwise. Best: one palm clue and two holes of
  dots on 6×6 with three palms. It works in 7%, the chest can be on any square, and the picture
  alone leaves 14 squares.
  - A palm and a rock clue with one hole work too (3%). With two holes only 0.2% do, as one clue is
    then nearly always needless.
  - One palm clue and one hole on 5×5 is the easiest, but some squares can never hold the chest.
    `drawMap` throws then, so it would have to try another square.
- **Two colours are mostly two puzzles in one.** With two red and two blue holes, 84% (5×5) and 90%
  (6×6) of the maps are solved one colour at a time: longer, not harder.
  - **A hole without a colour fixes that:** its dots are the steps to one of the chests, not which.
    With two red, one blue and one such hole, every map needs one chest to find the other. About
    1% of random maps work, on any square.
  - Open: how to show without words that such a hole may mean either chest.

## Next up

- [ ] Play the old maps, 4 to 7, before building more. Are they fun, and is the climb right? Do
      children see that the holes are clues, and that there is one shovel? Do they take a slanted
      arrow for exactly slanted, when it only gives the side?
      Do they see that the little map above level 7 is a clue, and that any palm will do?
- [ ] A way to score old maps, so that they can be ordered: the score of today is a guess.
- [ ] Polish ideas: sounds (0006), a dig animation, arrow-key
      movement on the map (now Tab through squares). In a landscape phone window the map doesn't fit.
- [ ] Then list it on the landing page again (`isListed` in `src/features/landing/games.ts`; off
      since 2026-12-30) and take it out of alpha: it needs an entry in `GAME_PAGES` and a rewrite in
      `vercel.json` (root `MEMORY.md`, "Search and link previews").
