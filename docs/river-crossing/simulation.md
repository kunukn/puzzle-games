# Simulated players on River Crossing

A test of the levels' order: a script plays every level the way people might, mistakes and all, and compares how long that takes with the score ([decision 0005](../product/decisions/0005-river-crossing-levels.md)). Run on 2026-12-30 with 1,000 plays per level and player. Level numbers are of that day. To run it again: `pnpm simulate-players`, which writes its tables to `.temp/simulation/`. The code is `scripts/simulate-players.ts`.

**It can't tell** whether a level is fun, or whether a child understands the pictures. And it counts trips, not time spent thinking, so a level with many options may be harder than it says.

**It is probably too kind to levels with a rule to learn,** such as the owl's, the skunk's and the lion's. The players miss every rule equally often, but "the wolf eats the sheep" is easier to guess than "the owl wakes up with two others". In a study with four stories for one puzzle, the story changed how many illegal moves people made, but not how many legal ones they needed (Jeffries and others, below).

## What it showed

- **The order is good.** The players agree with the score at 0.96 (Spearman; 1 is the same order), and at 0.93 to 0.98 with any one dial moved. Part of that is no surprise: a long level takes them long, and the score counts trips too.
- **Trading places is harder than its score.** All 14 levels that do it land higher than their score puts them. They take about twice as many trips as other levels with the same numbers.
- **Short levels with many options are easier than their score.** So 169 (`sparrow-wolf-skunk`) and 114 (`geese-and-owl`) are about equal, as the score before 2026-12-30 had them. This is where not counting thinking time matters most.
- **The classic (49) is harder than its score,** place 85 instead of 45. Every trip is forced, but the right one feels like a step back.
- **Levels 1 to 20 hold no trouble:** the young child loses once in about five levels, and takes hardly more trips than needed. It is once per level from about 41.
- **Hard isn't dull.** 179 (`lion-geese-cows`) is the eighth hardest here, and a person who played it finds it fun.

No level or score was changed. Only real players can say who is right.

## Turning

A person described 179 as "rotating something slowly". The script measures that as **swaps**: landings where someone gets off and someone else gets on. Fetching animals one by one has few.

| Level                                                          | Trips | Brought back | Swaps | Reads the same backwards |
| -------------------------------------------------------------- | ----- | ------------ | ----- | ------------------------ |
| 200 `lion-cheeses-cows`                                        | 13    | 6            | 6     | yes                      |
| 179 `lion-geese-cows`                                          | 15    | 6            | 5     | yes                      |
| 187 `lion-geese-owl`                                           | 13    | 8            | 5     |                          |
| 193 `lion-geese-mice`                                          | 13    | 7            | 4.5   |                          |
| 197 `dog-cow-skunk-owl`                                        | 11    | 3            | 4.5   |                          |
| 176 `sparrow-cats-cows-lion`                                   | 11    | 6            | 4     | yes                      |
| 199 `lion-dogs-hen-cat`                                        | 13    | 7            | 3     |                          |
| 184 `lion-roosters-mouse`                                      | 9     | 7            | 3     |                          |
| 188 `roosters-hens-skunk`                                      | 9     | 6            | 2.3   |                          |
| 180 `roosters-three-chicks`                                    | 11    | 5            | 2     |                          |
| 17 trips, not a level ([theory](theory.md#the-longest-levels)) | 17    | 6            | 3.5   |                          |

Swaps are an average over the best solutions. Levels that trade places are left out: they swap more by nature, up to 7.5 on 192 (`trade-lion-and-sparrow`).

**A guess to test:** whoever likes 179 likes 200 and 176 too, and finds 180 and 188 more like fetching.

## Pairs to play

In each pair the score calls the first level harder and the players the second, whatever the dials. Play both, in any order, and note which was harder.

| Harder by the score               | Harder for the players                |
| --------------------------------- | ------------------------------------- |
| 51 `sheep-and-hens` (4.4)         | 33 `lion-chick-skunk` (3.0)           |
| 79 `sparrow-two-cats` (5.6)       | 49 `classic` (4.0)                    |
| 76 `hens-cats-owl` (5.6)          | 48 `classic-cow` (4.3)                |
| 82 `wolf-mouse-chick` (5.6)       | 59 `geese-one-seat` (4.5)             |
| 84 `sparrow-elephant-chick` (6.5) | 81 `lion-two-mice-elephant` (5.6)     |
| 101 `lion-sheep-owl` (6.6)        | 65 `skunk-cat-cow` (5.0)              |
| 109 `cats-and-hen` (6.9)          | 72 `trade-owl-and-geese` (5.5)        |
| 121 `lion-dog-mice-cheese` (7.5)  | 97 `dog-and-cat` (6.5)                |
| 134 `fox-cats-geese` (8.2)        | 77 `trade-guard-dog` (5.6)            |
| 145 `dogs-and-cats` (9.2)         | 113 `trade-cat-and-mouse` (7.0)       |
| 163 `roosters-cats-chick` (11.3)  | 140 `trade-lion-hen-cat` (8.9)        |
| 169 `sparrow-wolf-skunk` (11.7)   | 143 `trade-wolf` (9.1)                |
| 183 `chick-and-mice` (12.8)       | 171 `trade-chick-and-elephant` (11.7) |
| 199 `lion-dogs-hen-cat` (14.9)    | 189 `trade-geese-and-skunk` (12.8)    |

If people side with the players, the score needs a point or two for trading places and less weight on choice.

## The players

| Player      | Thinks ahead | Knows again          | Misses that a trip loses |
| ----------- | ------------ | -------------------- | ------------------------ |
| Young child | not at all   | the last position    | 35%                      |
| Older child | not at all   | the last 3 positions | 15%                      |
| Adult       | one trip     | the last 6 positions | 5%                       |

- All three like trips that bring more items home, dislike going back to a position they know again, and pick by chance, the better-looking trips more often.
- After a loss they start over, and miss that same rule half as often from then on.
- Two sheep are one choice: "a sheep". Whoever is alike can be swapped without changing the puzzle, as Elena Efimova shows for the couples and the missionaries in [River Crossing Problems: Algebraic Approach](https://arxiv.org/abs/1802.09369) (2018).
- They follow the game's own rules (`logic.ts`), and the script stops if a level needs other than its `minTrips`.

**What is known about people** and used here:

- People prefer moves that bring them closer to the goal, use their memory of the game, and don't always see that a move is illegal. The model of Jeffries, Polson, Razran and Atwood ([A process model for Missionaries-Cannibals and other river-crossing problems](<https://doi.org/10.1016/0010-0285(77)90015-9>), 1977) is built from these three, and so are the players. Only its abstract is read: the rest costs money.
- In missionaries and cannibals there is one step where two have to come back, and about a third of people undo their last trip instead ([a summary](http://cognitivepsychology.wikidot.com/problem-solving:hobbits-and-orcs) of the same paper). That sets how much the players dislike going back. It also says that people hardly think ahead: a player who looks two trips ahead goes back there in 7% of the games. The script's version of that puzzle has 11 trips and 4 shortest solutions, as in Efimova's paper.
- On 35 Sokoban puzzles, a player like these predicted how long people took better (0.76) than the shortest solution did (0.30) or moves away from the goal (0.52). The number of positions said nothing (-0.11). By order alone, moves away from the goal did slightly better than the player, 0.69 against 0.66 (Jarušek and Pelánek, [Human Problem Solving: Sokoban Case Study](https://www.fi.muni.cz/reports/2010/abstract/FIMU-RS-2010-01.html), 2010).

Everything else about the players is a guess. No one has measured children on this game. A language model is no better as a player: it may know the classic by heart, and fails for other reasons than a child.
