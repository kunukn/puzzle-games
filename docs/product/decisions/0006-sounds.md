# 0006 — Actions sound like real objects, only a win or a loss gets music, and sound is on by default

- **Updated:** 2026-12-25

## Context

Sound can tell a child who can't read what just happened (0001). But many play in quiet places, next to other people.

## Decision

What happens on the board has a sound of its own, and only the end of a game gets a short tune. One **Sound** switch in Settings covers every game and starts on.

- **Recorded, not synthesised.** Clips come from Kenney's free packs (`public/sounds/LICENSE.md`).
- **River Crossing:** a tap for getting into the boat, the same tap lower and softer for getting out, a clack as the boat leaves and a thud as it lands. Then a rising tune for a win, or the same notes falling for a loss.
- **Varied, not random.** Each item has its own tap, and it always sounds the same.
- **Only what works makes a sound.** A tap on someone who doesn't fit in the boat is silent.
- **A sound waits for its picture.** The losing tune starts with the warning sign on the wolf (0007), not when the boat leaves.
- **Sound is never needed to play.** Everything heard can be seen too.

## Alternatives considered

- **Off by default.** Safe in quiet places, but most players never find a setting that starts off.
- **Sounds for menus and settings.** Heard on every tap: noise rather than feel.
- **A switch per game.** More to find and understand, for the same wish: quiet.
- **A sound switch in the game itself.** One more button beside the ones a child needs.

## Consequences

- Nothing plays before the first tap: browsers don't allow it. So the first tap in a game should make a sound.
- A game's machine emits what happened, and one hook per game plays it (`useRiverCrossingSounds`). The player (`game-shell/sound.ts`) and the switch (`game-shell/settings.ts`) are shared.
- On iPhones, Safari and the installed app share one audio output. The player lets go of it while the page is hidden; the code around `interrupted` and its tests are there for that.
