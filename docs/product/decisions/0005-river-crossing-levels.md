# 0005 — River Crossing levels are measured, never repeated, and climb steadily

- **Updated:** 2027-01-02

## Context

River Crossing has 267 levels. The first 20 were ordered by feel and by their fewest trips. Measuring them showed two that repeated an earlier one with other animals, and a difficulty that jumped up and down. Then each chapter of ten restarted easy, so level 31 was easier than level 3. A player at level 20 expects it to be harder than level 12.

## Decision

Every level is measured by a solver, and the measurements guide which levels we pick and in what order. How a player picks a level, the level map and the locks are the same in every game (0014).

- **Score:** (choice + fewest trips + items brought back) / 2, explained in [theory.md](../../river-crossing/theory.md). Under 5 is easy, under 7 medium, under 9 hard, the rest very hard. It is always in view in the level picker (0014), so whoever tries the levels can compare them while playing.
- **Choice is what makes a player think:** how many safe trips there are for each good one, added up over a best solution. Twice as many adds a point, and a trip that is forced adds none. Undoing the last trip is no option, and neither is a trip that loses at once.
- **Length and choice share the score.** A long level can have fewer options, and a short one many. Long and wide open is too hard: the cap below stops it.
- **Mostly forced levels are rare.** On a level of 7 trips or more, less than 70% of the trips are forced, but for one in any ten levels. A level with nothing but forced trips has at most 7: the classic is such a level, and lives from its one surprise.
- **A recommended age**, like the sign on a box of Lego, follows from the score: easy is 5+, but 6+ from a score of 4, medium 8+, hard 10+ and very hard 12+. It means that many children of that age can start on such levels alone, not that every child solves them. It is only in the "?" help, beside the difficulty, and locks nothing.
- **No repeats:** no two levels have the same fingerprint, whatever the animals are. In a boat with two seats a cow always sails alone, so there it counts as a skunk, unless there is food, which may join the skunk, or a sparrow, which may join the cow. The same goes for an elephant. Nor do two have the same maze: the same positions with the same safe trips between them. That catches a rule that never decides anything on a level, which a fingerprint can't. It only shows when another level has the same maze, so the owl has a rule of its own: every owl level has a trip that only the owl loses. The lion and the raccoon have the same. One pair stays: `mouse-cheese-cow` (5) and `two-roosters` (12) are one maze, but each shows an animal for the first time.
- **Few lookalikes:** at most four levels per shape, and never two in a row.
- **As many of one kind as a level likes** (the owner, 2027-01-02): no animal or food has a maximum, so six mice and two cats, or four lions, are fine here and there. All it takes is a level that can be solved and isn't boring. Boring is a crowd that is only ferried over, load after load. Fun is a crowd that does something: six budgies that all fly at once, or lions that can't be left together. If a kind has too few looks, draw more. The rules for several follow from the rule for one: two raccoons watch each other, two lions scare each other, a boat carries one rider, and only one small animal hides on a shore.
- **A steady climb:** no level is easier than the one eight before it, none is more than 1 point below the hardest so far, and none goes above 16. The small dips leave room to introduce something new on an easier level, and to keep lookalikes apart.
- **On some levels the two sides trade places:** some start on the far shore and belong on the near one, and everyone else the other way round. All rules stay the same, only the goal differs, and the level is won once everyone is home, wherever the boat is. A kind is on one side only, so nobody wonders which sheep goes where, and nobody is in trouble before the first trip. Each shore shows faintly who belongs there (0002). "Brought back" then counts whoever is taken away from home, from either shore.
- **On some levels someone is home already:** they start on the far shore, belong there, and have to come back to help the others. A cat fetches the budgies by scaring them over, a hen is company for the chick, and corn gets a donkey aboard. Fetching them counts as "brought back", so the stars and the score work as on every level. No sign or faded picture is needed: everyone belongs under the flag, as always. A kind is on one side only, nobody there is in trouble before the first trip, and the two sides never trade places too. On every such level the fewest trips can't be reached without their help.
- **At most four signs in the rule strip,** the chick's, the skunk's, the sparrow's, the owl's and the lion's included. More would take a second line at 360px and push the buttons out of view.
- **New ideas come early, on easy levels,** one at a time where the levels allow it. Later levels combine what is known.
- **A new level goes where its score fits,** never at the end just because it is new.
- **The guard dog:** the wolf leaves the sheep alone on a shore where a dog is too.
- **The chick** never sails without an animal beside it. Any animal is company, the cat and another chick too, but food isn't: with only corn or cheese it is still alone. The boat simply doesn't leave: nothing is lost and no trip is counted.
- **The skunk** never sails with another animal: it stinks, and they mind. Food doesn't, so corn and cheese may share its boat. With an animal beside it the boat doesn't leave, as with a chick on its own, and it is no company for the chick either. So for both of them food isn't an animal. Ashore it bothers nobody. A level with one never has a boat with one seat, where everyone sails alone anyway. **A new level with a skunk also has food or an owl** (2026-12-31): food may share its boat, and the owl counts it ashore. Without either it is mostly one more trip to fit in, not something to work out. Older levels may stay without.
- **The donkey** is stubborn: it never sails without corn beside it, and it eats the corn when the two are left on a shore. So the corn is what gets it aboard, and has to go back for the next one. No animal makes up for it. As with the chick, the boat simply doesn't leave: nothing is lost and no trip is counted. Ashore it needs nothing. A level with a donkey has corn and no other food, so nobody has to ask whether cheese will do, and no chick, as each has a wish for the boat and children would mix them up.
- **The raccoon** is a thief: left on a shore with corn or cheese, it steals it, unless another animal is there to see it. Any animal will do, the mouse too, but food sees nothing. So it is the owl turned around: more company is safer. Whoever watches still eats what it likes, so a raccoon, a hen and corn go wrong because of the hen. In the boat, or while it is there, all is well. A level with one never has an owl, which has its eyes shut. It has no chick, which already asks who counts as company, and a trip that only the raccoon loses.
- **The kangaroo** hides one small animal in its pouch on a shore the boat has left: a chick, a mouse, a hen or a sparrow. Whoever hides isn't there for the others. Nobody gets it, and it eats nothing, so a hen in the pouch leaves the corn alone. Only one fits. Of several, it is the one whose hiding keeps the shore safe, if any does, so the player never has to choose. In the boat the pouch does nothing, and each takes a seat: the sparrow already has the ride that saves one. The pouch can't lose a level, only save one. The goose and the rooster are too big. On every level with one, the pouch saves a trip or an animal brought back.
- **The budgie** flies to the other shore when it is left with a cat, a dog or a wolf. Nothing is lost: that is where the boat is heading, so the captain is there when it lands. It costs no trip, and nobody counts as brought back. So fear is a tool, which takes the bird over without a seat, or a nuisance, when it flies after the corn and has to be fetched. It eats the corn, which is what can lose a level. In the boat it takes a seat, as riding is the sparrow's. It flies before anything else happens, so it is gone before the cat could get it, and saves nobody else. Each on a level has a look of its own. One set down beside a cat flies straight back, so a flock is a puzzle of its own. They all fly at once, so one more only matters where it doesn't fit in the boat (73) or is in the way of something else. It has no lion, from which a bird flies off for good, and no kangaroo, as nobody could tell whether it hides or flies. Sailing the same animals back doesn't undo its flight, so a level with a budgie is tested for positions with no win left.
- **The geese are brave together:** the fox takes a goose that is on its own, but not one of two or more on the same shore. They eat corn, also together. A level with geese has a fox and at least two of them, or they would be hens. It has no dog, as a child would expect it to guard them too.
- **The roosters quarrel:** two of them can't be left on the same shore. In the boat, or while it is there, all is well. A rooster eats the corn, like the hen. A level has at least two, or they would be hens, and no fox, as a child would expect it to eat them.
- **The elephant** takes two seats, like the cow, and is scared of the mouse: left on a shore with one, it runs away. In the boat, or while it is there, all is well. It eats nothing and fears nobody else. A level with one always has a mouse or a lion, or it would only be a cow.
- **The owl** sleeps, and flies off when it is left on a shore with more than one other animal, whoever they are. Food doesn't wake it. In the boat, or while it is there, all is well. A level with one has no mouse or chick, as a child would expect the owl to eat them.
- **The lion** scares off every other animal left on a shore with it, whoever they are, but not food. **An elephant on the same shore keeps it calm,** so then all is well; the mouse still scares the elephant. In the boat, or while it is there, the lion scares nobody. A level with one has a trip that only the lion loses.
- **The sparrow** rides on the cow or the elephant in the boat, and then takes no seat. Without them aboard it takes one, like everyone else. It eats the corn, and the cat eats it, also beside a cow: it only rides in the boat. It is an animal like any other for the chick, the skunk and the lion. A cow carries only one. A level with a sparrow has a cow or an elephant, never both, so that the sign in the rules shows the one it rides on. It has no fox and no owl, as a child would expect them to eat it. On every level the ride is part of the best solution.
- **The cat eats the chick** on a shore, like any other pair. A chick level has no fox, since a child would expect it to do the same.
- **Food only comes with someone who eats it,** or with a chick, as food is no company for it. Children look for the mouse when they see a cheese. An animal may come along with nobody to eat or fear: on most of these levels a cat or a mouse took the cheese's place, and the puzzle stayed the same. The last level that broke the rule, `farm-cheese-cow`, went on 2026-12-27.
- **Cabbage is corn by another look,** so that the same food doesn't come on level after level (0011): corn was on 76 levels, once on 12 in a row. Only the sheep and the goat eat it. A level with cabbage has one of them, and no hen, goose, rooster, sparrow or raccoon, as a child would expect them to eat it as they eat corn. It never has corn too, which would take another sign. Swapping one for the other changes no puzzle, so the level keeps its id, its score and its stars. A level always has the same food, or the sign in the rules would change on a new try.
- **The goat is the sheep by another look and voice,** for variety (0011), and so that the best-known puzzle of all is here as people know it: the wolf, the goat and the cabbage. The wolf eats it, the dog keeps the wolf from it, and it eats corn and cabbage. It may take the place of the second of two sheep, so that a level has one of each. Every rule they share then needs its sign twice, so only where the signs still fit one line (at most four). Swapping one for the other changes no puzzle, so the level keeps its id, its score and its stars.
- **A rule is the same on every level:** who eats whom, who guards whom, and who sails with whom. When a rule changes, every level is measured again.
- **The line-up is random:** each start draws the order of the kinds on the shore anew, with one kind always side by side. It changes nothing in the puzzle, only where the items stand.
- **Everyone stands in one row in a landscape window**, also on a phone, and the scene grows as wide as the row, with as much space beside it as below. There the height is scarce, and a second row made the animals up to a third smaller. Upright phones and tablets keep two rows of at most five, as their width is scarce. Turning the device keeps the order.
- **A short upright phone gets a sixth column** (the browser's bars showing), on levels that need more than five. There the height is scarce too, and two rows of five left empty space beside the scene. Six stand in one row, up to a sixth larger; seven or more keep two rows and their size. A seventh column would make the animals smaller.
- **The scene fills the page's column, up to 640px,** also with few animals: the rest is scenery, on both sides. So the board keeps one width from level to level on a phone, and never stretches across a large monitor. Only a longer row makes it wider. The animals' size doesn't change.
- **Fun, not work:** a high score is never a reason to pick a level. Look for several kinds that have to come back, trips that differ from each other, and few best solutions. The same animal may come back often, as long as the others change places meanwhile: on `lion-geese-cows` (243) the lion comes back five times, and a person who played it found it fun, "like rotating something slowly". Only fetching the others one by one is dull. Trading places does best at this. If no fun level fits a place, pick an easier one and move the others.
- **Leaving empty on purpose is clever design:** the best solution needs the boat to leave empty, though someone there wants to cross and could have come along. Everyone wants to fill the boat, so that is the surprise. Best of all is an empty first trip where taking an animal is safe, but costs two trips more, as on 66, 69, 95 and 99. It takes someone to fetch on the other side, so only levels where the two sides trade places or someone is home already have it. On 63 it costs no trip but the third star, as the budgies fly by themselves (0003). The score doesn't count it, so look for it when picking levels: "Empty trips" in [levels.md](../../river-crossing/levels.md) is above 0 on 20 of them. Sailing back empty because nobody there has anywhere to go is not it.
- **New levels are never held back:** a level that passes the tests goes in, without anyone playing or approving it first. Whoever adds levels picks them for variety, by the measurements and the rules here. What doesn't work shows over time, as levels need to be played many times: now and then a person says which one is dull, unfair or in the wrong place, and it is changed, moved or swapped.
- **The order is always free to change,** without asking, when it makes the climb steadier or keeps lookalikes apart. Stars are saved by id, so nobody loses any.

## The road to 120, and further

Scores in this section are from before batch 22, when the score was another (see "Alternatives considered"). The level numbers are today's.

Batch 7 used the animals of that time, in ten shapes no level had yet. Batch 8 brought the skunk, batch 9 the geese. Batch 10 is ten very hard levels, from 11.8 to 12.9, for players who had finished the rest. It uses today's animals, again in ten new shapes, and six of its levels have three seats, as the levels before them all had two.

Batch 11 brought the roosters, for harder levels: the animals before them stop at 13.3. Three levels teach the rule (12, 16 and 90) and seven end the game, from 13.0 to 13.9. Each of those brings four or five animals back, which may be too much for many children.

Batch 12 fills the middle, from 5.7 to 8.5, where most puzzles are left: ten new shapes with today's animals, picked from a shortlist of 25. A person has played all 120 levels up to here and finds them fun. How children find them is still open.

Batch 13 brought the elephant, on ten levels from 3.7 to 12.4. The first two (14 and 18) only show the animal: its fear can lose them, but doesn't change the best solution, as no easy puzzle does that. The third (48) is the classic with the mouse in the sheep's place. A person has tried them and finds them good.

Batch 14 brought the owl, on ten levels from 3.4 to 12.8. Again no easy puzzle has a best solution that the rule changes, so the first two (10 and 17) show the animal. The first has nothing else to watch: two cats and an owl. Later the owl joins the classic and a cat, with two seats (115): bringing the sheep back once is the price of the owl. They were measured, but nobody had played them when they were added. Until 2026-12-27 level 79 was the classic and an owl with one seat. There only the wolf and the sheep could wake the owl, and they lose anyway, so it was level 76 with an owl in the cat's place.

Batch 15 brought the lion, on 30 levels from 4.3 to 11.1. Ten took the place of ten weak ones: an earlier level plus someone no rule touches, or one shape too often. Twenty more made it 160 levels, as a person found the first four they played fun: short ones, with at most five others. They were picked so that the lion changes the best solution, the elephant does too where there is one, nobody is only along for the ride, and no two have the same shape.

Batch 16 brought no animal but two sides that trade places, on ten levels from 4.4 to 12.9, all with an id that starts with `trade-`. The first (22) is the classic with the sheep across. They were picked so that nobody is only along for the ride, no two have the same shape, and the animals differ from one to the next. An eleventh (69, `trade-dog-and-cat`) took the place of `guard-dog` on 2026-12-30: a wolf, a goat and a dog had the same best solutions as a wolf, a goat and a cat (42), and only an empty first trip told their mazes apart. On the new one the boat has to leave empty twice, at least once while somebody there wants to cross, which a person liked on `trade-chain` (43). It was measured, but nobody had played it when it was added.

Batch 17 raised the cap from 14 to 16, for players who finished the rest: nine levels from 14.1 to 15.9 near the end (now 248, 250, 253, 259, 261, 264, 265, 266 and 267), and one of 10.6 (166), the hardest with only four animals. Above 14 the score mostly counts animals brought back, so they were picked for few best solutions, few animals or a large maze rather than the highest score. All 20 were measured, but nobody had played them when they were added.

Batch 18 brought the sparrow, on ten levels from 4.0 to 14.2, all with an id that starts with `sparrow-`: 19, 34, 51, 91, 103, 140, 199, 223, 232 and 239. Unlike the owl and the elephant, it changes the best solution on easy levels too: on the first (19) the cat, the cow and the sparrow take 3 trips instead of 5. Three of them (91, 199 and 239) can't be solved without the ride. They were measured, but nobody had played them when they were added.

Batch 19 let the sparrow ride on the elephant too, as a child would expect, on five levels from 5.7 to 10.1, all with an id that starts with `sparrow-elephant-`: 71, 81, 113, 121 and 213. Children had understood the ride on the cow by then. On each the ride saves two trips, or the level can't be solved without it (81 and 121). The first comes after three levels with the cow, so that only the elephant is new: an easier one (4.1) fits only beside the first sparrow and the first lion. They were measured, but nobody had played them when they were added.

Batch 20 is one level, then at the end (now 243, `lion-geese-cows`, 14.9), the first with 15 trips. The most until then was 13, which was only where our counts stopped. It was picked over one of 17 trips, where the lion just fetches five animals one by one. It was measured, but nobody had played it when it was added. A person has since, and finds it fun. It got number 200, with 196 to 199 left open for levels to come (0014).

Batch 21 filled those four places on 2026-12-30, with levels from 14.4 to 15.8: 254 (`roosters-hens-skunk`), 258 (`trade-lion-and-sparrow`), 262 (`trade-lion-and-elephant`) and 255 (`trade-geese-and-skunk`). They were picked for variety: that several kinds have to come back, not one animal over and over, with few best solutions, and that every line-up fits two rows of five. That favours trading places, which no level after 199 did: three of the four do, and 258 is the first of them with a sparrow. The fourth has no lion, as ten of the last fifteen had one, and lets the food join the skunk. Six levels moved to make room: with all four just before 200, that one would have been easier than the one eight before it. They were measured, but nobody had played them when they were added.

Batch 22 brought the score of today on 2026-12-30, and every level was sorted again. Two levels made way. `trade-lion-and-chick` had 13 trips and nothing to choose, yet scored 12.9; `trade-chick-and-elephant` (234, 11.7) trades places too, without a forced trip. `farm-skunk-owl` was both long and wide open, at 17.8 by the new score; `dog-cow-skunk-owl` (264, 14.5) is the same without the hen. Both were measured, but nobody had played them when they were added.

Batch 23 added ten levels on 2026-12-31, from 7.1 to 8.9, where most unused puzzles were left: 144 (`trade-sparrow-elephant`), 156 (`cat-chicks-elephant`), 160 (`trade-roosters-and-skunk`), 172 (`skunk-three-corn`), 164 (`lion-cheeses-chick`), 175 (`geese-two-foxes`), 177 (`trade-wolves-and-roosters`), 184 (`trade-lion-sheep-chick`), 189 (`trade-hen-and-owl`) and 204 (`trade-chick-and-mice`). Each has a shape no level had, at most six items, at most six best solutions, and two or three kinds that come back. They were also compared with each other and with the levels already here, by animals, seats and the rhythm of the trips, as a ranking alone gives twins. Six of them trade places, and 184 has cabbage from the start. Three dull levels with a skunk made way at the same time, as they had many best solutions and little to work out: `skunk-and-dog` for `trade-cat-and-chicks` (47, 3.5), `geese-and-skunk` for `trade-lion-cats-chick` (90, 5.8) and `skunk-two-dogs` for `trade-lion-and-owl` (154, 7.1).

Batch 24, the same day, swapped three more levels with a skunk that had many best solutions, `skunk-wolves-fox`, `lion-skunk-elephant` and `skunk-farm` (12, 35 and 103), for 126 (`fox-hen-skunk-owl`, 6.5), 149 (`lion-three-sheep`, 7.1) and 192 (`wolf-cats-chick`, 8.4), with two or three. `corn-hens-owl-two-seats` moved one place, away from the first of them. `skunk-farm` had corn, so food alone doesn't make a skunk level good: look at the best solutions too.

Batch 25 brought the donkey, also on 2026-12-31, on ten levels from 2.6 to 12.4: 24 (`donkeys-and-corn`), 32 (`donkey-and-hen`), 49 (`trade-donkey-and-cow`), 65 (`donkeys-and-roosters`), 88 (`donkey-fox-geese`), 133 (`trade-donkey-lion-owl`), 174 (`donkey-dog-and-cats`), 190 (`trade-donkey-and-sheep`), 220 (`donkeys-wolves-sheep`) and 244 (`donkey-hen-cow-lion`). Unlike the owl and the elephant, its rule changes the best solution on the easiest one too. The first has only donkeys and corn. Two donkeys in two seats would show the rule with even less, but that is the same maze as the first level where two sides trade places (22). They were picked for few best solutions, at most four, and for different animals from one to the next; on 133 and 190 three kinds come back. They were measured, but nobody had played them when they were added.

Batch 26 brought the raccoon, the same day, on ten levels from 3.3 to 12.2: 38 (`raccoon-and-cow`), 50 (`raccoon-hen-lion`), 76 (`trade-raccoon-and-elephant`), 99 (`trade-raccoon-and-food`), 107 (`raccoon-and-hens`), 148 (`trade-raccoon-and-fox`), 155 (`raccoon-cows-sparrow`), 186 (`raccoon-and-mouse`), 198 (`trade-raccoon-donkey-lion`) and 238 (`trade-raccoon-and-dog`). The first two only show the animal: its rule can lose them, but takes no more trips than a harmless animal in its place would. We found no easy puzzle where it does, unless the sides trade places, so five of the ten do that. From 76 on the rule takes a trip or an animal brought back more, but for 198, where it leaves two best solutions of four and three kinds come back. On 99 there is only food beside the raccoon, so nobody can ever watch it. They were picked for few best solutions, at most two from 76 on but for the four on 107, and for different animals from one to the next. `lion-sheep-hens` moved two places to make room. They were measured, but nobody had played them when they were added.

Batch 27 brought the kangaroo on 2027-01-01, on ten levels from 3.9 to 12.8: 54 (`kangaroo-mouse-elephant`), 61 (`kangaroo-and-hens`), 84 (`kangaroo-fox-hen-skunk`), 87 (`kangaroo-cat-two-mice`), 106 (`kangaroo-dogs-cats-chick`), 135 (`trade-kangaroo-and-roosters`), 158 (`kangaroo-and-sparrow`), 168 (`trade-kangaroo-and-dog`), 216 (`trade-kangaroo-and-wolf`) and 247 (`kangaroo-wolf-and-cat`). With a harmless animal in its place, each takes more trips or animals brought back, or can't be solved at all (135, 168, 216 and 247). A cat, a mouse and a kangaroo with one seat would have been the smallest level, but there the pouch changes nothing. Each of the four small ones hides on at least one of them. They were picked for few best solutions, two or four but for the first two, which show the rule and have 18, and for different animals from one to the next. They were measured, but nobody had played them when they were added.

Batch 27 brought the budgie the same day, on ten levels from 2.8 to 11.9: 27 (`first-budgie`), 66 (`trade-budgie-and-hens`), 80 (`budgie-dog-two-corn`), 85 (`budgie-and-corn`), 89 (`trade-budgie-and-wolf`), 134 (`trade-budgie-and-donkey`), 165 (`budgie-wolf-two-corn`), 188 (`budgie-mice-elephant`), 212 (`trade-budgie-and-dogs`) and 241 (`budgie-cats-skunk`). With a hen in its place, which eats corn too but doesn't fly, each takes more or fewer trips or animals brought back, or can't be solved at all (66, 89 and 212). The first and the fourth came first, to try the flight out. The other eight were only measured when they were added. They were picked from 165 puzzles of up to seven items with at most eight best solutions and nobody only along for the ride, for different animals from one to the next, and so that the budgie mostly has to be fetched back: on all but 27, 66 and 212.

Batch 29 brought no animal but someone who is home already, on 2027-01-01, on fourteen levels from 3.5 to 14.7, all with an id that starts with `home-`: 41 (`home-hen-and-chick`), 46 (`home-corn-and-donkeys`), 63 (`home-cat-and-budgies`), 77 (`home-mice-and-elephant`), 132 (`home-dog-and-cats`), 137 (`home-budgie-and-corn`), 167 (`home-dog-and-budgies`), 195 (`home-mouse-and-wolves`), 210 (`home-mouse-and-lion`), 225 (`home-owl-and-wolves`), 231 (`home-budgie-and-skunk`), 237 (`home-dogs-and-owl`), 242 (`home-cat-and-sparrow`) and 263 (`home-sheep-and-skunk`). The third is the owner's idea that started it: a cat across the river, three budgies here and one seat. They were picked for another helper on almost each, few best solutions, at most four, and trips that differ. Four levels made way, as they took 11 trips with 448 to 756 best solutions, so that almost anything worked: `geese-chain-cow`, `farm-cats-cow`, `hens-dog-chick-cow` and `farm-wolves-cow`. They were measured, but nobody had played them when they were added.

Batch 30 brought a flock of four on 2027-01-02, when the budgie got its fourth look: 73 (`home-corn-and-budgies`, 4.6), 112 (`trade-wolf-and-dogs`, 5.8) and 193 (`home-cat-and-cow`, 8.7). On the first, three budgies would fit in the boat and four don't: the wolf has to send them over, and then the corn they land beside has to be fetched. On the second, they fly across on each of the seven trips. On the third, which has one best solution, the cat comes back only to scare them. They were picked from 6,645 puzzles with four budgies and up to four others, most of which take as many trips and bring as many back with three. `chain-cow-chick` and `third-seat` made way, as they had 116 and 92 best solutions, and `hens-corn-chick` moved to 64, so that no two levels with budgies are side by side. They were measured, but nobody had played them when they were added.

Batch 31 brought crowds of one kind, the same day, on six levels from 3.1 to 7.7: 31 (`six-budgies-two-cats`), 72 (`trade-six-mice`), 116 (`four-raccoons`), 127 (`trade-four-roosters`), 142 (`six-mice-cat`) and 170 (`home-owl-and-lions`). The owner asked for a few levels with a lot of the same animal, and six budgies and two cats is their own example. On the first the boat leaves empty and the whole flock flies. The raccoons can only cross because they watch each other: four sheep in their place can't be solved. On the last, two elephants take turns to keep four lions calm. They were picked by what the crowd does, each with one best solution but for the first. Four lions or roosters are about the most that work, as two can't be left together. Five levels moved a few places, so that no two crowds are close. They were measured, but nobody had played them when they were added.

Cabbage took the corn's place on 12 levels on 2026-12-30: 58, 98, 115, 119, 120, 136, 141, 153, 182, 209, 256 and 265. They were about half of the 23 where only the sheep ate the corn, spread out to break up the runs of corn, and start long after the first corn (16).

The goat took the sheep's place on 14 levels the same day: 42, 53, 59, 69, 98, 115, 136, 141, 182, 201, 209, 217, 249 and 265. The first (42) has only a wolf and a cat beside it, so that nothing else is new, and on 69 the dog guards it while the two sides trade places. The classic (59) got cabbage too, and is now the wolf, the goat and the cabbage. The link preview of the game's page shows it too. The first level where two sides trade places (22) keeps its sheep, as it teaches something else.

The goat then took the place of one of two sheep on 52, 55, 62 and 139, the first levels with both. On 139 that shows that the dog guards the two of them. On 119 it took the place of both, so that it is the classic (59) twice over, with no sign more. Measured the same day, the swap changes no score on any level with two sheep, but on 145, 179 and 252 it would take five or six signs. On 23 it would show the goat before the level that introduces it (42). Three more have room but stay as they are: 108 is 62 with a lion, 128 already has an owl and a lion to read, and 209 has two goats, where a sheep would double its signs.

The roosters reached 15.9 with eight items, and with the lion it is 20.3. What is left at each score is in [theory.md](../../river-crossing/theory.md). The numbers for roosters in the tables below are too high: they counted the two as different animals.

Without corn, two roosters play exactly like a mouse and its cheese, and the fingerprint doesn't see that. So a level with roosters has corn, but for the first one (12). Its twin is level 5: a cow in three seats leaves room for one more, like a hen in two.

Measure an idea first, then play its levels before adding them. More puzzles and shapes are counted against what today's animals can already make ([theory.md](../../river-crossing/theory.md)).

Ideas for new rules, measured for batch 8 on puzzles of up to six items, with at most four signs and a score up to 12.5. New means that the animals of batch 7 can't make it:

| Idea                                                         | New puzzles | New shapes | Easy |
| ------------------------------------------------------------ | ----------- | ---------- | ---- |
| A skunk that always sails alone (chosen)                     | 354         | 80         | 1    |
| Two roosters that quarrel, eat corn and are eaten by the fox | 123         | 49         | 6    |
| The fox also eats the chick                                  | 77          | 17         | 8    |
| A scarecrow that keeps the sheep and the hen from the corn   | 54          | 32         | 1    |
| Hedgehogs that only quarrel with each other                  | 46          | 25         | 4    |
| The dog also keeps the fox from the hen                      | 14          | 10         | 0    |
| A rabbit that eats corn and is eaten by the fox              | 4           | 4          | 0    |

The skunk's numbers are too high: a cow does the same in a boat with two seats, which was only seen later. They are also from before it could share the boat with food.

More ideas, measured for batch 9 with the same limits. Here a puzzle is new when none of today's plays the same (as many positions, trips, solutions and so on), so the numbers can't be compared with the table above, and small differences count too:

| Idea                                           | New puzzles | Easy | Why not                                               |
| ---------------------------------------------- | ----------- | ---- | ----------------------------------------------------- |
| Geese that are brave in pairs (chosen)         | 217         | 31   |                                                       |
| Two roosters that quarrel                      | 111         | 6    | Mostly hard. Chosen for batch 11                      |
| Goats that never share the boat                | 251         | 25   | None above 9, and close to the skunk                  |
| A puppy that can't be alone on a shore         | 484         | 74   | The chick can, so children would mix them up          |
| A captain who never sails without a passenger  | 876         | 47   | Another rule for the boat on some levels, mostly hard |
| A tortoise that eats corn and never sails back | 1023        | 338  | Mostly plays like a harmless passenger                |
| An elephant that takes three seats             | 87          | 0    | The skunk in a boat with three seats                  |

A new animal without a new rule adds almost nothing, like the rabbit. The elephant is the exception: it is heavy and has an enemy, which the cow doesn't.

### The sparrow, and three that won't come

The sparrow was built on 2026-12-29. **The monkey, the duck and the panda won't be built with the rules below** (decided 2026-12-31). The animals themselves could still come with another rule. The numbers stay, so that nobody measures these again.

Measured on 2026-12-27, for puzzles of up to six items, at most four signs, 13 trips and a score of 14. A puzzle counts when none of today's plays the same and the new rule changes its fewest trips or animals brought back, so the numbers can't be compared with the tables above:

| Idea                                                                                       | Puzzles | Easy | Medium | Hard | Very hard |
| ------------------------------------------------------------------------------------------ | ------- | ---- | ------ | ---- | --------- |
| 1. A sparrow that rides on the cow, so it needs no seat; it eats corn, and the cat eats it | 219     | 9    | 197    | 11   | 2         |
| 2. A monkey that can row, so that the captain can stay ashore and keep watch               | 131     | 0    | 19     | 86   | 26        |

- **Sparrow:** the best for younger children, and it gives the cow a use. One sparrow per cow.
- **Monkey:** the biggest change in play and the most work: the machine, the hint and the scene all count on the captain being with the boat. Rowing alone, the monkey sits in the captain's seat; with the captain aboard it takes a seat like anyone.

Few are easy, so the first levels of either would mostly show the animal before its rule matters.

Measured with them and not picked, as they add less for a whole new rule: a hen house on the far shore (109), yarn that keeps the cat busy (67), a donkey that keeps the wolf and the fox away (57), a ball that keeps the dog busy (49), and crows that only steal corn in pairs (38).

Give each new idea two or three easy levels where there are any. Easy puzzles are the scarcest below a score of 13 ([theory.md](../../river-crossing/theory.md)), so spread them out.

Measured on 2026-12-29, with the lion there. Only the sparrow is built. With the rules it first got (no fox, owl or elephant) it makes 306 such puzzles of up to six items, 18 of them easy. Distinct puzzles of up to six items, 13 trips and four signs, where the new rule changes the fewest trips or the animals brought back. The scores are up to a point off, as this solver didn't merge animals that play the same:

| Idea                                                                | Puzzles | Easy | 5 to 7 | 7 to 9 | 9 to 14 | Over 14 |
| ------------------------------------------------------------------- | ------- | ---- | ------ | ------ | ------- | ------- |
| The monkey that can row                                             | 601     | 0    | 114    | 322    | 165     | 0       |
| The sparrow on the cow                                              | 381     | 27   | 220    | 71     | 60      | 3       |
| A duck that swims beside the boat, without a seat; up to five items | 589     | 173  | 278    | 106    | 32      | 0       |
| A panda that keeps the peace on its shore; up to five items         | 194     | 37   | 137    | 20     | 0       | 0       |

- **The duck** plays like a cheaper seat, and **the panda** makes levels easier: nothing above 9.

### The donkey, and what could come next

Measured on 2026-12-31, for puzzles of up to six items, without trading places, at most four signs and 13 trips. A puzzle counts when none of that day's animals plays the same and the new rule changes its fewest trips or animals brought back. Good means at most six best solutions and less than 70% forced trips. The scores are up to 0.9 off, as this solver doesn't merge animals that play the same. The last two rows are animals we had, measured in the same way:

| Idea                                                                               | Puzzles | Easy | 5 to 7 | 7 to 9 | Over 9 | Good |
| ---------------------------------------------------------------------------------- | ------- | ---- | ------ | ------ | ------ | ---- |
| A donkey that only sails with corn, and eats it (chosen)                           | 1089    | 179  | 385    | 337    | 188    | 424  |
| The same donkey, but it leaves the corn alone                                      | 760     | 67   | 288    | 259    | 146    | 158  |
| A crocodile in the river: no animal can be left alone on a shore                   | 736     | 149  | 294    | 197    | 96     | 306  |
| A kangaroo that hides one small animal (chick, mouse, hen or sparrow) in its pouch | 433     | 48   | 164    | 144    | 77     | 160  |
| A raccoon that steals the food when no other animal sees it                        | 81      | 22   | 35     | 19     | 5      | 15   |
| Snakes that take the meerkats when there are more snakes                           | 46      | 1    | 19     | 20     | 6      | 4    |
| A peacock that walks off when no other animal is there to look at it               | 42      | 11   | 18     | 11     | 2      | 11   |
| _The lion_                                                                         | 851     | 102  | 320    | 282    | 147    | 226  |
| _The sparrow_                                                                      | 416     | 122  | 177    | 86     | 31     | 290  |

**The raccoon was built the same day, and the kangaroo the day after.** Both were measured again with the donkey there, as it makes the corn travel:

| Idea                                                    | Puzzles | Easy | 5 to 7 | 7 to 9 | Over 9 | Good |
| ------------------------------------------------------- | ------- | ---- | ------ | ------ | ------ | ---- |
| The kangaroo                                            | 489     | 58   | 192    | 158    | 81     | 178  |
| The raccoon, when no other animal sees it               | 311     | 53   | 123    | 92     | 43     | 100  |
| The raccoon, unless there are more others than raccoons | 327     | 32   | 123    | 119    | 53     | 68   |
| The raccoon, unless two others see it                   | 303     | 32   | 118    | 110    | 43     | 61   |
| The raccoon, unless a dog sees it                       | 249     | 20   | 101    | 77     | 51     | 59   |

- **The raccoon** needs the donkey to be worth it, and its simplest rule is the best. It is easy to show, a masked thief, and the reverse of the owl: more company is safer. These numbers allow three of them, which don't watch each other. With one on a level, and at most eight best solutions, only 15 puzzles of up to seven items are left where it takes more trips or animals brought back and nobody trades places. Trading places has 58 with a score up to 7 alone, of up to six items.
- **The kangaroo** makes more puzzles, but children have to learn who is small, and that only one fits. It is also close to the sparrow's ride. So the scene shows who is in the pouch, and a tap on the sign shows a second mouse that doesn't fit.
- **The crocodile** isn't a passenger, so the engine, the scene and the rules would need something new. It may scare small children, and is close to the puppy above.
- **Snakes and meerkats** are the well-known missionaries and cannibals. There the danger is on both shores; here the captain keeps the peace on one, and little is left of it.

### The budgie

Measured on 2027-01-01, for puzzles of up to six items, without trading places, at most four signs and 13 trips. A puzzle counts when none of today's animals plays the same and the rule changes its fewest trips or animals brought back. Good means at most six best solutions and less than 70% forced trips. The last four rows were measured beside other animals and with one sign for all who scare it, so they compare only roughly with the first two:

| Idea                                                                            | Puzzles | Good |
| ------------------------------------------------------------------------------- | ------- | ---- |
| Flies across from a cat, a dog or a wolf, without a lion or a kangaroo (chosen) | 485     | 411  |
| The same, but the cat eats it                                                   | 515     | 408  |
| A sparrow that is also chased off by the dog and the wolf, and is then lost     | 219     | 43   |
| Can't be left with anyone big                                                   | 2647    | 724  |
| A chatterbox that can't be left with exactly one other animal                   | 973     | 242  |
| Flies across from a dog or a wolf, with a lion and a kangaroo allowed           | 1045    | 708  |

- **Flying across** is the first move that isn't the boat's. Of the 485, it saves trips on 430 and costs something on 55. Without the corn it costs something on only 9. On 5 a player could get stuck without losing.
- **A cat that eats it** makes more puzzles above 9 (41, not 18), but fear would then mean two things.
- **Lost like the others** plays mostly like animals we have. **Anyone big** plays like the lion, and **exactly one** is hard to show without words.

## Where the ages come from

An online search on 2026-12-26. Two children at home were too few to go by.

- **5+ and 8+** are the signs on similar puzzles: ThinkFun's River Crossing (planks, no animals) and Rush Hour say 8+, Rush Hour Jr. 5+. Each has 40 puzzles from easy to very hard. SmartGames calls its ages just an indication.
- **6+ is the owner's choice** (2026-12-29), as a step between 5+ and 8+ for the hardest easy ones.
- **10+ and 12+ are our own guess.** Studies of planning (the Tower of London test) say that looking ahead keeps improving into the early teens. We only saw summaries of them, without numbers we could use.
- **Against it:** the maths site NRICH gives the classic to ages 11 to 18, as a lesson. Here it is 6+, after 58 other levels.
- We found no study of how many children solve such puzzles at each age.

## Alternatives considered

- **A whole point for an empty trip,** as for an animal brought back. That undoes progress, while an empty trip only feels wrong. It would also have moved more levels.
- **The goat only on the classic,** or as an animal with a rule of its own. One level is too little to get to know it, and its own rules added little (the tables above).
- **Lettuce instead of cabbage.** The game had it first, for a few hours on 2026-12-30. The puzzle is known by its cabbage ([its history](../../river-crossing/theory.md#where-the-puzzle-comes-from)), and in some languages the word for lettuce also means a bowl of salad.
- **A carrot, or wheat.** A child would look for the rabbit, as they did for the mouse beside a cheese, and wheat is too much like corn.
- **Cabbage or corn drawn at random at each start.** The rule would change between two tries of the same level.
- **A maximum per kind:** one lion, owl, skunk, raccoon, kangaroo, elephant or sparrow, two roosters, four budgies. The rule until 2027-01-02. It spared a child some questions, such as whether two thieves watch each other, but ruled out every level with a crowd of them.
- **At most one budgie on a level.** The rule for its first hours. With one, a cat across the river is no puzzle: the budgie sails over and the level is won.
- **A raccoon and a budgie that are both home already,** with a wolf and two corn. It measured well, but the flight could leave a player stuck without losing.
- **Levels above 16.** The hardest scored 20.3 by the old score, by bringing 11 animals back: more patience than thinking.
- **A score of log2(trips at random) + items brought back + half a point per empty trip.** The rule until 2026-12-30. It didn't see choices, and rewarded having none: a forced route of 13 trips takes a random player 169, as they sail back and forth, which alone made it hard.
- **A losing trip as an option in the score.** Tried with half its weight: long, forced levels came out very hard again. One look ahead is enough to see that such a trip loses.
- **Order by choice alone.** The classic would come third.
- **Trading places as a chapter of its own.** Easier to find, but it would start easy again after a hard one, which the climb rules out.
- **The age under the level's name.** Always in view, so a child who is stuck would read that they are old enough to solve it.
- **3+ for the very easiest levels**, below a score of 2. Built and dropped on 2026-12-29: only the first level had it, which looked odd.
- **An age for every year or level.** More exact than the score is.

- **Waves: every chapter of ten restarts easy and climbs to a hard end.** The rule until 2026-12-26. It gave a rest and an easy start for every new idea, but 18 of 32 levels were easier than the one eight before them, which felt random.
- **New levels at the end.** A climb can't go on there for long: levels stop at 16, and the last one scores 15.5.
- **Nine or ten items on a shore.** Lifted the hardest score to almost 16 before the roosters, but the shores get crowded and the levels very hard for children.
- **Order by the number of animals or trips.** Neither says enough: a spare seat makes seven animals easier than five, and the classic takes 7 trips with three.
- **A score that rises on every level.** No room to meet a new idea on a slightly easier level, or to keep lookalikes apart.
- **A fixed line-up, big animals last.** The same picture on every try, so a solution could be learned as places to tap.
- **Every item shuffled on its own.** Two of a kind could end up apart, which makes a shore harder to take in.
- **Playing every level before it is added.** The rule until 2026-12-31, though most batches had already gone in without it. There is no time for it, it holds new levels back, and playing a level once says little.
- **Generated levels without a pick.** Free of repeats on paper, but many would feel alike.
- **More of the same animals to reach 100.** Adds puzzles but hardly any shapes; the guard dog alone more than tripled them.
- **An island, a third place to land.** Measured for batch 7, on puzzles of up to five items with one or two seats: 191 of 209 take as many trips as before, 2 take fewer, and only 3 become solvable. With up to six items it is 511 of 601, 7 and 13. A lot of work on the rules, solver and scene for a place that is seldom needed. Having to stop there on every trip does change the puzzles, but most then take 10 trips or more.
- **A guard dog of its own kind.** Two dogs to tell apart. The dog that chases the cat has two jobs instead, which makes the best puzzles.
- **A dog that also keeps the fox from the hen.** Measured for chapter 4: with seven items it gives only 59 puzzles that today's animals can't already make, against the chick's 579, since fox, hen and dog play like wolf, sheep and dog. No level has a fox, a hen and a dog together, so it can still come later.
- **Three foxes, geese or hens on a level.** Reached 13.2 before the roosters. We had too few drawings of them then; since then each has at least three.
- **Other ways above 13**, measured for batch 11: a fox that also eats the chick gives 11 puzzles there, goats that eat corn and never share the boat 2, and a puppy that can't be alone ashore none.
- **Three roosters.** Two already bring four or five animals back, and a third needs another drawing.
- **Corn and cheese as company for the chick.** The rule until 2026-12-26. A child laughed at a chick that felt safe beside the corn. Every level could still be solved without it; three take two trips more, and two of those moved to where their new score fits.
- **The score on the flag, or at its foot.** Animals that have crossed cover both, the flag waves, and on a phone the cloth is about 23px wide. Beside the stars it would read as a rating.
- **A cheese that only takes up a seat.** On eight levels until 2026-12-27. To the solver it is as good as any animal, but children found a cheese that nobody can eat odd.
- **A donkey that sails with any food.** Children would ask why it wants cheese.
- **A donkey that leaves the corn alone.** Fewer puzzles, and a child would expect it to eat the corn.
- **A pouch that works in the boat too.** It would save a seat, as the sparrow does on the cow, and be a second way to ride.
- **The player picks who hides.** Another thing to tap, and with only one right choice it is a trap, not a puzzle.
- **Two raccoons on a level.** More puzzles, but either they watch each other, which is odd for thieves, or "another animal" needs an exception.
- **A raccoon that only a dog, or two others, can stop.** Fewer good puzzles, and more to learn (the table above).
- **A hen that leaves the corn alone while it watches the raccoon.** It eats corn on every other level, so here too.
- **A skunk that always sails alone.** The rule until 2026-12-27. Children asked why a cheese would mind the smell. With the food aboard, three levels (now 51, 98 and 201) take two trips less, and none had to move.
- **An elephant that takes three seats.** Then it always sails alone, like the skunk.
- **An owl that stands two other animals.** Fewer puzzles (207 against 565), and none easy.
- **An owl on levels with a mouse or a chick.** A child would expect it to eat them, and that rule would be one more to learn.
- **Losing when the chick sails alone, or the skunk doesn't.** Harsh for a rule that can be shown before the boat leaves.
- **Nobody can board beside the skunk.** A tap that does nothing doesn't say why; the crossed-out seat does.
- **Quarrelling hedgehogs.** Two of them play exactly like a mouse and its cheese, so only a third makes a new puzzle.

## Consequences

- `docs/river-crossing/levels.md` lists every level with its measurements and a solution. It is generated: after changing a level, run `pnpm test:run analysis -u`, or the tests fail.
- `analysis.test.ts` checks the rules on repeats (fingerprints and mazes), the owl, shapes, the climb and forced trips, and that each level's stored `score` is the measured one. The solver stays out of the app.
- A level can be added anywhere; the rest move along. Batches of ten keep the last page of the level map full.
- The score doesn't know how new an idea is, so an order that measures well can still be wrong, which only shows as people play. The classic went from level 4 to 71, and back to 49; today it is 59.
- An id can name an item the level no longer has: renaming it would lose the stars.
- A level id is never reused for another puzzle: `two-wolves`, `chain`, `two-hens-cow`, `dog-and-cow`, `cat-mouse-cow-chick`, `classic-and-owl`, `geese-and-cheese`, `geese-and-cow`, `geese-cheese-cow`, `elephant-and-cow`, `geese-cheese-one-seat`, `classic-cat`, `farm-cheese`, `skunk-farm-cow`, `three-cats-cheese`, `farm-dog-cow`, `guard-dog`, `trade-lion-and-chick`, `farm-skunk-owl`, `skunk-and-dog`, `geese-and-skunk`, `skunk-two-dogs`, `skunk-wolves-fox`, `lion-skunk-elephant`, `skunk-farm`, `geese-chain-cow`, `farm-cats-cow`, `hens-dog-chick-cow`, `farm-wolves-cow`, `chain-cow-chick` and `third-seat` were removed, and may still be in a player's saved progress. Their stars no longer count.
- Levels can be reordered freely, since stars are saved by id. The level last played is saved by number, so a returning child may open on another level once; if that one is locked, on the first not yet won.
- When a rule makes a level shorter, an old win can lose a star, as stars are worked out from the best win and today's fewest trips. The skunk and the food did that on levels 50, 96 and 194.
- The ages are a guess too, and easy to change: `MIN_AGES` in `levels.ts`.
- The score is a guess until we have watched children play. Changing it means editing this record, `score` in `analysis.ts`, `difficultyOf` in `difficulty.ts` (which Find 5 Mistakes shares, 0012), `levelsDoc.ts`, and the `score` of every level in `logic.ts`.
