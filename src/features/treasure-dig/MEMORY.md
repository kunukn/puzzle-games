# Treasure Dig

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision record 0013.
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/treasure-dig`: a treasure is hidden on a map, and every dig gives a clue to where it is.
`logic.ts` (rules, 6 levels), `machine.ts` (XState: playing → won | lost), `progress.ts`
(saved progress).

## How it is built

- Distance is king moves (Chebyshev), so rings are squares.
- Levels 1–3 are searches. A careful player needs at most 3 / 4 / 4 digs; `logic.test.ts` runs a
  solver to keep `SPARE_DIGS` (3, which earn the star) on each.
- Levels 4–6 are old maps (`oldClues`): `drawMap` puts clues on the map that leave one square,
  none of them needless. They are ordinary digs, kept apart as `oldDigs` in the machine.
- An old map has one dig, and a miss brings a new map. The machine counts the misses from map to
  map (`missedDigs`), until a win or another level. A win's `digs` has them too (`digCountOf`),
  so a first try is 1 dig, which earns the star (`markOf`).
- The map is `dir="ltr"` (never mirrors).
- The `score` is set by hand, a guess. Never rename an id.
- The "?" help shows a 5×5 example map for the current level's clue, drawn with the game's own
  `possibleSquares` / `ringSquares`.

| Level | Grid | Digs | Clues                             | Fading help |
| ----- | ---- | ---- | --------------------------------- | ----------- |
| 1     | 5×5  | 6    | arrow to the treasure             | yes         |
| 2     | 6×6  | 7    | distance; last dig's ring lit     | no          |
| 3     | 7×7  | 7    | distance as dice dots only        | no          |
| 4     | 5×5  | 1    | old map: two of dots              | no          |
| 5     | 6×6  | 1    | old map: three of dots            | no          |
| 6     | 6×6  | 1    | old map: an arrow and two of dots | no          |

## The plan for more levels

A search can't carry many levels: a larger map, vaguer clues or a second treasure hardly
reward thinking more (measured in 0013). So the new levels are old maps, with a search in
between now and then as a break. About five levels per idea, 30 to 40 in all, one idea at a
time:

1. More clues to combine: two, then three (built: 4 and 5).
2. Arrows and dots on one map (built: 6).
3. Vaguer clues: hot, warm or cold.
4. Rocks or water that the steps go around.
5. Two chests, where a clue tells of the nearer one.
6. Two shovels: the clues leave a few squares, and the first dig must tell them apart.

## Next up

- [ ] Play the old maps, 4 to 6, before building more. Are they fun, and is the climb right? Do
      children see that the holes are clues, and that there is one shovel? Do they take a slanted
      arrow for exactly slanted, when it only gives the side?
- [ ] A way to score old maps, so that they can be ordered: the score of today is a guess.
- [ ] Polish ideas: sounds (0006), a dig animation, arrow-key
      movement on the map (now Tab through squares). In a landscape phone window the map doesn't fit.
- [ ] Then take it out of alpha: it needs an entry in `GAME_PAGES` and a rewrite in
      `vercel.json` (root `MEMORY.md`, "Search and link previews").
