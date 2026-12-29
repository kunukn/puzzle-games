# 0013 — Treasure Dig has searches and old maps, and a star for careful play

- **Updated:** 2026-12-29

## Context

Treasure Dig was the last game with star levels and high scores, after River Crossing (0005) and Find 5 Mistakes (0012) got numbered levels. Three games that work alike are easier for a child, and for us.

## Decision

Treasure Dig has the page, level picker and level map that every game has (0014). It has two kinds of level: three searches, then old maps.

- **A level is a recipe:** the size of the map, the digs and the kinds of clue. Every start hides the treasure anew.
- **A search** (levels 1–3) starts with an empty map, and every dig gives a clue: an arrow, a lit ring, then only dots. A tick for a win, a star with 3 or more shovels left. Careful play needs at most 3, 4 and 4 digs of the 6, 7 and 7.
- **An old map** (from level 4) starts with clues on it, as someone has dug here before, and the player has one shovel. Together the clues leave exactly one square, and none of them is needless. Two clues of dots, then three, then an arrow and two of dots.
- **Landmarks** (level 7): three palms on the map, and the chest is beside one of them, also slantwise. A tiny map above the board says so: a palm, the squares around it lit as on level 2, and the chest on one of them. A few words stand beside it. A palm can't be dug, and the picture is never enough without the two holes, nor they without it.
- **An old map gives the star on the first try,** and a tick after a miss. A miss shows where the treasure was, so every try is a new map. After a win, or on another level, the next try is a first one again, so the star is never out of reach.
- **Old maps have no help on the map,** no fading and no lit ring. The "?" help shows how the clues cross, and says what earns the star.
- **Running out of digs** shows where the treasure was and wins nothing.
- **The difficulty score is our guess,** set by hand. It uses River Crossing's scale and words.

## Why old maps

Measured on 2026-12-29: **a larger map is hardly harder.** With distances as clues, careful play needs at most 4 digs on every map from 5×5 to 12×12, and 3.0 to 3.2 on average. With arrows it goes from 2.6 to 3.6. Whoever digs only where the treasure can still be wins every time on all three searches, and earns the star in 68%, 93% and 93% of the games.

So many levels made of size and digs would all feel alike. New clues don't help much either, as long as the treasure is hidden at random and the player searches for it. Digs needed on average, on maps from 5×5 to 7×7, by careful play and by whoever digs anywhere the treasure can still be:

| Idea                                  | Careful    | Sensible   | What it does                     |
| ------------------------------------- | ---------- | ---------- | -------------------------------- |
| Distance, as today                    | 3.0–3.1    | 3.3–3.4    | the small gap is mostly luck     |
| Only hot, warm or cold                | 3.3–4.2    | 3.6–4.4    | a little harder, the same gap    |
| Rocks that the steps go around        | 2.5–2.7    | 2.8–3.0    | fewer digs, but harder to count  |
| Two treasures, distance to the nearer | 5.7–6.3    | 6.1–6.8    | twice as long, hardly more skill |
| The treasure moves a step after a dig | 12 or more | 10 or more | often never found                |

An old map is thinking without luck, on small maps, with the clues we have. With dots and at most four clues there are about 1,350 on 5×5 and 6,200 on 6×6, mirrored and turned ones counted once. The treasure can be on any square, so guessing a corner is no help.

It feels different, working it out instead of searching, so the searches stay as the start. What can come next is in the game's `MEMORY.md`. The measurements assume a player who never forgets a clue, which children do, so every level has to be played too.

## Alternatives considered

- **Only a tick.** Nothing would reward thinking, as a careful player always wins.
- **A star for the fewest digs possible.** Finding it with the first dig is luck.
- **High scores beside the levels.** The game would differ from the other two, and most of its top 10 would be luck.
- **Many levels at once.** They would be larger maps, see above.
- **The same old map again after a miss.** The first miss shows the treasure, so the next try would be free.
- **Only a tick for old maps.** Guessing would pay as well as thinking.
- **Two arrows and a clue of dots.** Leaves the treasure out of the corners, and few maps work.
- **The palm clue only in the "?" help.** A clue has to be in sight, or the map can't be solved.
- **A palm clue, a rock clue and two holes.** One of the clues is nearly always needless.
- **A treasure that moves.** Often it can't be caught.
- **A trap on the map.** Adds luck, not thinking.
- **A clue that lies.** Hard to explain without words (0001).

## Consequences

- `logic.test.ts` plays every search with a careful player and checks that the star can be earned wherever the treasure is. For every old map it checks the one answer, and that no clue is needless, with the treasure on every square.
- The shovels in the dock are for this map only; the misses on the maps before it are counted for the mark, not shown.
- With this, no game keeps high scores (0003).
