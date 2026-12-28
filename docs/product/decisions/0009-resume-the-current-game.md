# 0009 — A reload carries on with the current game

- **Updated:** 2026-12-28

## Context

Reloading the page, closing the browser by mistake, or a phone dropping a tab in the background threw away the game in play. On a long level that is many trips lost. So far this covers River Crossing only.

## Decision

The game in play is saved on the device after every move, and the page opens on it again. Only that one game is kept.

- **Everything comes back:** who is where, the trips and their dots, the line-up, the weather, everyone's looks, the time played (0003), and the progress towards a hint (0008).
- **A trip under way starts again:** the boat is back at the shore it left, with its passengers aboard.
- **A loss can't be undone.** The saved game is dropped once a level is lost or won, so a reload then starts the level over.
- **Another level, or starting over, replaces it.** Going back to an earlier level starts that one afresh.
- **Nothing is asked or said.** The game is simply there, also after a visit to the landing page or days later. Starting over is one tap in the dock.
- **"Delete progress" deletes it too** (0001).

## Alternatives considered

- **Only until the browser closes** (`sessionStorage`). Doesn't help when it is closed by mistake.
- **A saved game for every level.** More to keep and to explain, and an old half-played level is seldom worth going back to.
- **"Carry on, or start over?"** A question that needs reading (0001).
- **Saving XState's own snapshot.** It holds the machine's inner states and timers, so rebuilding the machine could break saved games.

## Consequences

- `savedGame.ts` holds the game by level id, apart from the stars, so a broken one can't cost any. One that no longer fits the level or the looks is left out.
- A new field in the machine's context that a player would miss after a reload belongs in `GameInProgress` too.
- Losing and then reloading on the result forgets how many losses count towards the hint.
