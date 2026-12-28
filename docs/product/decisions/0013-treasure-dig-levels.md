# 0013 — Treasure Dig has numbered levels, and a star for digs to spare

- **Updated:** 2026-12-29

## Context

Treasure Dig was the last game with star levels and high scores, after River Crossing (0005) and Find 5 Mistakes (0012) got numbered levels. Three games that work alike are easier for a child, and for us.

## Decision

Treasure Dig has the same level picker, level map and settings as the other two. It starts with three levels, the ones it had: an arrow, a lit ring, and only dots.

- **A level is a recipe:** the size of the map, the digs and the kind of clue. Every start hides the treasure anew.
- **A tick for a win, a star with 3 or more shovels left.** Careful play can always earn it, wherever the treasure is: it needs at most 3, 4 and 4 digs of the 6, 7 and 7. The help says so beside the star.
- **Running out of digs** shows where the treasure was and wins nothing.
- **The difficulty score is our guess,** set by hand: how much of the thinking the map does for the player. It uses River Crossing's scale and words.

## What more levels need

Measured on 2026-12-29: **a larger map is hardly harder.** With distances as clues, careful play needs at most 4 digs on every map from 5×5 to 12×12, and 3.0 to 3.2 on average. With arrows it goes from 2.6 to 3.6. Whoever digs only where the treasure can still be wins every time on all three levels, and earns the star in 68%, 93% and 93% of the games.

So many levels made of size and digs would all feel alike. A new level needs a new idea, each measured and played first. Not tried yet:

- two treasures, where each dig tells of the nearer one
- rocks that can't be dug, so that the best square is not always free
- a clue that only says near or far
- fewer spare digs

## Alternatives considered

- **Only a tick.** Nothing would reward thinking, as a careful player always wins.
- **A star for the fewest digs possible.** Finding it with the first dig is luck.
- **High scores beside the levels.** The game would differ from the other two, and most of its top 10 would be luck.
- **Many levels at once.** They would be larger maps, see above.

## Consequences

- `logic.test.ts` plays every level with a careful player and checks that the star can be earned wherever the treasure is.
- Progress is saved by level id, so an id is never renamed or reused.
- With this, no game keeps high scores (0003).
