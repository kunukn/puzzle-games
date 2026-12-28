# 0012 — Find 5 Mistakes has numbered levels, each a recipe for new puzzles

- **Updated:** 2026-12-29

## Context

Find 5 Mistakes had four star levels and a high-score list. River Crossing's numbered levels, with a map and something to earn on each, give more reason to go on. The first ten are simple; more can follow.

## Decision

Find 5 Mistakes has the same level picker, level map and settings as River Crossing (0005): all levels open, or locked until the one before is won.

- **A level is a recipe:** the grid, which figures, how many patches and decoys. Every start draws a new puzzle from it.
- **One new thing at a time:** another colour, then another shape, more figures, decoys (lone odd figures that are on both screens), a larger grid.
- **A tick for a win, a star for a win without a wrong tap.** Without the star, tapping every square would be as good as looking. The tick stands beside the outline of the star, so a child sees there is more to win; a tick alone looked like another kind of prize. A star once won stays. Ten stars turn the chapter's tab into the crown.
- **Giving up** shows the mistakes left and wins nothing. The next try is a new puzzle.
- **The difficulty score** is on River Crossing's scale, with the same words, so both games read alike. It is worked out from the recipe: a point for twice the squares or twice the figures, half of that for twice the decoys, a point if only the shape differs and half a point if only the colour does. It is a guess until we have watched children play. Every level scores higher than the one before it.
- **Where only the colour differs, colour-blind players must see it too.** Blue, orange and slate go together, and red with blue. Never red with green, or blue with purple. A test simulates the common kinds of colour blindness.
- **No recommended age,** as nothing backs one here.

## Alternatives considered

- **Fixed puzzles, as in River Crossing.** The five places could be learned by heart, and then there is nothing left to look for.
- **One to three stars for few wrong taps.** River Crossing's stars compare with a best answer. Here the best is always no wrong tap, so the steps between would be arbitrary.
- **High scores.** A top 10 per level is too much with many levels. Lists saved before are kept on the device, but not shown.
- **Levels with squares too small to hit** (16×12 and 20×15), where a tap beside a mistake counted. Out for now. If they come back after level 10, so must that rule: it is in Git, before 2026-12-29.
- **Carrying on after a reload** (0009). Later, if anyone misses it: a game is short.

## Consequences

- Progress is saved by level id, so levels can be reordered, but an id is never renamed or reused.
- `logic.test.ts` draws 200 puzzles per level and checks them, the climb and the colours.
- A new level needs no more than a recipe in `logic.ts`, where its score puts it.
- To come: other figures than these six, which look plain. One set per ten levels, such as the players' animal faces, or lookalikes like a cat with and without a hat.
