# 0014 — Every game has the same page and the same level picker

- **Updated:** 2026-12-31

## Context

River Crossing got numbered levels with a map. The other two games had one to four stars to pick from and a high-score list, so a child who knew one game had to learn the next. Since 2026-12-29 all three work the same way.

## Decision

A game's page, its way through the levels and its end look and work the same in every game. Only the board, the game's own buttons and what earns a star differ. A new game follows this from the start.

### The page, top to bottom

1. **One row:** the game's name, then its buttons, "?" and Settings (0004).
2. **The level picker.**
3. **The board.**
4. **The dock:** the game's controls while playing, the result once a level ends. Both are equally tall, so the board stays put.

The board and the dock fit in the window without scrolling on an upright phone from 360×640 up.

### The level picker

- **One bar: back, the level, forward.** The arrows go one level at a time. The middle shows "Level 3", what was earned on it and the best win's time (0003), and opens the level map.
- **How hard the level is stands under its name,** small and grey: a word and a number, "Easy · 1.0". A bare number doesn't say what it measures, or whether it is low. The words are Easy, Medium, Hard and Tough, one short word each where the language has one, as the line has to fit at 360px. Under 5 is easy, under 7 medium, under 9 hard, the rest tough. Every game uses this scale, but works out its own score (0005, 0012, 0013).
- **Another level starts at once,** also in the middle of a game. A question would need reading (0001).
- **A game opens on the level last played,** or on the first not yet won if that one is locked.
- **A link can open a level,** `/river-crossing?level=100`, also a locked one: whoever types it may peek. The number then leaves the address, so that a reload carries on with the current game (0009). Only River Crossing has it so far, for trying out levels from its debug page.

### The level map

- **Ten levels to a page,** called a chapter, with a tab for each. It opens on the current level's chapter. A tab has its level numbers and what was earned there, or a lock. Chapters are only pages: they don't start easy or end hard.
- **A level shows** its number, what was earned and the best time, or a lock. An orange ring marks the one in play.
- **The last level may have a round number of its own,** with places left open before it for levels to come. River Crossing went from 195 to 200 until its four open places were filled on 2026-12-30, so no level has one now. An open place is a dashed outline without a number, like an empty seat in the boat. It can't be tapped, the arrows skip it, and it isn't counted as a level.
- **A crown marks a chapter with every level won:** bronze for that alone, silver with all the stars on at least 7 of its 10 levels, gold with all the stars on every one, when nothing is left to earn. All the stars are three in River Crossing and one in the other games. A shorter chapter needs as large a part for silver, so 5 of 7. It takes the place of the count on the tab.

### What a level earns

- **The outline of a star is a star still to win; a filled one is won.** Up to three where a level has a known best answer (River Crossing), else one.
- **With one star, a tick beside its outline** says the level is won, but not yet at its best. A tick alone, tried first, looked like another kind of prize.
- **Careful play can always earn the star,** and speed never counts. The "?" help says what it takes.
- **What is won is never lost:** only the best win is kept.

### Going on

- **After a win the big green button is the next level;** playing it again stands beside it. After a loss, or on the last level, the big one is play again.
- **All levels are open,** so everyone starts where it is fun for them. "Open all levels" in Settings closes them, for those who like to earn the next one: then a win opens it. It is one setting for all games and touches no stars.
- **Delete progress** in a game's settings deletes that game's only (0001).

## Alternatives considered

- **Stars to pick the difficulty** (★, ★★, ★★★). The other games' picker until 2026-12-29. Fine for three or four levels, but there is no room for more, and nothing to come back for.
- **Each game its own picker.** Could fit the game better, but every game would have to be learned, and built, on its own.
- **Locks unless the switch is on.** The rule until 2026-12-26. A child good at puzzles had to win dozens of easy levels first, and few find a switch in Settings.
- **A page of its own for the levels.** One more step before playing, and the board out of sight.
- **Arrows from chapter to chapter on the level map.** Hides the other chapters and their stars, and a far one takes many taps.
- **One long, scrolling level map.** 20 rows at 100 levels.
- **"Difficulty: 1.6" under the level's name.** Longer, on a line with little room at 360px, and it doesn't say whether 1.6 is low. The "?" help has it.
- **"Very hard" instead of "Tough".** Too wide at 360px in Russian and Japanese. Languages without a natural single word still say "very hard".
- **An icon beside the score.** A gauge says speed, and drew more attention than the number. Others turn into blobs at that size.
- **A gold outline, a gold tab or three stars for a perfect chapter.** The level in play already has an orange ring, gold competes with the green of the chosen tab, and three stars can look like less than the "28" beside them.
- **A crown worth the chapter's weakest level:** silver for two stars on every level. Built and replaced on 2026-12-30: two stars are rarely hard to get, so silver was too easy, and one bad level turned nine perfect ones into bronze.
- **Silver by the chapter's stars together,** such as 25 of 30. Harder to work out from the map than counting full rows of stars, and it could give a crown to a chapter with a level not yet won.
- **The count beside a silver or bronze crown.** More to read on a small tab, and the map below shows each level's stars.
- **A gold medal on a ribbon for a perfect chapter,** used at first. The ribbon took almost half the height, so the gold and its star were tiny at 22px. The crown was picked from eight, among them a coin, a rosette, a trophy and a ship's wheel; most were busy or dull in dark mode at that size.

## Consequences

- The shared parts are in `src/features/game-shell/`; `MEMORY.md` ("Numbered levels") lists them. Change them there, never in one game.
- A new game brings a board, levels with an `id` and a `score`, and a rule for the star. A game with one star per level needs no picker or result of its own: `treasure-dig` is the smallest example to copy.
- Progress is saved by level id, so levels can be reordered, but an id is never renamed or reused.
- Sixteen chapters take four rows of tabs at 360px, and the map still fits on a phone.
- On a phone held sideways, the boards of Find 5 Mistakes and Treasure Dig don't fit yet.
