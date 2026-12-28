# 0013 — Treasure Dig has numbered levels, and a star for digs to spare

- **Updated:** 2026-12-29

## Context

Treasure Dig was the last game with star levels and high scores, after River Crossing (0005) and Find 5 Mistakes (0012) got numbered levels. Three games that work alike are easier for a child, and for us.

## Decision

Treasure Dig has the page, level picker and level map that every game has (0014). It starts with three levels, the ones it had: an arrow, a lit ring, and only dots.

- **A level is a recipe:** the size of the map, the digs and the kind of clue. Every start hides the treasure anew.
- **A tick for a win, a star with 3 or more shovels left.** Careful play can always earn it, wherever the treasure is: it needs at most 3, 4 and 4 digs of the 6, 7 and 7. The help says so beside the star.
- **Running out of digs** shows where the treasure was and wins nothing.
- **The difficulty score is our guess,** set by hand: how much of the thinking the map does for the player. It uses River Crossing's scale and words.

## What more levels need

Measured on 2026-12-29: **a larger map is hardly harder.** With distances as clues, careful play needs at most 4 digs on every map from 5×5 to 12×12, and 3.0 to 3.2 on average. With arrows it goes from 2.6 to 3.6. Whoever digs only where the treasure can still be wins every time on all three levels, and earns the star in 68%, 93% and 93% of the games.

So many levels made of size and digs would all feel alike. New clues don't help much either, as long as the treasure is hidden at random and the player searches for it. Digs needed on average, on maps from 5×5 to 7×7, by careful play and by whoever digs anywhere the treasure can still be:

| Idea                                  | Careful    | Sensible   | What it does                     |
| ------------------------------------- | ---------- | ---------- | -------------------------------- |
| Distance, as today                    | 3.0–3.1    | 3.3–3.4    | the small gap is mostly luck     |
| Only hot, warm or cold                | 3.3–4.2    | 3.6–4.4    | a little harder, the same gap    |
| Rocks that the steps go around        | 2.5–2.7    | 2.8–3.0    | fewer digs, but harder to count  |
| Two treasures, distance to the nearer | 5.7–6.3    | 6.1–6.8    | twice as long, hardly more skill |
| The treasure moves a step after a dig | 12 or more | 10 or more | often never found                |

**Proposed, not built yet: the old map.** Someone has dug here before, so the map starts with clues on it, and the player has one shovel. Every clue is needed, and together they leave exactly one square. That is thinking without luck, on small maps, with the clues we have. With dots and at most four clues there are about 1,350 such maps on 5×5 and 6,200 on 6×6, mirrored and turned ones counted once. Many will feel alike, but there is plenty to pick from.

It feels different, working it out instead of searching, so the three levels of today stay as the start. The steps after that are in the game's `MEMORY.md`. The measurements assume a player who never forgets a clue, which children do, so every level has to be played too.

## Alternatives considered

- **Only a tick.** Nothing would reward thinking, as a careful player always wins.
- **A star for the fewest digs possible.** Finding it with the first dig is luck.
- **High scores beside the levels.** The game would differ from the other two, and most of its top 10 would be luck.
- **Many levels at once.** They would be larger maps, see above.
- **A treasure that moves.** Often it can't be caught.
- **A trap on the map.** Adds luck, not thinking.
- **A clue that lies.** Hard to explain without words (0001).

## Consequences

- `logic.test.ts` plays every level with a careful player and checks that the star can be earned wherever the treasure is.
- With this, no game keeps high scores (0003).
