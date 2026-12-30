# The maths of River Crossing

River crossing puzzles are graph theory: one graph says who can't be left together, a second one is the puzzle itself. Both are small, so a solver can visit all of it and measure a level exactly. The results per level are in [levels.md](levels.md); the code is `src/features/river-crossing/engine/analysis.ts`.

## Where the puzzle comes from

The classic is known as the **wolf, goat and cabbage** puzzle. The oldest known version is problem 18 in _Propositiones ad Acuendos Juvenes_ ("Problems to Sharpen the Young"), a medieval Latin collection. In Peter Burkholder's translation:

> A certain man needed to take a wolf, a she-goat and a load of cabbage across a river. However, he could only find a boat which would carry two of these [at a time]. Thus, what rule did he employ so as to get all of them across unharmed?

- **Age:** the oldest known copy is from the late 800s, says Wikipedia.
- **Author:** traditionally Alcuin of York (died 804), but nobody knows for sure. Burkholder calls it a tentative attribution.
- **The solution given** is the one in the game: goat over, wolf over, goat back, cabbage over, goat over.
- **Other casts:** wolf, sheep and cabbage; fox, goose and beans; fox, chicken and grain. The puzzle is also told as a folk tale in many countries (type ATU 1579).

Level 49 (`classic`) is this puzzle, with the same three ([decision 0005](../product/decisions/0005-river-crossing-levels.md)).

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

### The elephant

The elephant takes two seats, like the cow, and a line joins it to the mouse. Without a mouse it is a cow. The mouse now sits between two neighbours, the cheese and the elephant, as the sheep does between the wolf and the corn, but one of them fills the boat. So with two seats, mouse, cheese and elephant (`mouse-cheese-elephant`) takes 5 trips and brings the mouse back once.

### The sparrow

The sparrow has two lines, to the cat and to the corn. Its other rule is about the boat, like the chick's: beside a cow or an elephant it takes no seat. So the seats of a load are no longer a plain sum, and a cow in a boat with two seats no longer sails alone. One more aboard still never takes fewer seats (a cow that joins a sparrow adds one), so any order of boarding works.

The ride can save a level: with two seats, a cat, a cow, a sparrow and a lion (`sparrow-lion-two-seats`) have no solution without it.

### The owl

The owl has no line in this graph either: it minds how many animals are left with it, not who. A shore with an owl and two other animals or more is unsafe, whoever they are. So every shore without the captain holds at most one animal beside the owl, and food for free. It needs three other animals to matter, two of which may be left together: beside the classic alone only the wolf and the sheep could wake it, and they lose anyway. With a cat as well and two seats (`classic-cat-owl`) the sheep has to come back once, which a second cat in the owl's place wouldn't ask.

As that rule isn't about pairs, the sums in the next section don't hold for a level with an owl.

### How big the boat must be

This is for levels without a guarded pair (the dog's or the geese's), a chick, a skunk, a sparrow or an owl. The first trip leaves a safe shore behind, so the items aboard must touch every line. Such a set is a **vertex cover**. With β as the seats the smallest one takes, a level needs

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

Items with the same seats, or that both sail alone, with the same enemies, the same pairs to guard, the same wish for company or none, and on a level with a chick both animals or both food, can swap places without changing anything. In the classic, both the wolf and the corn only conflict with the sheep, so wolf, sheep and corn is the same puzzle as two wolves and a sheep. Add a dog and they differ, since it keeps only the wolf away.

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

**Empty trips** only count where the two sides trade places, and only while someone on that shore wants to cross. Elsewhere the boat goes back empty all the time, as nobody there has anywhere to go. But where someone is waiting, a player wants to fill the boat, so leaving empty is a trick (`trade-chain`). They are measured, but not in the score.

The score is a first guess, not yet compared with how children do. It knows nothing about how new an idea is: the classic is harder for someone who has never brought anyone back than the same score later on. How it is used is in [decision 0005](../product/decisions/0005-river-crossing-levels.md).

## How many levels there are

The counts in this chapter use the score until 2026-12-30, which counted trips at random instead of choice ([decision 0005](../product/decisions/0005-river-crossing-levels.md)). They say how much is left, not what a puzzle scores today.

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

Counted on 2026-12-29, with the lion, the elephant and the owl, for 1 to 3 seats. The limits are those above and those of decision 0005 on who meets whom, with at most four signs, and no more of a kind than we have drawings of (3 at most). That gives 26,795 puzzles in 2632 shapes. Without the 160 levels of that day, and without shapes that already have four:

| Score    | Puzzles left | With a lion | With at most six items |
| -------- | ------------ | ----------- | ---------------------- |
| Under 5  | 499          | 99          | 499                    |
| 5 to 7   | 4205         | 736         | 2285                   |
| 7 to 9   | 11115        | 2391        | 1431                   |
| 9 to 11  | 6462         | 1913        | 502                    |
| 11 to 13 | 3475         | 1417        | 107                    |
| 13 to 14 | 436          | 288         | 11                     |
| Over 14  | 446          | 342         | 5                      |

**The hardest scores 20.3**: two corn, two cows, a chick, two roosters and a lion in three seats, with 13 trips and 11 items brought back. Without the lion the hardest is 15.7, and without the roosters too it is 14.8. So the numbers are no limit for more levels. Ten of these puzzles became levels the same day, nine of them above 14. A pick still has to pass the tests on mazes, and on a trip that only the owl or the lion loses, which this count skips.

Above 14 the score mostly counts items brought back, so a high one can mean the same few steps over and over. These stand out, each with everyone needed. All but the last are levels now:

| Score | Seats | Trips | Brought back | Best solutions | Items                                       | Why                                               |
| ----- | ----- | ----- | ------------ | -------------- | ------------------------------------------- | ------------------------------------------------- |
| 10.6  | 2     | 9     | 4            | 1              | cow, skunk, owl, lion                       | The hardest with four items                       |
| 14.7  | 2     | 13    | 6            | 1              | mouse, 2 cheeses, 2 cows, lion              | One solution, two signs, reads the same backwards |
| 14.8  | 2     | 13    | 4            | 16             | wolf, sheep, hen, dog, cat, cow, skunk, owl | Hard by its size, not by bringing back            |
| 15.9  | 2     | 13    | 8            | 16             | fox, cat, 2 geese, owl, lion                | The hardest with six items                        |
| 17.9  | 3     | 11    | 8            | 8              | wolf, sheep, dog, cat, 2 cows, owl, lion    | The hardest without roosters                      |

With four seats, which no level has, there are 6066 more puzzles, up to 17.2.

**Trading places** has room of its own, counted the same day with at least 3 trips, at most 13, and nobody only along for the ride: 14 puzzles with two items, 107 with three, 283 with four and about 2,400 with five, from 3.3 to 14.0. With two to five items, those without the lion stop at about 10. A sample of six items reached 16.0. All six-item ones were measured on 2026-12-30: those above 14 all have a lion. Fourteen are levels.

### The longest levels

The counts above stop at 13 trips, but the puzzles don't. Counted on 2026-12-29 without that limit, for 1 to 3 seats, eight items and the rules of decision 0005, up to a score of 16:

| Trips | Score | Seats | Items                                 | Why                                            |
| ----- | ----- | ----- | ------------------------------------- | ---------------------------------------------- |
| 15    | 14.9  | 2     | fox, 2 cows, 2 geese, lion            | Level 179: the fox has to come back            |
| 17    | 15.3  | 2     | 3 wolves, fox, cat, 2 cows, lion      | The lion fetches five animals, one by one      |
| 19    | 11.8  | 1     | 2 wolves, fox, 2 cats, mouse, 2 geese | The longest; most trips back are an empty boat |

Trading places reaches 31 trips, but above 19 every puzzle scores over 20. So the score is what limits the length, not the animals.

## Further reading

On the history:

- Peter J. Burkholder, [Alcuin of York's "Propositiones ad Acuendos Juvenes"](https://www.math.muni.cz/~sisma/alcuin/anglicky1.pdf) (PDF): introduction, commentary, and the Latin text with an English translation. Problem 18 is the classic.
- [Wolf, goat and cabbage problem](https://en.wikipedia.org/wiki/Wolf,_goat_and_cabbage_problem) and [Propositiones ad Acuendos Juvenes](https://en.wikipedia.org/wiki/Propositiones_ad_Acuendos_Juvenes) on Wikipedia.
- Not read yet, cited by Wikipedia: John Hadley and David Singmaster, [Problems to Sharpen the Young](https://www.jstor.org/stable/3620384), The Mathematical Gazette 76, 1992 (another translation), and Marcia Ascher, [A River-Crossing Problem in Cross-Cultural Perspective](https://doi.org/10.2307/2691506), Mathematics Magazine 63(1), 1990 (the folk tales).

On the maths:

- Péter Csorba, Cor Hurkens and Gerhard Woeginger, [The Alcuin number of a graph and its connections to the vertex cover number](https://research.tue.nl/en/publications/the-alcuin-number-of-a-graph-and-its-connections-to-the-vertex-co/), SIAM Review 54(1), 2012.
- [River crossing puzzle](https://en.wikipedia.org/wiki/River_crossing_puzzle) on Wikipedia.
