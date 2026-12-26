<!-- Generated from LEVELS in src/features/river-crossing/logic.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

| #   | Level             | Items | Seats | Smallest boat | Fewest trips | Best solutions | Brought back | Positions | Losing trips | Random trips | Score | Difficulty |
| --- | ----------------- | ----- | ----- | ------------- | ------------ | -------------- | ------------ | --------- | ------------ | ------------ | ----- | ---------- |
| 1   | first-trip        | 1     | 1     | 1             | 1            | 1              | 0            | 3         | 0%           | 3            | 1.6   | Easy       |
| 2   | two-trips         | 2     | 1     | 1             | 3            | 2              | 0            | 6         | 9%           | 9            | 3.2   | Easy       |
| 3   | first-cow         | 2     | 2     | 2             | 3            | 2              | 0            | 7         | 0%           | 12           | 3.6   | Easy       |
| 4   | first-chick       | 3     | 2     | 2             | 3            | 8              | 0            | 12        | 9%           | 10           | 3.3   | Easy       |
| 5   | chain-three-seats | 4     | 3     | 2             | 3            | 26             | 0            | 16        | 29%          | 13           | 3.7   | Easy       |
| 6   | chick-in-a-crowd  | 5     | 3     | 2             | 3            | 8              | 0            | 20        | 28%          | 21           | 4.4   | Easy       |
| 7   | fox-and-hen       | 4     | 2     | 2             | 3            | 2              | 0            | 16        | 33%          | 30           | 4.9   | Easy       |
| 8   | bystander         | 3     | 1     | 1             | 5            | 2              | 0            | 12        | 13%          | 35           | 5.1   | Medium     |
| 9   | dog-and-cow       | 4     | 2     | 2             | 5            | 32             | 0            | 27        | 9%           | 36           | 5.2   | Medium     |
| 10  | guard-dog         | 3     | 1     | 1             | 5            | 2              | 0            | 13        | 10%          | 40           | 5.3   | Medium     |
| 11  | chick-and-dog     | 5     | 3     | 2             | 3            | 24             | 0            | 44        | 17%          | 26           | 4.7   | Easy       |
| 12  | wolves-sheep-cow  | 5     | 3     | 2             | 5            | 32             | 0            | 20        | 33%          | 38           | 5.2   | Medium     |
| 13  | classic-cow       | 4     | 2     | 2             | 5            | 4              | 0            | 16        | 22%          | 43           | 5.4   | Medium     |
| 14  | second-seat       | 4     | 2     | 2             | 5            | 5              | 1            | 10        | 27%          | 31           | 5.9   | Medium     |
| 15  | chicks-and-cows   | 6     | 3     | 2             | 5            | 38             | 0            | 54        | 12%          | 63           | 6.0   | Medium     |
| 16  | classic           | 3     | 1     | 1             | 7            | 1              | 1            | 8         | 24%          | 49           | 6.6   | Medium     |
| 17  | third-seat        | 6     | 3     | 2             | 5            | 92             | 0            | 52        | 45%          | 85           | 6.4   | Medium     |
| 18  | classic-dog       | 4     | 1     | 1             | 7            | 2              | 0            | 22        | 28%          | 89           | 6.5   | Medium     |
| 19  | chain-cow         | 5     | 2     | 2             | 5            | 2              | 0            | 32        | 38%          | 111          | 6.8   | Medium     |
| 20  | two-wolves-dog    | 5     | 1     | 1             | 9            | 2              | 0            | 25        | 22%          | 126          | 7.0   | Medium     |
| 21  | farm-dog-chick    | 6     | 2     | 2             | 5            | 4              | 0            | 72        | 36%          | 128          | 7.0   | Hard       |
| 22  | two-chains-cow    | 7     | 3     | 2             | 5            | 14             | 0            | 64        | 44%          | 141          | 7.1   | Hard       |
| 23  | wolves-and-hen    | 5     | 2     | 2             | 5            | 2              | 1            | 22        | 45%          | 74           | 7.2   | Hard       |
| 24  | dog-and-mouse     | 5     | 1     | 1             | 9            | 4              | 0            | 40        | 26%          | 182          | 7.5   | Hard       |
| 25  | classic-cat       | 4     | 1     | 1             | 9            | 2              | 1            | 16        | 30%          | 104          | 7.7   | Hard       |
| 26  | dog-and-cat       | 4     | 1     | 1             | 9            | 4              | 1            | 20        | 28%          | 138          | 8.1   | Hard       |
| 27  | two-chicks-farm   | 8     | 3     | 3             | 5            | 10             | 0            | 72        | 62%          | 320          | 8.3   | Hard       |
| 28  | double-classic    | 6     | 2     | 2             | 7            | 1              | 2            | 14        | 53%          | 97           | 8.6   | Hard       |
| 29  | dog-chain         | 6     | 2     | 2             | 7            | 44             | 1            | 54        | 50%          | 236          | 8.9   | Hard       |
| 30  | double-chick      | 6     | 2     | 2             | 7            | 2              | 2            | 24        | 49%          | 126          | 9.0   | Hard       |
| 31  | farm              | 5     | 2     | 2             | 7            | 40             | 2            | 26        | 49%          | 164          | 9.4   | Very hard  |
| 32  | two-chains        | 6     | 2     | 2             | 7            | 9              | 2            | 32        | 49%          | 200          | 9.6   | Very hard  |
| 33  | dogs-and-cats     | 6     | 2     | 2             | 7            | 2              | 2            | 34        | 47%          | 230          | 9.8   | Very hard  |
| 34  | finale            | 7     | 2     | 2             | 11           | 12             | 2            | 36        | 51%          | 251          | 10.0  | Very hard  |
| 35  | chick-mouse-cow   | 8     | 2     | 2             | 9            | 8              | 1            | 120       | 49%          | 515          | 10.0  | Very hard  |
| 36  | farm-dog          | 6     | 2     | 2             | 7            | 12             | 2            | 52        | 50%          | 406          | 10.7  | Very hard  |
| 37  | two-dogs-cow      | 7     | 2     | 2             | 9            | 2              | 2            | 60        | 59%          | 483          | 10.9  | Very hard  |
| 38  | chick-and-mice    | 8     | 2     | 2             | 9            | 10             | 2            | 80        | 58%          | 545          | 11.1  | Very hard  |
| 39  | farm-dog-cow      | 7     | 2     | 2             | 9            | 32             | 2            | 104       | 52%          | 885          | 11.8  | Very hard  |
| 40  | farm-chick-cow    | 8     | 2     | 2             | 11           | 144            | 3            | 112       | 64%          | 720          | 12.5  | Very hard  |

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
  x-axis "Level" 1 --> 40
  y-axis "Score" 0 --> 13
  line [1.6, 3.2, 3.6, 3.3, 3.7, 4.4, 4.9, 5.1, 5.2, 5.3, 4.7, 5.2, 5.4, 5.9, 6.0, 6.6, 6.4, 6.5, 6.8, 7.0, 7.0, 7.1, 7.2, 7.5, 7.7, 8.1, 8.3, 8.6, 8.9, 9.0, 9.4, 9.6, 9.8, 10.0, 10.0, 10.7, 10.9, 11.1, 11.8, 12.5]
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
- **Same shape as:** 16 (classic)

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
- **Same shape as:** 30 (double-chick)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, chick

### 5. chain-three-seats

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

### 6. chick-in-a-crowd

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

### 7. fox-and-hen

- **Items:** fox, hen, corn, sheep
- **Seats:** 2
- **Pairs:** fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 23 (wolves-and-hen)

A best solution:

1. Over: hen, sheep
2. Back: nobody
3. Over: fox, corn

### 8. bystander

- **Items:** wolf, sheep, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** 25 (classic-cat)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf

### 9. dog-and-cow

- **Items:** wolf, sheep, dog, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: wolf, dog

### 10. guard-dog

- **Items:** wolf, sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (5.3)
- **Same puzzle as:** none
- **Same shape as:** 20 (two-wolves-dog)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: dog
4. Back: nobody
5. Over: wolf

### 11. chick-and-dog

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

### 12. wolves-sheep-cow

- **Items:** 2 wolf, 2 sheep, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: 2 wolf

### 13. classic-cow

- **Items:** wolf, sheep, corn, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** 34 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, corn

### 14. second-seat

- **Items:** wolf, sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 28 (double-classic)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, corn
4. Back: sheep
5. Over: corn, sheep

### 15. chicks-and-cows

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

### 16. classic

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

### 17. third-seat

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

### 18. classic-dog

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

### 19. chain-cow

- **Items:** dog, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** 37 (two-dogs-cow)

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 20. two-wolves-dog

- **Items:** 2 wolf, 2 sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (7.0)
- **Same puzzle as:** none
- **Same shape as:** 10 (guard-dog)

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

### 21. farm-dog-chick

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

### 22. two-chains-cow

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

### 23. wolves-and-hen

- **Items:** 2 wolf, sheep, corn, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** 7 (fox-and-hen)

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: 2 wolf
4. Back: sheep
5. Over: sheep, corn

### 24. dog-and-mouse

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

### 25. classic-cat

- **Items:** wolf, sheep, corn, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** 8 (bystander)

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

### 26. dog-and-cat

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

### 27. two-chicks-farm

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

### 28. double-classic

- **Items:** 2 wolf, 2 sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** 14 (second-seat)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf
4. Back: 2 sheep
5. Over: 2 corn
6. Back: nobody
7. Over: 2 sheep

### 29. dog-chain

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

### 30. double-chick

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

### 31. farm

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

### 32. two-chains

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

### 33. dogs-and-cats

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

### 34. finale

- **Items:** 2 wolf, 2 sheep, corn, 2 cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 13 (classic-cow)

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

### 35. chick-mouse-cow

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

### 36. farm-dog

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

### 37. two-dogs-cow

- **Items:** 2 dog, cat, mouse, 2 cheese, cow
- **Seats:** 2
- **Pairs:** dog eats cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.9)
- **Same puzzle as:** none
- **Same shape as:** 19 (chain-cow)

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

### 38. chick-and-mice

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

### 39. farm-dog-cow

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

### 40. farm-chick-cow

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
