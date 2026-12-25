# 0005 — River Crossing levels are measured, never repeated, and rise in waves

- **Updated:** 2026-12-25

## Context

River Crossing has 40 levels and may grow to about 100. The first 20 were ordered by feel and by their fewest trips. Measuring them showed two that repeated an earlier one with other animals, and a difficulty that jumped up and down.

## Decision

Every level is measured by a solver, and the measurements guide which levels we pick and in what order.

- **Score:** log2(trips at random) + items brought back, explained in [theory.md](../../river-crossing/theory.md). Under 5 is easy, under 7 medium, under 9 hard, the rest very hard.
- **No repeats:** no two levels have the same fingerprint, whatever the animals are.
- **Few lookalikes:** at most three levels per shape, and never two in a row.
- **Waves:** chapters of ten. Each climbs to its hardest level at the end, and the next starts easier. Each peak is higher than the last. Within a chapter the score may drop to introduce something new, such as the cow.
- **New rules before more animals:** a chapter is built around a new idea. Chapter 3 brings the guard dog: the wolf leaves the sheep alone on a shore where a dog is too. Chapter 4 brings the chick, who never sails as the only passenger.
- **The chick is about the boat, not the shore.** Nobody eats it, and any other passenger is company, another chick too. The boat simply doesn't leave: nothing is lost and no trip is counted. A chick level has no cat and no fox, since a child would expect them to eat it.
- **A rule never changes an old level.** Who eats whom, and who guards whom, is the same on every level.
- **Winning a level opens the next, but a switch in Settings opens them all**, for anyone who wants to skip ahead. It is off at first and touches no stars, so turning it off brings the locks back as they were.
- **The line-up is random:** each start draws the order of the kinds on the shore anew, with one kind always side by side. It changes nothing in the puzzle, only where the items stand.
- **A person picks:** the solver suggests, but every level is played before it is added.

## Alternatives considered

- **Order by the number of animals or trips.** Neither says enough: a spare seat makes seven animals easier than five, and the classic takes 7 trips with three.
- **A score that rises on every level.** Never lets a child rest or meet a new idea on an easy level.
- **A fixed line-up, big animals last.** The same picture on every try, so a solution could be learned as places to tap.
- **Every item shuffled on its own.** Two of a kind could end up apart, which makes a shore harder to take in.
- **Generated levels without a pick.** Free of repeats on paper, but many would feel alike.
- **More of the same animals to reach 100.** Adds puzzles but hardly any shapes; the guard dog alone more than tripled them.
- **A guard dog of its own kind.** Two dogs to tell apart. The dog that chases the cat has two jobs instead, which makes the best puzzles.
- **A dog that also keeps the fox from the hen.** Measured for chapter 4: with seven items it gives only 59 puzzles that today's animals can't already make, against the chick's 579, since fox, hen and dog play like wolf, sheep and dog. No level has a fox, a hen and a dog together, so it can still come later.
- **A cat that eats the chick.** Even more new puzzles, but two new rules at once. Still possible later, as no level has both.
- **Losing when the chick sails alone.** Harsh for a rule that can be shown before the boat leaves.
- **Arrows from chapter to chapter on the level map.** Hides the other chapters and their stars, and a far one takes many taps.
- **One long, scrolling level map.** 20 rows at 100 levels.

## Consequences

- `docs/river-crossing/levels.md` lists every level with its measurements and a solution. It is generated: after changing a level, run `pnpm test:run analysis -u`, or the tests fail.
- `analysis.test.ts` checks the rules on repeats, shapes and waves.
- A chapter is full at ten, so a level added inside it replaces another: `wolves-sheep-cow` took the place of `two-hens-cow`, the third of its shape. Pushing the rest along instead would move the chapter's peak into the next one.
- A level id is never reused for another puzzle: `two-wolves`, `chain` and `two-hens-cow` were removed, and may still be in a player's saved progress. Their stars no longer count.
- Levels can be reordered freely, since stars are saved by id. The level last played is saved by number, so a returning child may open on another level once.
- The score is a guess until we have watched children play. Changing it means editing this record, `score` and `difficultyOf` in `analysis.ts`, and `levelsDoc.ts`.
- The level map shows one chapter at a time, opened on the current level's. A tab per chapter has its level numbers and the stars earned there, or a lock (0001). Ten chapters fit in two rows of tabs, also at 320px.
