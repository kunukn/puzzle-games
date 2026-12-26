<!-- Generated from LEVELS in src/features/river-crossing/logic.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

| #   | Level               | Items | Seats | Smallest boat | Fewest trips | Best solutions | Brought back | Positions | Losing trips | Random trips | Score | Difficulty |
| --- | ------------------- | ----- | ----- | ------------- | ------------ | -------------- | ------------ | --------- | ------------ | ------------ | ----- | ---------- |
| 1   | first-trip          | 1     | 1     | 1             | 1            | 1              | 0            | 3         | 0%           | 3            | 1.6   | Easy       |
| 2   | two-trips           | 2     | 1     | 1             | 3            | 2              | 0            | 6         | 9%           | 9            | 3.2   | Easy       |
| 3   | first-cow           | 2     | 2     | 2             | 3            | 2              | 0            | 7         | 0%           | 12           | 3.6   | Easy       |
| 4   | first-chick         | 3     | 2     | 2             | 3            | 8              | 0            | 12        | 9%           | 10           | 3.3   | Easy       |
| 5   | mouse-cheese-cow    | 3     | 3     | 2             | 3            | 10             | 0            | 12        | 10%          | 11           | 3.5   | Easy       |
| 6   | cat-mouse-cheese    | 3     | 2     | 1             | 3            | 5              | 0            | 8         | 17%          | 10           | 3.3   | Easy       |
| 7   | dog-and-sheep       | 3     | 2     | 1             | 3            | 10             | 0            | 13        | 8%           | 12           | 3.6   | Easy       |
| 8   | cat-mouse-chick     | 3     | 2     | 2             | 3            | 6              | 0            | 10        | 20%          | 10           | 3.3   | Easy       |
| 9   | chain-three-seats   | 4     | 3     | 2             | 3            | 26             | 0            | 16        | 29%          | 13           | 3.7   | Easy       |
| 10  | fox-and-mouse       | 4     | 3     | 2             | 3            | 32             | 0            | 18        | 21%          | 14           | 3.8   | Easy       |
| 11  | chick-in-a-crowd    | 5     | 3     | 2             | 3            | 8              | 0            | 20        | 28%          | 21           | 4.4   | Easy       |
| 12  | two-cats-chick      | 3     | 2     | 2             | 3            | 2              | 1            | 8         | 22%          | 12           | 4.6   | Easy       |
| 13  | corn-hen-cat-chick  | 4     | 2     | 2             | 3            | 4              | 0            | 18        | 23%          | 24           | 4.6   | Easy       |
| 14  | chick-and-dog       | 5     | 3     | 2             | 3            | 24             | 0            | 44        | 17%          | 26           | 4.7   | Easy       |
| 15  | first-skunk         | 3     | 2     | 1             | 5            | 8              | 0            | 12        | 12%          | 27           | 4.8   | Easy       |
| 16  | dog-cat-chick       | 5     | 3     | 2             | 3            | 16             | 0            | 34        | 28%          | 27           | 4.8   | Easy       |
| 17  | fox-and-hen         | 4     | 2     | 2             | 3            | 2              | 0            | 16        | 33%          | 30           | 4.9   | Easy       |
| 18  | dog-cow-chick       | 5     | 3     | 2             | 3            | 6              | 0            | 55        | 8%           | 34           | 5.1   | Medium     |
| 19  | bystander           | 3     | 1     | 1             | 5            | 2              | 0            | 12        | 13%          | 35           | 5.1   | Medium     |
| 20  | skunk-and-dog       | 4     | 2     | 1             | 5            | 32             | 0            | 27        | 9%           | 36           | 5.2   | Medium     |
| 21  | wolves-sheep-cow    | 5     | 3     | 2             | 5            | 32             | 0            | 20        | 33%          | 38           | 5.2   | Medium     |
| 22  | guard-dog           | 3     | 1     | 1             | 5            | 2              | 0            | 13        | 10%          | 40           | 5.3   | Medium     |
| 23  | chain-cow-chick     | 5     | 3     | 2             | 5            | 134            | 0            | 32        | 33%          | 42           | 5.4   | Medium     |
| 24  | classic-cow         | 4     | 2     | 2             | 5            | 4              | 0            | 16        | 22%          | 43           | 5.4   | Medium     |
| 25  | skunk-and-chick     | 4     | 2     | 2             | 5            | 4              | 0            | 20        | 25%          | 49           | 5.6   | Medium     |
| 26  | second-seat         | 4     | 2     | 2             | 5            | 5              | 1            | 10        | 27%          | 31           | 5.9   | Medium     |
| 27  | cat-cow-chick       | 3     | 2     | 2             | 5            | 2              | 1            | 12        | 15%          | 30           | 5.9   | Medium     |
| 28  | chicks-and-cows     | 6     | 3     | 2             | 5            | 38             | 0            | 54        | 12%          | 63           | 6.0   | Medium     |
| 29  | skunk-cheese-cow    | 4     | 2     | 2             | 7            | 8              | 0            | 18        | 15%          | 65           | 6.0   | Medium     |
| 30  | dog-and-cheese      | 4     | 1     | 1             | 7            | 8              | 0            | 27        | 11%          | 75           | 6.2   | Medium     |
| 31  | cat-in-the-middle   | 5     | 2     | 2             | 5            | 12             | 0            | 32        | 37%          | 79           | 6.3   | Medium     |
| 32  | third-seat          | 6     | 3     | 2             | 5            | 92             | 0            | 52        | 45%          | 85           | 6.4   | Medium     |
| 33  | classic-dog         | 4     | 1     | 1             | 7            | 2              | 0            | 22        | 28%          | 89           | 6.5   | Medium     |
| 34  | classic             | 3     | 1     | 1             | 7            | 1              | 1            | 8         | 24%          | 49           | 6.6   | Medium     |
| 35  | hen-and-cheeses     | 5     | 2     | 2             | 5            | 2              | 1            | 20        | 31%          | 52           | 6.7   | Medium     |
| 36  | skunk-wolves-fox    | 6     | 3     | 2             | 5            | 12             | 0            | 48        | 33%          | 108          | 6.8   | Medium     |
| 37  | chain-cow           | 5     | 2     | 2             | 5            | 2              | 0            | 32        | 38%          | 111          | 6.8   | Medium     |
| 38  | two-wolves-dog      | 5     | 1     | 1             | 9            | 2              | 0            | 25        | 22%          | 126          | 7.0   | Medium     |
| 39  | farm-dog-chick      | 6     | 2     | 2             | 5            | 4              | 0            | 72        | 36%          | 128          | 7.0   | Hard       |
| 40  | two-chains-cow      | 7     | 3     | 2             | 5            | 14             | 0            | 64        | 44%          | 141          | 7.1   | Hard       |
| 41  | wolves-and-hen      | 5     | 2     | 2             | 5            | 2              | 1            | 22        | 45%          | 74           | 7.2   | Hard       |
| 42  | skunk-cat-cow       | 4     | 2     | 2             | 7            | 2              | 1            | 18        | 18%          | 66           | 7.0   | Hard       |
| 43  | hen-and-chicks      | 5     | 2     | 2             | 5            | 4              | 1            | 24        | 34%          | 73           | 7.2   | Hard       |
| 44  | dog-and-mouse       | 5     | 1     | 1             | 9            | 4              | 0            | 40        | 26%          | 182          | 7.5   | Hard       |
| 45  | hen-cat-mouse-chick | 5     | 2     | 2             | 5            | 4              | 1            | 30        | 38%          | 103          | 7.7   | Hard       |
| 46  | classic-cat         | 4     | 1     | 1             | 9            | 2              | 1            | 16        | 30%          | 104          | 7.7   | Hard       |
| 47  | two-hens-chick-cow  | 6     | 2     | 2             | 7            | 2              | 1            | 40        | 32%          | 121          | 7.9   | Hard       |
| 48  | skunk-two-dogs      | 6     | 3     | 2             | 7            | 120            | 1            | 40        | 35%          | 123          | 7.9   | Hard       |
| 49  | dog-and-cat         | 4     | 1     | 1             | 9            | 4              | 1            | 20        | 28%          | 138          | 8.1   | Hard       |
| 50  | three-cats-cheese   | 5     | 2     | 2             | 7            | 10             | 2            | 20        | 37%          | 75           | 8.2   | Hard       |
| 51  | two-chicks-farm     | 8     | 3     | 3             | 5            | 10             | 0            | 72        | 62%          | 320          | 8.3   | Hard       |
| 52  | dog-cat-chick-cow   | 6     | 2     | 2             | 7            | 12             | 1            | 68        | 38%          | 187          | 8.5   | Hard       |
| 53  | double-classic      | 6     | 2     | 2             | 7            | 1              | 2            | 14        | 53%          | 97           | 8.6   | Hard       |
| 54  | fox-cat-cow         | 6     | 2     | 2             | 7            | 8              | 1            | 48        | 40%          | 199          | 8.6   | Hard       |
| 55  | dog-chain           | 6     | 2     | 2             | 7            | 44             | 1            | 54        | 50%          | 236          | 8.9   | Hard       |
| 56  | dog-cat-mouse       | 5     | 1     | 1             | 11           | 4              | 1            | 32        | 43%          | 243          | 8.9   | Hard       |
| 57  | double-chick        | 6     | 2     | 2             | 7            | 2              | 2            | 24        | 49%          | 126          | 9.0   | Hard       |
| 58  | cats-and-hen        | 7     | 3     | 3             | 5            | 4              | 2            | 36        | 52%          | 141          | 9.1   | Very hard  |
| 59  | skunk-three-cats    | 6     | 2     | 2             | 9            | 4              | 2            | 24        | 48%          | 149          | 9.2   | Very hard  |
| 60  | dog-three-cats      | 6     | 2     | 2             | 7            | 2              | 2            | 28        | 55%          | 157          | 9.3   | Very hard  |
| 61  | farm                | 5     | 2     | 2             | 7            | 40             | 2            | 26        | 49%          | 164          | 9.4   | Very hard  |
| 62  | two-chains          | 6     | 2     | 2             | 7            | 9              | 2            | 32        | 49%          | 200          | 9.6   | Very hard  |
| 63  | dogs-and-cats       | 6     | 2     | 2             | 7            | 2              | 2            | 34        | 47%          | 230          | 9.8   | Very hard  |
| 64  | dog-two-mice        | 6     | 2     | 2             | 7            | 6              | 2            | 40        | 56%          | 244          | 9.9   | Very hard  |
| 65  | finale              | 7     | 2     | 2             | 11           | 12             | 2            | 36        | 51%          | 251          | 10.0  | Very hard  |
| 66  | three-cats-chick    | 4     | 2     | 2             | 7            | 1              | 4            | 10        | 35%          | 63           | 10.0  | Very hard  |
| 67  | skunk-farm          | 6     | 2     | 2             | 9            | 40             | 2            | 40        | 55%          | 260          | 10.0  | Very hard  |
| 68  | chick-mouse-cow     | 8     | 2     | 2             | 9            | 8              | 1            | 120       | 49%          | 515          | 10.0  | Very hard  |
| 69  | mice-chicks-cow     | 7     | 2     | 2             | 9            | 10             | 2            | 56        | 61%          | 348          | 10.4  | Very hard  |
| 70  | farm-cheese         | 6     | 2     | 2             | 7            | 10             | 2            | 52        | 54%          | 379          | 10.6  | Very hard  |
| 71  | farm-dog            | 6     | 2     | 2             | 7            | 12             | 2            | 52        | 50%          | 406          | 10.7  | Very hard  |
| 72  | two-dogs-cow        | 7     | 2     | 2             | 9            | 2              | 2            | 60        | 59%          | 483          | 10.9  | Very hard  |
| 73  | chick-and-mice      | 8     | 2     | 2             | 9            | 10             | 2            | 80        | 58%          | 545          | 11.1  | Very hard  |
| 74  | skunk-farm-cow      | 7     | 2     | 2             | 11           | 60             | 2            | 60        | 56%          | 472          | 10.9  | Very hard  |
| 75  | chicks-and-cheese   | 7     | 2     | 2             | 9            | 4              | 3            | 38        | 60%          | 267          | 11.1  | Very hard  |
| 76  | two-cats-cow        | 7     | 2     | 2             | 9            | 8              | 2            | 80        | 57%          | 585          | 11.2  | Very hard  |
| 77  | farm-chicks-cheese  | 8     | 2     | 2             | 9            | 36             | 2            | 96        | 53%          | 711          | 11.5  | Very hard  |
| 78  | farm-dog-cow        | 7     | 2     | 2             | 9            | 32             | 2            | 104       | 52%          | 885          | 11.8  | Very hard  |
| 79  | farm-cats-cow       | 8     | 2     | 2             | 11           | 576            | 2            | 160       | 57%          | 1310         | 12.4  | Very hard  |
| 80  | farm-chick-cow      | 8     | 2     | 2             | 11           | 144            | 3            | 112       | 64%          | 720          | 12.5  | Very hard  |

- **Smallest boat:** the fewest seats that would still solve it. More seats than that make a level easier.
- **Best solutions:** the different ways to solve it in the fewest trips.
- **Brought back:** the fewest items a best solution takes back to the start shore.
- **Positions:** the different safe positions that can be reached.
- **Losing trips:** the share of all possible trips, from all those positions, that end with someone eaten.
- **Random trips:** the average number of trips for a player who picks any safe trip at random.
- **Score:** log2(random trips) + brought back. Under 5 is easy, under 7 medium, under 9 hard.

Items that can swap places without changing the puzzle count as the same.

## Score by level

```mermaid
xychart-beta
  x-axis "Level" 1 --> 80
  y-axis "Score" 0 --> 13
  line [1.6, 3.2, 3.6, 3.3, 3.5, 3.3, 3.6, 3.3, 3.7, 3.8, 4.4, 4.6, 4.6, 4.7, 4.8, 4.8, 4.9, 5.1, 5.1, 5.2, 5.2, 5.3, 5.4, 5.4, 5.6, 5.9, 5.9, 6.0, 6.0, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.8, 7.0, 7.0, 7.1, 7.2, 7.0, 7.2, 7.5, 7.7, 7.7, 7.9, 7.9, 8.1, 8.2, 8.3, 8.5, 8.6, 8.6, 8.9, 8.9, 9.0, 9.1, 9.2, 9.3, 9.4, 9.6, 9.8, 9.9, 10.0, 10.0, 10.0, 10.0, 10.4, 10.6, 10.7, 10.9, 11.1, 10.9, 11.1, 11.2, 11.5, 11.8, 12.4, 12.5]
```

## Levels

### 1. first-trip

- **Items:** sheep
- **Seats:** 1
- **Pairs:** none
- **Difficulty:** Easy (1.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep

### 2. two-trips

- **Items:** wolf, sheep
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Difficulty:** Easy (3.2)
- **Same puzzle as:** none
- **Same shape as:** 34 (classic)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf

### 3. first-cow

- **Items:** sheep, cow
- **Seats:** 2
- **Pairs:** none
- **Difficulty:** Easy (3.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow
2. Back: nobody
3. Over: sheep

### 4. first-chick

- **Items:** wolf, sheep, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep
- **Never the only passenger:** chick
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** 57 (double-chick)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, chick

### 5. mouse-cheese-cow

- **Items:** mouse, cheese, cow
- **Seats:** 3
- **Pairs:** mouse eats cheese
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** 21 (wolves-sheep-cow)

A best solution:

1. Over: cheese
2. Back: nobody
3. Over: mouse, cow

### 6. cat-mouse-cheese

- **Items:** cat, mouse, cheese
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** 26 (second-seat), 53 (double-classic)

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: cat, cheese

### 7. dog-and-sheep

- **Items:** wolf, sheep, dog
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Easy (3.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, dog

### 8. cat-mouse-chick

- **Items:** cat, mouse, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: cat

### 9. chain-three-seats

- **Items:** dog, cat, mouse, cheese
- **Seats:** 3
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (3.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: dog, mouse

### 10. fox-and-mouse

- **Items:** fox, hen, mouse, cheese
- **Seats:** 3
- **Pairs:** fox eats hen, mouse eats cheese
- **Difficulty:** Easy (3.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cheese
2. Back: nobody
3. Over: fox, mouse

### 11. chick-in-a-crowd

- **Items:** 2 wolf, 2 sheep, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never the only passenger:** chick
- **Difficulty:** Easy (4.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf, chick

### 12. two-cats-chick

- **Items:** 2 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** 66 (three-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat

### 13. corn-hen-cat-chick

- **Items:** corn, hen, cat, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** 43 (hen-and-chicks)

A best solution:

1. Over: hen, chick
2. Back: nobody
3. Over: corn, cat

### 14. chick-and-dog

- **Items:** wolf, sheep, corn, dog, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Never the only passenger:** chick
- **Difficulty:** Easy (4.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, chick
2. Back: nobody
3. Over: wolf, sheep, dog

### 15. first-skunk

- **Items:** wolf, sheep, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep
- **Always the only passenger:** skunk
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** 24 (classic-cow), 29 (skunk-cheese-cow), 65 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: wolf

### 16. dog-cat-chick

- **Items:** wolf, sheep, dog, cat, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cat
2. Back: nobody
3. Over: wolf, dog, chick

### 17. fox-and-hen

- **Items:** fox, hen, corn, sheep
- **Seats:** 2
- **Pairs:** fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 41 (wolves-and-hen)

A best solution:

1. Over: hen, sheep
2. Back: nobody
3. Over: fox, corn

### 18. dog-cow-chick

- **Items:** wolf, sheep, dog, cow, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never the only passenger:** chick
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, chick
2. Back: nobody
3. Over: wolf, sheep, dog

### 19. bystander

- **Items:** wolf, sheep, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** 46 (classic-cat)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf

### 20. skunk-and-dog

- **Items:** wolf, sheep, dog, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Always the only passenger:** skunk
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: skunk
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: wolf, dog

### 21. wolves-sheep-cow

- **Items:** 2 wolf, 2 sheep, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** 5 (mouse-cheese-cow)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: 2 wolf

### 22. guard-dog

- **Items:** wolf, sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (5.3)
- **Same puzzle as:** none
- **Same shape as:** 38 (two-wolves-dog)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: dog
4. Back: nobody
5. Over: wolf

### 23. chain-cow-chick

- **Items:** cat, mouse, cheese, cow, chick
- **Seats:** 3
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never the only passenger:** chick
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cat, cheese

### 24. classic-cow

- **Items:** wolf, sheep, corn, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** 15 (first-skunk), 29 (skunk-cheese-cow), 65 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, corn

### 25. skunk-and-chick

- **Items:** cat, mouse, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick
- **Never the only passenger:** chick
- **Always the only passenger:** skunk
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: cat

### 26. second-seat

- **Items:** wolf, sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 53 (double-classic)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, corn
4. Back: sheep
5. Over: corn, sheep

### 27. cat-cow-chick

- **Items:** cat, cow, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 42 (skunk-cat-cow), 59 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: cat
5. Over: cat, chick

### 28. chicks-and-cows

- **Items:** wolf, sheep, 2 cow, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never the only passenger:** 2 chick
- **Difficulty:** Medium (6.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, chick
2. Back: nobody
3. Over: cow, chick
4. Back: nobody
5. Over: wolf, cow

### 29. skunk-cheese-cow

- **Items:** mouse, cheese, cow, skunk
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Always the only passenger:** skunk
- **Difficulty:** Medium (6.0)
- **Same puzzle as:** none
- **Same shape as:** 15 (first-skunk), 24 (classic-cow), 65 (finale)

A best solution:

1. Over: cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: nobody
7. Over: mouse

### 30. dog-and-cheese

- **Items:** wolf, sheep, dog, cheese
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: wolf

### 31. cat-in-the-middle

- **Items:** hen, cat, mouse, cheese, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never the only passenger:** chick
- **Difficulty:** Medium (6.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: hen
4. Back: nobody
5. Over: cat, cheese

### 32. third-seat

- **Items:** wolf, sheep, corn, fox, hen, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep, fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Medium (6.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, corn, fox

### 33. classic-dog

- **Items:** wolf, sheep, corn, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: nobody
3. Over: wolf
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: sheep

### 34. classic

- **Items:** wolf, sheep, corn
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** 2 (two-trips)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf
4. Back: sheep
5. Over: corn
6. Back: nobody
7. Over: sheep

### 35. hen-and-cheeses

- **Items:** hen, cat, mouse, 2 cheese
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: hen, mouse

### 36. skunk-wolves-fox

- **Items:** 2 wolf, sheep, fox, hen, skunk
- **Seats:** 3
- **Pairs:** wolf eats sheep, fox eats hen
- **Always the only passenger:** skunk
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: 2 wolf, fox

### 37. chain-cow

- **Items:** dog, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** 67 (skunk-farm), 72 (two-dogs-cow), 74 (skunk-farm-cow)

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 38. two-wolves-dog

- **Items:** 2 wolf, 2 sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (7.0)
- **Same puzzle as:** none
- **Same shape as:** 22 (guard-dog)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: wolf
8. Back: nobody
9. Over: wolf

### 39. farm-dog-chick

- **Items:** wolf, sheep, corn, hen, dog, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn
- **Never the only passenger:** chick
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, chick
2. Back: nobody
3. Over: wolf, dog
4. Back: nobody
5. Over: sheep, hen

### 40. two-chains-cow

- **Items:** wolf, sheep, corn, cat, mouse, cheese, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, corn, mouse

### 41. wolves-and-hen

- **Items:** 2 wolf, sheep, corn, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** 17 (fox-and-hen)

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: 2 wolf
4. Back: sheep
5. Over: sheep, corn

### 42. skunk-cat-cow

- **Items:** cat, cow, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** chick
- **Always the only passenger:** skunk
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** 27 (cat-cow-chick), 59 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: cat
7. Over: cat, chick

### 43. hen-and-chicks

- **Items:** corn, hen, cat, 2 chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never the only passenger:** 2 chick
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** 13 (corn-hen-cat-chick)

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: corn, cat

### 44. dog-and-mouse

- **Items:** wolf, sheep, dog, mouse, cheese
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), mouse eats cheese
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: wolf
8. Back: nobody
9. Over: mouse

### 45. hen-cat-mouse-chick

- **Items:** corn, hen, cat, mouse, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats mouse, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: mouse, chick
4. Back: cat
5. Over: corn, cat

### 46. classic-cat

- **Items:** wolf, sheep, corn, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** 19 (bystander)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf
6. Back: sheep
7. Over: corn
8. Back: nobody
9. Over: sheep

### 47. two-hens-chick-cow

- **Items:** sheep, corn, 2 hen, cow, chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never the only passenger:** chick
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, chick
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: sheep, hen
6. Back: corn
7. Over: hen, corn

### 48. skunk-two-dogs

- **Items:** 2 dog, cat, 2 chick, skunk
- **Seats:** 3
- **Pairs:** dog eats cat, cat eats chick
- **Never the only passenger:** 2 chick
- **Always the only passenger:** skunk
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: 2 chick
6. Back: cat
7. Over: 2 dog, cat

### 49. dog-and-cat

- **Items:** wolf, sheep, dog, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat
- **Difficulty:** Hard (8.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: dog
6. Back: cat
7. Over: wolf
8. Back: nobody
9. Over: cat

### 50. three-cats-cheese

- **Items:** 3 cat, cheese, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Hard (8.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, chick
2. Back: nobody
3. Over: cat
4. Back: cheese, chick
5. Over: 2 cat
6. Back: nobody
7. Over: cheese, chick

### 51. two-chicks-farm

- **Items:** wolf, 2 sheep, 2 corn, hen, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never the only passenger:** 2 chick
- **Difficulty:** Hard (8.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, hen
2. Back: nobody
3. Over: 2 chick
4. Back: nobody
5. Over: wolf, 2 corn

### 52. dog-cat-chick-cow

- **Items:** wolf, sheep, dog, cat, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Hard (8.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: sheep, dog
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: wolf, cat

### 53. double-classic

- **Items:** 2 wolf, 2 sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 26 (second-seat)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf
4. Back: 2 sheep
5. Over: 2 corn
6. Back: nobody
7. Over: 2 sheep

### 54. fox-cat-cow

- **Items:** fox, hen, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** fox eats hen, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, mouse
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cat, cheese
6. Back: mouse
7. Over: fox, mouse

### 55. dog-chain

- **Items:** wolf, sheep, dog, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: wolf, dog
6. Back: cat
7. Over: cat, mouse

### 56. dog-cat-mouse

- **Items:** wolf, sheep, dog, cat, mouse
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat, cat eats mouse
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: mouse
6. Back: cat
7. Over: dog
8. Back: nobody
9. Over: wolf
10. Back: nobody
11. Over: cat

### 57. double-chick

- **Items:** 2 wolf, 2 sheep, corn, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never the only passenger:** chick
- **Difficulty:** Hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** 4 (first-chick)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: wolf, chick
4. Back: 2 sheep
5. Over: wolf, corn
6. Back: nobody
7. Over: 2 sheep

### 58. cats-and-hen

- **Items:** corn, hen, 3 cat, 2 chick
- **Seats:** 3
- **Pairs:** hen eats corn, cat eats chick
- **Never the only passenger:** 2 chick
- **Difficulty:** Very hard (9.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, 2 chick
2. Back: nobody
3. Over: 3 cat
4. Back: 2 chick
5. Over: corn, 2 chick

### 59. skunk-three-cats

- **Items:** 3 cat, 2 chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** 2 chick
- **Always the only passenger:** skunk
- **Difficulty:** Very hard (9.2)
- **Same puzzle as:** none
- **Same shape as:** 27 (cat-cow-chick), 42 (skunk-cat-cow)

A best solution:

1. Over: 2 chick
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: cat
6. Back: 2 chick
7. Over: 2 cat
8. Back: nobody
9. Over: 2 chick

### 60. dog-three-cats

- **Items:** dog, 3 cat, cheese, chick
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Very hard (9.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, chick
2. Back: nobody
3. Over: cat, cheese
4. Back: dog, chick
5. Over: 2 cat
6. Back: nobody
7. Over: dog, chick

### 61. farm

- **Items:** wolf, sheep, corn, fox, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Very hard (9.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: fox
4. Back: hen
5. Over: wolf, corn
6. Back: sheep
7. Over: sheep, hen

### 62. two-chains

- **Items:** wolf, sheep, corn, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (9.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, mouse
2. Back: nobody
3. Over: cat, cheese
4. Back: mouse
5. Over: wolf, corn
6. Back: sheep
7. Over: sheep, mouse

### 63. dogs-and-cats

- **Items:** wolf, sheep, 2 dog, 2 cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat
- **Difficulty:** Very hard (9.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat
2. Back: nobody
3. Over: sheep, dog
4. Back: 2 cat
5. Over: wolf, dog
6. Back: nobody
7. Over: 2 cat

### 64. dog-two-mice

- **Items:** hen, dog, cat, 2 mouse, cheese
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (9.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: 2 mouse
4. Back: cat, cheese
5. Over: hen, dog
6. Back: nobody
7. Over: cat, cheese

### 65. finale

- **Items:** 2 wolf, 2 sheep, corn, 2 cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 15 (first-skunk), 24 (classic-cow), 29 (skunk-cheese-cow)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: wolf
8. Back: 2 sheep
9. Over: wolf, corn
10. Back: nobody
11. Over: 2 sheep

### 66. three-cats-chick

- **Items:** 3 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 12 (two-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat
4. Back: cat, chick
5. Over: 2 cat
6. Back: cat
7. Over: cat, chick

### 67. skunk-farm

- **Items:** wolf, 2 sheep, corn, hen, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Always the only passenger:** skunk
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 37 (chain-cow), 72 (two-dogs-cow), 74 (skunk-farm-cow)

A best solution:

1. Over: wolf, corn
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: hen
6. Back: corn
7. Over: 2 sheep
8. Back: wolf
9. Over: wolf, corn

### 68. chick-mouse-cow

- **Items:** 2 wolf, sheep, corn, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, mouse eats cheese
- **Never the only passenger:** chick
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, chick
6. Back: sheep
7. Over: wolf, corn
8. Back: nobody
9. Over: sheep, mouse

### 69. mice-chicks-cow

- **Items:** cat, 2 mouse, cheese, cow, 2 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never the only passenger:** 2 chick
- **Difficulty:** Very hard (10.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: 2 mouse
6. Back: cheese
7. Over: cow
8. Back: nobody
9. Over: cat, cheese

### 70. farm-cheese

- **Items:** wolf, sheep, corn, fox, hen, cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep, fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Very hard (10.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: fox, cheese
4. Back: hen
5. Over: wolf, corn
6. Back: sheep
7. Over: sheep, hen

### 71. farm-dog

- **Items:** wolf, sheep, corn, hen, dog, cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog eats cat
- **Difficulty:** Very hard (10.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat
2. Back: nobody
3. Over: sheep, dog
4. Back: corn, cat
5. Over: wolf, hen
6. Back: nobody
7. Over: corn, cat

### 72. two-dogs-cow

- **Items:** 2 dog, cat, mouse, 2 cheese, cow
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.9)
- **Same puzzle as:** none
- **Same shape as:** 37 (chain-cow), 67 (skunk-farm), 74 (skunk-farm-cow)

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: 2 dog
8. Back: cat
9. Over: cat, mouse

### 73. chick-and-mice

- **Items:** 2 wolf, sheep, corn, 2 mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, mouse eats cheese
- **Never the only passenger:** chick
- **Difficulty:** Very hard (11.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: mouse, chick
4. Back: cheese
5. Over: wolf, mouse
6. Back: sheep
7. Over: wolf, corn
8. Back: nobody
9. Over: sheep, cheese

### 74. skunk-farm-cow

- **Items:** wolf, 2 sheep, corn, hen, cow, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Always the only passenger:** skunk
- **Difficulty:** Very hard (10.9)
- **Same puzzle as:** none
- **Same shape as:** 37 (chain-cow), 67 (skunk-farm), 72 (two-dogs-cow)

A best solution:

1. Over: wolf, corn
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: nobody
7. Over: hen
8. Back: corn
9. Over: 2 sheep
10. Back: wolf
11. Over: wolf, corn

### 75. chicks-and-cheese

- **Items:** cat, mouse, 2 cheese, 3 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never the only passenger:** 3 chick
- **Difficulty:** Very hard (11.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: 2 chick
6. Back: cat
7. Over: mouse, chick
8. Back: mouse
9. Over: cat, mouse

### 76. two-cats-cow

- **Items:** hen, 2 cat, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never the only passenger:** chick
- **Difficulty:** Very hard (11.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cat, cheese
6. Back: mouse, chick
7. Over: hen, cat
8. Back: nobody
9. Over: mouse, chick

### 77. farm-chicks-cheese

- **Items:** sheep, corn, hen, cat, 2 cheese, 2 chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn, cat eats chick
- **Never the only passenger:** 2 chick
- **Difficulty:** Very hard (11.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: 2 cheese
6. Back: nobody
7. Over: sheep, hen
8. Back: corn
9. Over: corn, cat

### 78. farm-dog-cow

- **Items:** wolf, sheep, corn, hen, dog, cat, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog eats cat
- **Difficulty:** Very hard (11.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: sheep, dog
6. Back: corn, cat
7. Over: wolf, hen
8. Back: nobody
9. Over: corn, cat

### 79. farm-cats-cow

- **Items:** wolf, sheep, dog, 2 cat, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog eats cat, cat eats chick
- **Never the only passenger:** chick
- **Difficulty:** Very hard (12.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cheese
6. Back: nobody
7. Over: sheep, chick
8. Back: 2 cat
9. Over: wolf, dog
10. Back: nobody
11. Over: 2 cat

### 80. farm-chick-cow

- **Items:** 2 wolf, sheep, 2 corn, hen, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never the only passenger:** chick
- **Difficulty:** Very hard (12.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: corn, chick
6. Back: corn
7. Over: 2 corn
8. Back: sheep, hen
9. Over: 2 wolf
10. Back: nobody
11. Over: sheep, hen
