# 0008 — River Crossing's hint comes late, shows one trip and costs nothing

- **Updated:** 2026-12-29

## Context

A child can get stuck on a level, and winning it is the way to the next one. A loss already shows who ate whom, so a stuck child mostly knows the rule and misses the trick, such as bringing the sheep back.

## Decision

A light bulb in the dock shows the next trip.

- **It comes late:** after three losses on a level with a score (0005) below 6, four below 10 and five from there, or once a game takes twice the fewest trips, since some children sail back and forth without ever losing. It stays, also after another loss, until the level is won or left, or the player starts over in the middle of a game.
- **Starting over puts it away,** for those who don't want it now, without a trip to Settings. It comes back the same way it came the first time. Before it is offered, starting over forgets no losses, so a child who often starts over still gets it. "Play again" after a loss is in the same place, so a double tap there doesn't count as starting over.
- **One trip per tap.** The right animals pulse, then the sail button, as on level 1. The child still makes every move.
- **Out before in:** whoever should leave the boat pulses first. While the boat is full, a tap on someone ashore would do nothing.
- **It follows the child.** The trip is worked out again after every tap, and between equally good trips it takes the one closest to who is in the boat. Taking the other of two wolves is never wrong.
- **It is the best trip:** the fewest trips from here, then the fewest animals brought back.
- **An orange ring, like the pressed light bulb's,** goes around whatever pulses, so the two belong together without words. It has a white edge, since orange alone fades on grass and water, and the same orange in dark mode, as the scene keeps its colours. Only the hint is orange: level 1 teaches with the pulse alone.
- **A Hints switch in Settings turns it off,** for those who want to work it out alone. It is only on this game's page and starts on. Off takes the light bulb and the rings away at once, whichever way the hint came. The game still keeps count, so an earned hint is there when the switch is on again. The pulses that teach the controls stay: they aren't hints.
- **It costs no stars.** With reduced motion the ring is there without the pulse.

## Alternatives considered

- **Pointing out who can't be left together.** Every loss already does.
- **Showing the whole solution.** Leaves nothing to work out.
- **A hint from the start.** Too easy a way out for a child who hasn't tried yet.
- **A hint that costs a star.** Hard to explain without reading (0001), and it punishes those who need help.

## Consequences

- The machine knows nothing of the switch: `RiverCrossing.tsx` leaves the hint out of what it draws, never out of what it saves.
- `hint.ts` searches backwards from the win, so it knows the best trip from every position. No solutions are stored, and a new level needs no change.
- Every safe trip can be undone, so there is always a hint to give. A new rule that breaks this needs another search; `hint.test.ts` plays every level by its hints, also after random trips.
- Three to five losses and twice the trips are guesses until we have watched children play: `hintAfterLosses` and `HINT_AFTER_TIMES_TRIPS` in `machine.ts`.
