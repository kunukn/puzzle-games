# Design decisions

Why the games look and play the way they do, including the options that were rejected, so a settled question isn't reopened without new information.

## How it works

- **A record states the rule as it holds today.** To change a rule, overwrite it in its record, delete what no longer holds and bump **Updated**. Git keeps the history.
- **Simpler wins.** Keeping the app simple is reason enough to override an older decision.
- **One owner per rule.** Add a new rule to the record it belongs to; start a new record only for a new topic. Elsewhere, link to the record instead of repeating it.
- **Write a record when a choice could reasonably have gone another way** and it shapes what players see or how every game is built. Tooling and code structure stay in `MEMORY.md`, the root one or the game's.
- **Not built yet?** Start the record with `- **Status:** Proposed` and drop the line when it ships.
- **Numbers are stable**: cite a record in code comments as `(0001)`.

| #                                       | Decision                                                                                 |
| --------------------------------------- | ---------------------------------------------------------------------------------------- |
| [0001](0001-play-without-reading.md)    | Every game can be played without reading                                                 |
| [0002](0002-flat-svg-art.md)            | Art is flat SVG drawn for the app, never emoji                                           |
| [0003](0003-steps-not-time.md)          | Scores count steps, and no clock shows while playing                                     |
| [0004](0004-ui-components.md)           | shadcn/ui for overlays and settings, our own game controls                               |
| [0005](0005-river-crossing-levels.md)   | River Crossing levels are measured, never repeated, and climb steadily                   |
| [0006](0006-sounds.md)                  | Actions sound like real objects, only a win or a loss gets music, on by default          |
| [0007](0007-living-scene.md)            | River Crossing's scene is alive, but its decoration never says anything about the puzzle |
| [0008](0008-river-crossing-hints.md)    | River Crossing's hint comes late, shows one trip and costs nothing                       |
| [0009](0009-resume-the-current-game.md) | A reload carries on with the current game                                                |
| [0010](0010-offline-play.md)            | Puslo works offline and updates silently                                                 |
| [0011](0011-variety.md)                 | What a player meets often comes in several variants; signals never change                |
| [0012](0012-find-mistakes-levels.md)    | Find 5 Mistakes has numbered levels, each a recipe for new puzzles                       |
| [0013](0013-treasure-dig-levels.md)     | Treasure Dig has searches and old maps, and a star for careful play                      |
| [0014](0014-one-way-to-pick-levels.md)  | Every game has the same page and the same level picker                                   |

## Template

```markdown
# NNNN — <decision in a few words>

- **Updated:** YYYY-MM-DD

## Context

What prompted this, and who it affects.

## Decision

The rule as it holds today, in one or two sentences.

## Alternatives considered

What else was tried or proposed, and why it lost.

## Consequences

What this makes easier or harder; what guards it (tests, helpers).
```
