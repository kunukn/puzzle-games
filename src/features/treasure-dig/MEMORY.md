# Treasure Dig

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision record 0013.
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/treasure-dig`: a treasure is hidden on a map, and every dig gives a clue to where it is.
`logic.ts` (rules, 3 levels), `machine.ts` (XState: playing → won | lost), `progress.ts`
(saved progress).

## How it is built

- Distance is king moves (Chebyshev), so rings are squares.
- A careful player needs at most 3 / 4 / 4 digs; `logic.test.ts` runs a solver to keep
  `SPARE_DIGS` (3, which earn the star) on every level.
- The map is `dir="ltr"` (never mirrors).
- The `score` is set by hand, a guess. Never rename an id.
- The "?" help shows a 5×5 example map for the current level's clue, drawn with the game's own
  `possibleSquares` / `ringSquares`.

| Level | Grid | Digs | Clue                          | Fading help |
| ----- | ---- | ---- | ----------------------------- | ----------- |
| 1     | 5×5  | 6    | arrow to the treasure         | yes         |
| 2     | 6×6  | 7    | distance; last dig's ring lit | no          |
| 3     | 7×7  | 7    | distance as dice dots only    | no          |

## The plan for more levels

Not built yet. A hidden treasure can't carry many levels: a larger map, vaguer clues or a
second treasure hardly reward thinking more. The measurements are in 0013.

**The old map:** someone has dug here before. The map starts with clues on it, and the player
has one shovel. Every clue is needed, and together they leave exactly one square. It is
pure thinking, works on small maps and needs no new pictures. The three levels of today stay
as the start, and some searching levels in between are a break.

What can make an old map harder, one at a time, about five levels each, 30 to 40 in all:

1. More clues to combine: two, then three.
2. Arrows and dots on one map.
3. Less help: no fading, no lit ring.
4. Vaguer clues: hot, warm or cold.
5. Rocks or water that the steps go around.
6. Two chests, where a clue tells of the nearer one.
7. Two shovels: the clues leave a few squares, and the first dig must tell them apart.

## Next up

- [ ] Build three old maps as levels 4 to 6: two clues, three clues, then arrows and dots mixed.
      Play them before building more. Open: what earns the star when there is one shovel, as
      today's rule is 3 digs to spare.
- [ ] A way to score old maps, so that they can be ordered: the score of today is a guess.
- [ ] Polish ideas: sounds (0006), a dig animation, arrow-key
      movement on the map (now Tab through squares). In a landscape phone window the map doesn't fit.
- [ ] Then take it out of alpha: it needs an entry in `GAME_PAGES` and a rewrite in
      `vercel.json` (root `MEMORY.md`, "Search and link previews").
