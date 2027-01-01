# 0008 — River Crossing's hint comes when a player is stuck, shows one trip and costs nothing

- **Updated:** 2027-01-01

## Context

A child can get stuck on a level, and winning it is the way to the next one. A loss already shows who ate whom, so a stuck child mostly knows the rule and misses the trick, such as bringing the sheep back.

## Decision

A light bulb in the dock shows the next trip.

- **It comes late,** unless Settings says otherwise: after three losses on a level with a score (0005) below 6, four below 10 and five from there, or once a game takes twice the fewest trips, since some children sail back and forth without ever losing. It stays, also after another loss, until the level is won or left, or the player starts over in the middle of a game.
- **Starting over puts it away,** for those who don't want it now, without a trip to Settings. It comes back the same way it came the first time. Before it is offered, starting over forgets no losses, so a child who often starts over still gets it. "Play again" after a loss is in the same place, so a double tap there doesn't count as starting over.
- **One trip per tap.** The right animals pulse, then the sail button. The child still makes every move.
- **Out before in:** whoever should leave the boat pulses first. While the boat is full, a tap on someone ashore would do nothing.
- **It follows the child.** The trip is worked out again after every tap, and between equally good trips it takes the one closest to who is in the boat. Taking the other of two wolves is never wrong.
- **It is the best trip:** the fewest trips from here, then the fewest animals carried, so that following it earns three stars (0003).
- **An orange ring, like the pressed light bulb's,** goes around whatever pulses, so the two belong together without words. It has a white edge, since orange alone fades on grass and water, and the same orange in dark mode, as the scene keeps its colours. Only the hint is orange: level 1 teaches with a white finger (0001).
- **Settings has a choice of three,** only on this game's page:
  - **Off,** for those who want to work it out alone. It takes the light bulb and the rings away at once. The finger and the pulses that teach the controls stay: they aren't hints.
  - **Stuck,** the default: it comes late, as above. The game keeps count in the other two as well, so an earned hint is there on coming back to this one.
  - **Always,** for those who want help at hand, such as a small child or a grown-up playing along. The light bulb is there from the first move and stays when starting over. It still waits for a tap and shows one trip: rings that came by themselves would play the game for the child.
- **It costs no stars.** With reduced motion the ring is there without the pulse.

## Alternatives considered

- **Pointing out who can't be left together.** Every loss already does.
- **Showing the whole solution.** Leaves nothing to work out.
- **A hint from the start for everyone.** Too easy a way out for a child who hasn't tried yet, so it has to be chosen in Settings.
- **A hint that costs a star.** Hard to explain without reading (0001), and it punishes those who need help.

## Consequences

- The machine knows nothing of the setting. It keeps whether a hint is earned and shows one whenever asked; `RiverCrossing.tsx` decides whether the light bulb is there to ask with.
- `hint.ts` searches backwards from the win, so it knows the best trip from every position. No solutions are stored, and a new level needs no change.
- Every safe trip can be undone, so there is always a hint to give. A new rule that breaks this needs another search; `hint.test.ts` plays every level by its hints, also after random trips.
- Three to five losses and twice the trips are guesses until we have watched children play: `hintAfterLosses` and `HINT_AFTER_TIMES_TRIPS` in `machine.ts`.
