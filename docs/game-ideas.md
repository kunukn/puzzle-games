# Ideas for a new turn-based puzzle game

These are ideas for the games on the platform. The theme is to guess the code or solve the puzzle in N steps, where each step reveals a clue.

## Who plays: everyone, including kids who can't read yet

Every game must be playable without reading. The rules are in [decision 0001](product/decisions/0001-play-without-reading.md).

## What the games share

- Each game has three parts of its own: the **pure rules** in `logic.ts`, an **XState machine** in `machine.ts` that runs `playing → won | lost`, and a board.
- The rest comes from `src/features/game-shell/`: the page layout, level picker and map, saved progress, help button and result. Languages are shared too. Every game has the same page and level picker ([decision 0014](product/decisions/0014-one-way-to-pick-levels.md)).
- In a deduction game, the type of feedback decides the reasoning. Mastermind's black and white pegs give counts without positions, so you narrow a set of possible codes. Arrows give direction, so you search by halving. Distances give geometry, so you triangulate. To get a game that feels new, change the feedback, not the theme.

## 1. Treasure Dig (first game)

A treasure is hidden somewhere on an 8×8 grid. You have N digs. Each dig reveals the **distance** to the treasure, or an arrow on easy.

- **The clue each step:** distance, so each dig rules out everything outside a ring of squares. Two or three digs pin the treasure down.
- **Reuse:** the page layout, level picker and result. The board is new.
- **Twist:** hide two treasures, and each dig only reports the nearer one. Measured since: mostly a longer search, hardly a harder one ([decision 0013](product/decisions/0013-treasure-dig-levels.md)).
- **Without reading:** easy shows an arrow or a hot/cold colour, with no digits. On harder levels, the squares at the dug distance light up, so the number explains itself. "King moves" distance gives square rings, which are easy to see on a grid.

## 2. Liar's Code

This is Mastermind, except **one feedback row in the game is a lie**. Hard mode could have one lie in every five rows.

- **The clue each step:** normal Mastermind feedback, but each row might be the lie, so you have to check rows against each other.
- **Reuse:** the shared page only. It needs a Mastermind board and scoring, one random lie, and a "mark as suspect" toggle on rows.

## 3. Safecracker

The secret is the numbers on 4 to 5 dials. Each turn you set all the dials and try the lock. For every dial you're told **higher, lower or correct**, plus a warmth hint showing how close the whole code is.

- **The clue each step:** a direction for each dial. You narrow each dial down by halving.
- **Reuse:** the shared page. The board is a row of dials, and arrows are quicker to read than Mastermind's pegs, which suits short games on a phone.
- **Twist:** linked dials, where turning one moves its neighbour by one notch. That makes setting up the next guess part of the puzzle.

## 4. The Swap Lock (sorting puzzle)

The secret is the right **order** of N coloured tokens. Each turn you swap two of them and see how many are now in the right place.

- **The clue each step:** the change in that count, which tells you something about the two tokens you just moved.
- **Reuse:** the shared page. A guess is a move, which makes this the most "turn-based" idea in feel.
- **Twist:** the feedback counts correct **neighbouring pairs** instead of correct places. It's harder and more abstract.

## 5. Lineup

The board shows 20 to 25 creatures, each with 4 traits (colour, shape, pattern, size). One of them is the secret. You pick a creature, and each trait is marked **match, close (one step off) or miss**.

- **The clue each step:** feedback for each trait, which filters the board. Creatures that no longer fit fade out.
- **Reuse:** the shared page. The board is a grid of creatures.
- **Why pick it:** it's the most visual and the easiest for new players. Original creature art would give it its own identity.

## 6. Chain of Locks (mini roguelike)

One run is **3 to 5 small codes in a row with a single shared guess budget**. Solving a lock early gives you a clue for the next one, for example "Lock 2 contains no colour from lock 1." Running out of guesses ends the run.

- **The clue each step:** normal feedback plus clues that carry over between locks. Saving guesses becomes a strategy.
- **Reuse:** Liar's Code's board and scoring, if that is built first. The machine gets a "run" layer around it.

## 7. Find 5 Mistakes (second game)

Two screens show the same grid, except for **five mistakes**. Tap each one, on either screen. There is no time limit, and wrong taps never lose the game; they only cost the star (0012).

- **The clue each step:** none. This is a comparing game, not a deduction game, so it gives players a break from the others.
- **Reuse:** the level picker, dock and result. The board is new.
- **Decoys:** the pattern is made of patches with a few lone odd squares that are the same on both screens, so an odd square alone proves nothing.
- **Without reading:** every level uses the same coloured shapes, with no digits; harder levels have more and smaller squares.

## 8. River Crossing (third game)

Ferry everyone across a river in a small boat, without leaving two together where one eats the other: the classic wolf, goat and cabbage puzzle. This family is called **river crossing puzzles**. Forty fixed levels, played in order; winning one opens the next.

- **The clue each step:** none. It is a planning game: everything is in sight, and the puzzle is the order of trips, above all daring to bring someone back.
- **Reuse:** the page layout, help button and result texts. Levels are fixed, with stars for few trips.
- **What makes a level hard:** seats, more than items. Leaving the shore safe needs enough seats to break up every eating pair, so levels are ordered by a solver's results, not by size. Every level is measured in [river-crossing/levels.md](river-crossing/levels.md).
- **Without reading:** the pairs show as pictures above the river, and empty seats show in the boat. The first level nudges what to tap.
- **Twist:** cows take two seats, a dog keeps the wolf away from the sheep, and a chick never sails alone. Not built: a weight limit.

## Summary

| Idea            | New thinking for the player              | Build effort | Daily-friendly   | Without reading                         |
| --------------- | ---------------------------------------- | ------------ | ---------------- | --------------------------------------- |
| Treasure Dig    | High: triangulating a position           | Medium       | Very             | Yes: arrows, hot/cold, lit rings        |
| Liar's Code     | Medium: checking rows against each other | Medium       | Yes              | Partly: "one row lies" needs explaining |
| Safecracker     | Medium: narrowing by halving             | Low–medium   | Very             | Yes: arrows; dials can show pictures    |
| Swap Lock       | High: moves instead of guesses           | Medium       | Yes              | Yes: the count can be shown as stars    |
| Lineup          | Low–medium: filtering by traits          | Medium (art) | Yes              | Yes: the most visual idea               |
| Chain of Locks  | Medium: managing a budget                | Medium–high  | Partly           | No: carried-over clues are sentences    |
| Find 5 Mistakes | Low: comparing two pictures              | Medium       | Yes              | Yes: coloured shapes only               |
| River Crossing  | High: planning ahead, undoing progress   | Medium (art) | No: fixed levels | Yes: rules and seats are pictures       |

## Recommendation

Build **Treasure Dig** first: it plays without reading and the board teaches the rule. Good next picks are **Safecracker** (cheap and fast to play) and **Lineup** (the most visual). Oracle was dropped: its questions are sentences, so it needs reading.
