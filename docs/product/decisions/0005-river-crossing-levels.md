# 0005 — River Crossing levels are measured, never repeated, and climb steadily

- **Updated:** 2026-12-26

## Context

River Crossing has 70 levels and may grow to about 100. The first 20 were ordered by feel and by their fewest trips. Measuring them showed two that repeated an earlier one with other animals, and a difficulty that jumped up and down. Then each chapter of ten restarted easy, so level 31 was easier than level 3. A player at level 20 expects it to be harder than level 12.

## Decision

Every level is measured by a solver, and the measurements guide which levels we pick and in what order.

- **Score:** log2(trips at random) + items brought back, explained in [theory.md](../../river-crossing/theory.md). Under 5 is easy, under 7 medium, under 9 hard, the rest very hard. The "?" help shows it, small and in a corner.
- **No repeats:** no two levels have the same fingerprint, whatever the animals are.
- **Few lookalikes:** at most three levels per shape, and never two in a row.
- **A steady climb:** no level is easier than the one eight before it, none is more than 1 point below the hardest so far, and none goes above 12.5. The small dips leave room to introduce something new on an easier level, and to keep lookalikes apart.
- **At most four signs in the rule strip,** the chick's heart included. More would take a second line at 360px and push the buttons out of view.
- **Chapters are only pages** of ten on the level map. They don't start easy or end hard.
- **New ideas come early, on easy levels,** one at a time where the levels allow it. Later levels combine what is known.
- **A new level goes where its score fits,** never at the end just because it is new.
- **The guard dog:** the wolf leaves the sheep alone on a shore where a dog is too.
- **The chick** never sails as the only passenger. Any other passenger is company, the cat and another chick too. The boat simply doesn't leave: nothing is lost and no trip is counted.
- **The cat eats the chick** on a shore, like any other pair. A chick level has no fox, since a child would expect it to do the same.
- **A rule never changes an old level.** Who eats whom, and who guards whom, is the same on every level.
- **Winning a level opens the next, but a switch in Settings opens them all**, for anyone who wants to skip ahead. It is off at first and touches no stars, so turning it off brings the locks back as they were.
- **The line-up is random:** each start draws the order of the kinds on the shore anew, with one kind always side by side. It changes nothing in the puzzle, only where the items stand.
- **A person picks:** the solver suggests, but every level is played before it is added.

## Roadmap to 100

Levels 71 to 100 come in batches of ten, each its own task, and are woven into the climb. Measure an idea first, then play its levels before adding them. More puzzles and shapes are counted against what today's animals can already make ([theory.md](../../river-crossing/theory.md)).

| Batch | Idea                                    | What we know                                                                                        |
| ----- | --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 8     | The dog also keeps the fox from the hen | 195 more puzzles, 46 more shapes: a small twist. With at most four pairs 175 and 34, none under 5.7 |
| 9     | Whatever children liked best            | Decide after watching them play                                                                     |
| 10    | The hardest ones, mixing all rules      | Little room: level 70 is at 12.5                                                                    |

Batch 7 used today's animals, in ten shapes no level had yet. It was meant to be the island, which waits until it has a rule of its own (see the alternatives).

Give each new idea two or three easy levels. Only 116 easy puzzles are left, so spread them out.

## Alternatives considered

- **Waves: every chapter of ten restarts easy and climbs to a hard end.** The rule until 2026-12-26. It gave a rest and an easy start for every new idea, but 18 of 32 levels were easier than the one eight before them, which felt random.
- **New levels at the end.** The hardest level is at 12.5 and nothing with eight items goes above 13.3, so a climb can't go on there.
- **Nine or ten items on a shore.** Lifts the hardest score to almost 16, but the shores get crowded and the levels very hard for children.
- **Order by the number of animals or trips.** Neither says enough: a spare seat makes seven animals easier than five, and the classic takes 7 trips with three.
- **A score that rises on every level.** No room to meet a new idea on a slightly easier level, or to keep lookalikes apart.
- **A fixed line-up, big animals last.** The same picture on every try, so a solution could be learned as places to tap.
- **Every item shuffled on its own.** Two of a kind could end up apart, which makes a shore harder to take in.
- **Generated levels without a pick.** Free of repeats on paper, but many would feel alike.
- **More of the same animals to reach 100.** Adds puzzles but hardly any shapes; the guard dog alone more than tripled them.
- **An island, a third place to land.** Measured for batch 7, on puzzles of up to five items with one or two seats: 191 of 209 take as many trips as before, 2 take fewer, and only 3 become solvable. A lot of work on the rules, solver and scene for a place that is seldom needed. Bigger puzzles weren't measured.
- **A guard dog of its own kind.** Two dogs to tell apart. The dog that chases the cat has two jobs instead, which makes the best puzzles.
- **A dog that also keeps the fox from the hen.** Measured for chapter 4: with seven items it gives only 59 puzzles that today's animals can't already make, against the chick's 579, since fox, hen and dog play like wolf, sheep and dog. No level has a fox, a hen and a dog together, so it can still come later.
- **Losing when the chick sails alone.** Harsh for a rule that can be shown before the boat leaves.
- **Arrows from chapter to chapter on the level map.** Hides the other chapters and their stars, and a far one takes many taps.
- **One long, scrolling level map.** 20 rows at 100 levels.

## Consequences

- `docs/river-crossing/levels.md` lists every level with its measurements and a solution. It is generated: after changing a level, run `pnpm test:run analysis -u`, or the tests fail.
- `analysis.test.ts` checks the rules on repeats, shapes and the climb, and that each level's stored `score` is the measured one. The solver stays out of the app.
- A level can be added anywhere; the rest move along. Batches of ten keep the last page of the level map full.
- The score doesn't know how new an idea is, so an order that measures well still has to be played. The classic went from level 4 to 30.
- A level id is never reused for another puzzle: `two-wolves`, `chain` and `two-hens-cow` were removed, and may still be in a player's saved progress. Their stars no longer count.
- Levels can be reordered freely, since stars are saved by id. The level last played is saved by number, so a returning child may open on another level once; if that one is locked, on the first not yet won.
- The score is a guess until we have watched children play. Changing it means editing this record, `score` and `difficultyOf` in `analysis.ts`, `levelsDoc.ts`, and the `score` of every level in `logic.ts`.
- The level map shows one chapter at a time, opened on the current level's. A tab per chapter has its level numbers and the stars earned there, or a lock (0001). Ten chapters fit in two rows of tabs, also at 320px.
