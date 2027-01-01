# 0001 — Every game can be played without reading

- **Updated:** 2027-01-01

## Context

The games are for everyone, not only kids. But many of the kids can't read yet, or know only simple words.

## Decision

Pictures, colours, arrows and animation carry the rules and the clues, and sound may help (0006). Text is never needed to play.

- **Any text is a few simple words**, such as "You won!", next to a picture that says the same thing.
- **The board teaches the rule.** A new player works it out by trying. The "?" help is there for those who want it, pictures first.
- **A finger teaches the controls,** on River Crossing's first level: it taps the sheep, then the sail button. That button comes only once the sheep is aboard, so there is one thing to tap at a time and the boat can't leave empty. If the sheep gets off again, the finger goes back to it. It stays away once the level is won, and holds still with reduced motion.
- **An arrow teaches that two sides trade places,** on the first River Crossing level where they do (0005), as the faded pictures alone didn't tell the first person who tried it. It leads from the sheep to its faded picture, and shows only once the boat is where the sheep is: until then the level is like any other. It goes when the sheep boards, and stays away once the level is won. The sheep always stands on the left there, or the arrow would run through the boat.
- **A tap on a rule explains it.** River Crossing's rule signs each open small scenes of what goes wrong and what is fine, with a short sentence beside each. The trip dots do the same for the stars. Their texts don't name the orange: it is yellow in dark mode, and the picture shows it.
- **A book shows everyone in the game.** River Crossing's catalog has all characters as pictures; a tap on one shows what it does, in the same small scenes. It includes those of later levels. The button is beside the game's name and comes with the first win, so a new player has one thing less to look at.
- **The next step is where the child is looking.** River Crossing's sail button is on the water, ahead of the boat, not in the dock.
- **A tap on someone the boat has left behind points at the boat.** In River Crossing only those on the boat's shore can board. A tap on the other shore pulses the sail button until the next move: fetch them first. Without it, the tap did nothing and looked like a fault. The button doesn't pulse while the boat can't leave, as the boat then shows why (0002), nor while a hint points elsewhere (0008).
- **A tiny shake means "no".** In River Crossing, tapping the same item again when it can't board, because the boat is full or on the other shore, shakes it. The grey sail button does the same while the boat can't leave. The first tap doesn't: it may be a slip, and on the far shore it already points at the boat. No shake with reduced motion. A soft knock comes with it (0006), also with reduced motion.
- **A slide is a tap.** In River Crossing, a finger that lands on an animal taps it as it lifts, however far it slid and whichever way. A new player slid the sheep towards the boat and nothing happened; even a tap that slipped a little did nothing. A move made by mistake costs one more tap. The sail button does the same, so that everything in the scene answers alike; there, a slip sends the boat off. The price: the page doesn't scroll from an animal or the sail button, only from beside them.
- **Every finger counts.** In River Crossing, two animals tapped at the same time both board, in the order the fingers lift, and a thumb resting on the screen doesn't block a tap. Browsers ignore both by themselves, which looked like a fault. The "?" help tells of it on a touchscreen, only on levels where two can board together; it says two fingers are faster, but not that a clock runs (0003). The price: a pinch that starts on an animal doesn't zoom the page; one beside the animals does.
- **Numbers are only a step up.** Easy levels use no digits. Harder levels may use small numbers, ideally shown as dots too. The exception is the difficulty score (0014), on every level of every game: small, under the level's name, after a word such as "Easy", since both are for grown-ups and never needed to play. The help has the word "Difficulty" beside the number, and in River Crossing the recommended age.
- **Only deleting progress asks first.** In a game's settings the button deletes that game's progress only (every game has it); on the landing page it deletes every game's, and the question says so. It can't be undone and is meant for a grown-up, so a dialog that needs reading helps there: it starts on "Keep", and a tap beside it does nothing.
- **A crash looks like the game, too.** A face, a few words and two buttons: a big one that reloads the page and one to the landing page. No error text, which would only scare a child; it is in the browser's console.
- **Nothing asks for typing.** Not even a name after a win.

## Alternatives considered

- **The help opening by itself on the first level where two sides trade places.** Built and replaced on 2026-12-29: it covers the board before the first move, when there is nothing to use it on yet.
- **Only a pulse on River Crossing's first level.** Replaced by the finger on 2027-01-01: a new player didn't understand what to do. The green sail button drew more attention than the sheep, and after an empty trip nothing pulsed any more.
- **The animal follows the finger, and boards only when let go over the boat.** A real drag needs a place to aim for, and everything a tap does already would need a second way.
- **Oracle**, a game of asking questions. Dropped: its questions are sentences.
- **Digits on the harder levels of Find 5 Mistakes.** Replaced by the same icons on every level, so kids who don't know numbers can play all of them.
- **Asking before a level change ends the game.** A dialog needs reading, and games are short, so the new level starts at once.
- **River Crossing's sail button in the dock.** Children filled the boat, kept looking at it and didn't find the button. Having it in both places only added a second big button for the same thing.
- **The sail button left of the captain.** Little room on boats with three seats: about 41px.
- **The catalog's button in the corner of River Crossing's scene.** A shore with five animals in a row has one right there. In the dock, it would crowd the trip dots and the hint.
- **Catalog characters locked until they are met.** Something to collect, but the catalog is there to look things up.

## Consequences

- New ideas are judged on this first; see the "Without reading" column in `docs/game-ideas.md`.
- Counts and clues show as dots or pictures: `TripDots` and Treasure Dig's dice dots (`ClueMark`).
- Picture-only buttons still need a name for screen readers, so `GameButton` requires a `label` (0004).
- Little text means little to translate, which keeps 14 languages manageable.
