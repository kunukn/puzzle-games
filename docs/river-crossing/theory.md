# The maths of River Crossing

River crossing puzzles are graph theory: one graph says who can't be left together, a second one is the puzzle itself. Both are small, so a solver can visit all of it and measure a level exactly. The results per level are in [levels.md](levels.md); the code is `src/features/river-crossing/engine/analysis.ts`.

## Where the puzzle comes from

The classic is known as the **wolf, goat and cabbage** puzzle. The oldest known version is problem 18 in _Propositiones ad Acuendos Juvenes_ ("Problems to Sharpen the Young"), a medieval Latin collection. In Peter Burkholder's translation:

> A certain man needed to take a wolf, a she-goat and a load of cabbage across a river. However, he could only find a boat which would carry two of these [at a time]. Thus, what rule did he employ so as to get all of them across unharmed?

- **Age:** the oldest known copy is from the late 800s, says Wikipedia.
- **Author:** traditionally Alcuin of York (died 804), but nobody knows for sure. Burkholder calls it a tentative attribution.
- **The solution given** is the one in the game: goat over, wolf over, goat back, cabbage over, goat over.
- **Other casts:** wolf, sheep and cabbage; fox, goose and beans; fox, chicken and grain. The puzzle is also told as a folk tale in many countries (type ATU 1579).

Level 58 (`classic`) is this puzzle, with the same three ([decision 0005](../product/decisions/0005-river-crossing-levels.md)).

## The conflict graph

Every item is a dot, and a line joins two items where one eats the other. Who eats whom doesn't matter, only that they can't be left alone. These are all the pairs in the game:

```mermaid
graph LR
  wolf --- sheep --- corn --- hen --- fox
  sheep --- cabbage
  wolf --- goat --- corn
  goat --- cabbage
  corn --- goose --- fox
  corn --- sparrow --- cat
  corn --- donkey
  corn --- raccoon --- cheese
  corn --- rooster1[rooster]
  corn --- rooster2[rooster]
  rooster1 --- rooster2
  dog --- cat --- mouse --- cheese
  cat --- chick
  mouse --- elephant
  cow
```

The cabbage is corn that only the sheep and the goat eat, and the goat is a sheep by another look. To the solver they are the same, so they add no puzzles, and the counts below leave them out.

A shore is safe without the captain when no line joins two items on it: an **independent set**.

### The guard dog

One line has an "unless": the wolf leaves the sheep alone on a shore where a dog is too. The dog **guards** that pair. It still chases the cat, so its two jobs can clash.

Without a guard, adding an item can only make a shore more dangerous. With one, it can make a shore safe. The search doesn't mind, since it checks every shore by the rules, but the results in the next section only hold for levels without a guarded pair.

### The geese

The line between the fox and a goose has an "unless" too: another goose on the same shore. The geese guard themselves, so the solver counts them: one is in danger, two or more are safe.

That turns the classic around. With one seat, a fox and two geese (`geese-one-seat`), it is the fox that goes first and comes back, so that no goose is ever alone with it.

### The roosters

Two roosters quarrel, so a line joins the two, and both have one to the corn. That triangle is what makes them hard: of the three, only one can ever be on a shore without the captain. With two seats, someone always has to come back.

The solver merges the two into one group that is its own enemy: one may be left behind, two may not. Without corn they play like a mouse and its cheese, but get another fingerprint (0005).

### The chick

The cat eats the chick, which is a line like any other. But the chick also never sails without an animal beside it; corn and cheese don't count. That is a rule about the boat, so it changes the state graph below and not this one: the trips where a chick has no animal with it are missing. They don't count as losing trips, because the boat never leaves.

Together the two rules make small levels harder: the cat is often the chick's only company, and then can't be left with it. Three cats and a chick score 6.5 (`three-cats-chick`), and with a cheese as well 8.2.

### The skunk

The skunk is the chick turned around: it never sails with an animal beside it. Corn and cheese don't count here either, so they may join it. It has no line in this graph, as it eats nobody and nobody eats it. Its rule takes away every trip where it shares the boat with an animal. Without food it costs a trip of its own, which is often two trips more than with someone harmless in its place.

With one seat the rule does nothing, since everyone sails alone then. With two seats and no food a cow does the same as a skunk: nobody can join either. The levels `dog-and-cow` and `cat-mouse-cow-chick` repeated two skunk levels that way, and were replaced. The analysis now treats anyone who fills a boat of two or more seats as sailing alone.

### The donkey

The donkey has a line to the corn. Its other rule is about the boat, like the chick's: it never sails without corn beside it. So the one it can't be left with is also the one it can't leave without. With two seats, two donkeys and a corn take 3 trips, and the corn is brought back for the second donkey. A trip without the corn is missing from the state graph, and doesn't count as a losing one. Sailing straight back is still allowed, as the corn is still aboard.

With one seat a donkey can never cross.

### The raccoon

The raccoon has a line to the corn and one to the cheese, and every other animal guards both. So those lines only count on a shore where the raccoon is the only animal. The dog guards one pair in the same way, but who guards here doesn't matter: a wolf and a cat are still the same to the puzzle. With one seat, a raccoon, a cheese and a cat take 5 trips, and with corn for the cat it is the classic again.

### The elephant

The elephant takes two seats, like the cow, and a line joins it to the mouse. Without a mouse it is a cow. The mouse now sits between two neighbours, the cheese and the elephant, as the sheep does between the wolf and the corn, but one of them fills the boat. So with two seats, mouse, cheese and elephant (`mouse-cheese-elephant`) takes 5 trips and brings the mouse back once.

### The sparrow

The sparrow has two lines, to the cat and to the corn. Its other rule is about the boat, like the chick's: beside a cow or an elephant it takes no seat. So the seats of a load are no longer a plain sum, and a cow in a boat with two seats no longer sails alone. One more aboard still never takes fewer seats (a cow that joins a sparrow adds one), so any order of boarding works.

The ride can save a level: with two seats, a cat, a cow, a sparrow and a lion (`sparrow-lion-two-seats`) have no solution without it.

### The owl

The kangaroo has no line in this graph, but it takes one small animal out of it on a shore without the captain: that shore is safe if it is safe as it is, or without one chick, mouse, hen or sparrow. So two small ones in danger are still one too many. With one seat, a cat, two mice and a kangaroo take 7 trips, where any other animal in its place takes 9 and brings the cat back.

The owl has no line in this graph either: it minds how many animals are left with it, not who. A shore with an owl and two other animals or more is unsafe, whoever they are. So every shore without the captain holds at most one animal beside the owl, and food for free. It needs three other animals to matter, two of which may be left together: beside the classic alone only the wolf and the sheep could wake it, and they lose anyway. With a cat as well and two seats (`classic-cat-owl`) the sheep has to come back once, which a second cat in the owl's place wouldn't ask.

As that rule isn't about pairs, the sums in the next section don't hold for a level with an owl.

### How big the boat must be

This is for levels without a guarded pair (the dog's or the geese's), a chick, a skunk, a donkey, a raccoon, a kangaroo, a budgie, a sparrow or an owl. The first trip leaves a safe shore behind, so the items aboard must touch every line. Such a set is a **vertex cover**. With β as the seats the smallest one takes, a level needs

```math
\text{seats} \ge \beta
```

That isn't always enough. The fewest seats that do solve it is the graph's **Alcuin number**, after the scholar [traditionally credited](#where-the-puzzle-comes-from) with the classic puzzle. When every item takes one seat, it is known to be one of two values:

```math
\beta \le \text{Alcuin number} \le \beta + 1
```

The level `second-seat` (a wolf, a sheep and two corn) shows the difference. Taking the sheep breaks up every pair, so β = 1, but the smallest boat that solves it has 2 seats.

A guard can make do with less. Two wolves and two sheep need 2 seats, but with a dog 1 is enough (`two-wolves-dog`).

Finding the number is hard for large graphs, but levels are small enough to try each boat. It is the "smallest boat" column in [levels.md](levels.md).

### When two levels are the same puzzle

Items with the same seats, or that both sail alone, with the same enemies, the same pairs to guard, the same wish for company, for food or for none, and on a level with a chick both animals or both food, can swap places without changing anything. In the classic, both the wolf and the corn only conflict with the sheep, so wolf, sheep and corn is the same puzzle as two wolves and a sheep. Add a dog and they differ, since it keeps only the wolf away.

- **Fingerprint:** the conflict graph with such items merged and counted, plus the boat's seats. Two levels with the same fingerprint are the same puzzle with other pictures (an _isomorphism_).
- **Shape:** the fingerprint without the counts. Levels of the same shape feel alike.
- **Maze:** the [state graph](#the-state-graph) itself, with every item on its own and no names. A fingerprint compares the rules on a level, a maze what they do. So it also finds two levels that are one puzzle by other rules: an owl that nothing can wake is a cat, and a cow in three seats is a hen in two.

## The state graph

A **position** is who has crossed and where the boat is. Every safe position is a dot, and a line joins two that are one safe trip apart. Solving a level is finding a way from "nobody has crossed" to "everybody has".

The classic, with the wolf and the corn merged into "other", is a single corridor:

```mermaid
graph LR
  A["Nobody<br>boat at start"] --- B["Sheep<br>boat across"]
  B --- C["Sheep<br>boat at start"]
  C --- D["Sheep, 1 other<br>boat across"]
  D --- E["1 other<br>boat at start"]
  E --- F["2 others<br>boat across"]
  F --- G["2 others<br>boat at start"]
  G --- H["Everybody<br>boat across"]
```

Each label says who has crossed. The step from D to E is what makes it a puzzle: the sheep goes back.

What follows from this graph:

- **The fewest trips are the shortest path**, found with a breadth-first search.
- **Wins take an odd number of trips.** Each trip changes the boat's side, and it must end on the far one.
- **Every safe trip can be undone.** The shore the boat came from was safe when it left, so it can sail straight back, and whoever was allowed to sail together still is. A player can lose, but never get stuck.
- **A solution played backwards is a solution too**, with the shores swapped.

### Trading places

On levels whose id starts with `trade-` some start across the river, and the two sides swap. The graph is the same, only the way through it is another: from "the sheep is across" to "all but the sheep". Three things change:

- **Wins can take an even number of trips**, as the boat may end on either shore. The graph then has two goals.
- **Brought back** counts items taken away from home: from the start shore for those who belong there.
- **A fingerprint tells the sides apart**, as a wolf that starts here can't swap with a corn that starts there.

The bounds on the boat's size don't hold here, as the first shore the boat leaves has fewer items on it. Every safe trip can still be undone, as nobody is in trouble at the start, so hints work as before.

### Home already

On levels whose id starts with `home-` some start across the river and belong there. The goal is the usual one, with everyone across, and so is the graph: only the start is another position in it. They count as **brought back** when they are fetched, and a fingerprint tells them from the same animals on the other shore.

## Measuring difficulty

| Measure        | What it says about playing                                   |
| -------------- | ------------------------------------------------------------ |
| Fewest trips   | How far ahead the end is                                     |
| Brought back   | How often you must undo progress, the step players don't see |
| Empty trips    | How often you must leave someone behind who could have come  |
| Positions      | How big the maze is                                          |
| Losing trips   | How easy it is to lose                                       |
| Best solutions | How many ways there are to solve it in the fewest trips      |
| Choice         | How many options you have to weigh on the way                |
| Forced         | How much of the way leaves nothing to decide                 |

**Choice** looks at the best solutions only. In a position _p_ on the way, the options are the safe trips but for the one that undoes the last, and the good ones are those on a best solution. Over a best solution, that adds up to:

```math
\text{choice} = \sum_{p} \log_2 \frac{\text{options}(p)}{\text{good}(p)}
```

Where there are several best solutions it is their average. So 10 points of choice is about one chance in 1000 of finding a best solution by luck. A step with one option is **forced** and adds nothing, and so does one where every option is good. The classic has a choice of 0: there is never more than one safe trip that isn't a step back.

The **score** puts the three that say most into one number:

```math
\text{score} = \frac{\text{choice} + \text{fewest trips} + \text{brought back}}{2}
```

A trip that loses at once is no option, as one look ahead shows it.

**Empty trips** only count where some start across the river, and only while someone on that shore wants to cross. Elsewhere the boat goes back empty all the time, as nobody there has anywhere to go. But where someone is waiting, a player wants to fill the boat, so leaving empty is a trick (`trade-chain`). They are measured, but not in the score. What counts is the best solution that also carries the fewest, which is what three stars take.

The score is a first guess, not yet compared with how children do. It knows nothing about how new an idea is: the classic is harder for someone who has never brought anyone back than the same score later on. How it is used is in [decision 0005](../product/decisions/0005-river-crossing-levels.md).

## How many levels there are

This first count is by the score until 2026-12-30, which counted trips at random instead of choice ([decision 0005](../product/decisions/0005-river-crossing-levels.md)). It shows what each rule added, not what a puzzle scores today. What is left by today's score comes after it.

Counted on 2026-12-26, before the elephant and the owl, and when the skunk didn't sail with food either, so the numbers with a skunk have changed a little since. For levels with:

- at least one pair, 8 items at most, and 3 of a kind at most
- room for everyone on one shore (10 places)
- 3 seats at most, and no more than one above the smallest boat
- one skunk at most, and then at least 2 seats
- geese only with a fox, and at least two
- two roosters or none, with corn and without a fox
- 13 trips at most

| Difficulty | Eating pairs only | With a guard dog | With a chick | With a skunk | With geese | With roosters | Together |
| ---------- | ----------------- | ---------------- | ------------ | ------------ | ---------- | ------------- | -------- |
| Easy       | 29                | 11               | 169          | 0            | 41         | 6             | 256      |
| Medium     | 115               | 325              | 1591         | 266          | 936        | 15            | 3248     |
| Hard       | 225               | 1009             | 3651         | 1545         | 1863       | 96            | 8389     |
| Very hard  | 234               | 597              | 2714         | 474          | 643        | 680           | 5342     |
| **All**    | 603               | 1942             | 8125         | 2285         | 3483       | 797           | 17235    |
| **Shapes** | 42                | 140              | 461          | 261          | 518        | 122           | 1544     |

Each puzzle counts in the first column that can make it, and a column may use the animals of those before it. So the skunk has no easy ones: a cow in a boat with two seats already made `first-skunk`. Every new rule brought more shapes than the pairs alone. More animals of the kinds we have only add puzzles that feel alike. Easy puzzles stay scarce, so each new idea should start with one.

### What is left for more levels

Counted on 2026-12-31 with today's score, all animals but the donkey, the raccoon and the kangaroo, which came later, and 1 to 3 seats, at most one above the smallest boat. A puzzle has two to eight items, at most four signs, and no more of a kind than we have drawings of (3 at most). It follows decision 0005 on who meets whom. Left out are the 200 levels of that day (batches 23 and 24 have since taken 16 of these puzzles, here and under trading places), puzzles with the same maze as one of them, and shapes that already have four:

| Score    | Puzzles left | With a lion | With at most six items |
| -------- | ------------ | ----------- | ---------------------- |
| Under 5  | 1895         | 356         | 1787                   |
| 5 to 7   | 5318         | 941         | 2244                   |
| 7 to 9   | 9977         | 2497        | 1334                   |
| 9 to 11  | 8407         | 2310        | 360                    |
| 11 to 13 | 4940         | 1706        | 39                     |
| 13 to 14 | 964          | 459         | 1                      |
| 14 to 16 | 720          | 401         | 0                      |
| Over 16  | 204          | 178         | 0                      |

Most of these are no good as levels. **From 7 to 9**, where most are left, 3538 in 1283 shapes remain without those where someone is only along for the ride, where 70% or more of 7 trips or more are forced, or where the sparrow never rides. Of those, 75 in 58 shapes have at most six items, at most eight best solutions and two or more kinds that come back; 30 of the 75 have no lion. A pick still has to pass the tests on a trip that only the owl or the lion loses, and every line-up has to fit two rows of five. This count skips both.

**The hardest scores 22.9**: a wolf, a sheep, two corn, a dog, two cows and a lion in two seats, with 17 trips and 8 items brought back. With at most 13 trips it is 20.3, without the lion 19.1, and with at most six items 14.0. Levels stop at 16, so the numbers are no limit.

With four seats, which no level has, there were 6066 more puzzles on 2026-12-29.

**Trading places** has room of its own. Counted the same day, for two to six items, at least 3 trips, nobody only along for the ride and nobody in trouble at the start:

| Score    | Puzzles left | With a lion |
| -------- | ------------ | ----------- |
| Under 5  | 925          | 329         |
| 5 to 7   | 2587         | 1298        |
| 7 to 9   | 1736         | 1082        |
| 9 to 11  | 444          | 352         |
| 11 to 13 | 98           | 84          |
| 13 to 14 | 25           | 25          |
| 14 to 16 | 25           | 25          |
| Over 16  | 10           | 10          |

Most have six items: only 134 of those from 7 to 9 have five or fewer. Without the lion the hardest scores 13.0.

**Someone who is home already** has even more. On 2027-01-01 we tried all puzzles of up to five items and a random part of those with six or seven, with at most two kinds at home, four signs and eight best solutions. In 15,458 of them the fewest trips can't be reached without help from across the river, and the scores run from 2.5 to 15.5. They have all animals of that day, and up to three budgies. Some would leave a player stuck after a budgie flew, which this count didn't check. Only about one in three hundred needs an empty trip past someone who wants to cross.

### The longest levels

With the limits above, no puzzle takes more than 19 trips, whether the sides trade places or not. Three long ones, with today's score:

| Trips | Score | Seats | Items                                 | Why                                            |
| ----- | ----- | ----- | ------------------------------------- | ---------------------------------------------- |
| 15    | 12.5  | 2     | fox, 2 cows, 2 geese, lion            | Level 237: the fox has to come back            |
| 17    | 13.1  | 2     | 3 wolves, fox, cat, 2 cows, lion      | The lion fetches five animals, one by one      |
| 19    | 15.6  | 1     | 2 wolves, fox, 2 cats, mouse, 2 geese | The longest; most trips back are an empty boat |

## Further reading

On the history:

- Peter J. Burkholder, [Alcuin of York's "Propositiones ad Acuendos Juvenes"](https://www.math.muni.cz/~sisma/alcuin/anglicky1.pdf) (PDF): introduction, commentary, and the Latin text with an English translation. Problem 18 is the classic.
- [Wolf, goat and cabbage problem](https://en.wikipedia.org/wiki/Wolf,_goat_and_cabbage_problem) and [Propositiones ad Acuendos Juvenes](https://en.wikipedia.org/wiki/Propositiones_ad_Acuendos_Juvenes) on Wikipedia.
- Not read yet, cited by Wikipedia: John Hadley and David Singmaster, [Problems to Sharpen the Young](https://www.jstor.org/stable/3620384), The Mathematical Gazette 76, 1992 (another translation), and Marcia Ascher, [A River-Crossing Problem in Cross-Cultural Perspective](https://doi.org/10.2307/2691506), Mathematics Magazine 63(1), 1990 (the folk tales).

On the maths:

- Péter Csorba, Cor Hurkens and Gerhard Woeginger, [The Alcuin number of a graph and its connections to the vertex cover number](https://research.tue.nl/en/publications/the-alcuin-number-of-a-graph-and-its-connections-to-the-vertex-co/), SIAM Review 54(1), 2012.
- [River crossing puzzle](https://en.wikipedia.org/wiki/River_crossing_puzzle) on Wikipedia.
