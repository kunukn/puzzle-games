<!-- Generated from LEVELS in src/features/river-crossing/engine/logic.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

| #   | Level                      | Items | Seats | Smallest boat | Fewest trips | Best solutions | Brought back | Empty trips | Positions | Losing trips | Random trips | Score | Difficulty |
| --- | -------------------------- | ----- | ----- | ------------- | ------------ | -------------- | ------------ | ----------- | --------- | ------------ | ------------ | ----- | ---------- |
| 1   | first-trip                 | 1     | 1     | 1             | 1            | 1              | 0            | 0           | 3         | 0%           | 3            | 1.6   | Easy       |
| 2   | two-trips                  | 2     | 1     | 1             | 3            | 2              | 0            | 0           | 6         | 9%           | 9            | 3.2   | Easy       |
| 3   | first-cow                  | 2     | 2     | 2             | 3            | 2              | 0            | 0           | 7         | 0%           | 12           | 3.6   | Easy       |
| 4   | first-chick                | 3     | 2     | 2             | 3            | 8              | 0            | 0           | 12        | 9%           | 10           | 3.3   | Easy       |
| 5   | mouse-cheese-cow           | 3     | 3     | 2             | 3            | 10             | 0            | 0           | 12        | 10%          | 11           | 3.5   | Easy       |
| 6   | cat-mouse-cheese           | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 8         | 17%          | 10           | 3.3   | Easy       |
| 7   | dog-and-sheep              | 3     | 2     | 1             | 3            | 10             | 0            | 0           | 13        | 8%           | 12           | 3.6   | Easy       |
| 8   | cat-mouse-chick            | 3     | 2     | 2             | 3            | 6              | 0            | 0           | 10        | 20%          | 10           | 3.3   | Easy       |
| 9   | chain-three-seats          | 4     | 3     | 2             | 3            | 26             | 0            | 0           | 16        | 29%          | 13           | 3.7   | Easy       |
| 10  | two-geese                  | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 9         | 13%          | 12           | 3.5   | Easy       |
| 11  | hen-and-geese              | 4     | 3     | 2             | 3            | 19             | 0            | 0           | 16        | 21%          | 13           | 3.7   | Easy       |
| 12  | two-mice-elephant          | 3     | 2     | 2             | 3            | 2              | 0            | 0           | 8         | 20%          | 13           | 3.7   | Easy       |
| 13  | two-roosters               | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 8         | 17%          | 11           | 3.5   | Easy       |
| 14  | fox-and-mouse              | 4     | 3     | 2             | 3            | 32             | 0            | 0           | 18        | 21%          | 14           | 3.8   | Easy       |
| 15  | elephant-two-mice-cheese   | 4     | 3     | 2             | 3            | 4              | 0            | 0           | 12        | 34%          | 18           | 4.2   | Easy       |
| 16  | two-cats-owl               | 3     | 2     | 1             | 3            | 7              | 0            | 0           | 10        | 4%           | 10           | 3.4   | Easy       |
| 17  | roosters-and-corn          | 3     | 2     | 2             | 3            | 3              | 1            | 0           | 6         | 37%          | 10           | 4.3   | Easy       |
| 18  | corn-hens-owl              | 4     | 3     | 2             | 3            | 19             | 0            | 0           | 14        | 23%          | 12           | 3.6   | Easy       |
| 19  | sparrow-cat-cow            | 3     | 2     | 2             | 3            | 4              | 0            | 0           | 12        | 11%          | 16           | 4.0   | Easy       |
| 20  | lion-and-wolves            | 4     | 3     | 2             | 3            | 11             | 1            | 0           | 10        | 42%          | 11           | 4.5   | Easy       |
| 21  | chick-in-a-crowd           | 5     | 3     | 2             | 3            | 8              | 0            | 0           | 20        | 28%          | 21           | 4.4   | Easy       |
| 22  | trade-classic              | 3     | 1     | 1             | 3            | 1              | 0            | 0           | 6         | 31%          | 21           | 4.4   | Easy       |
| 23  | two-cats-chick             | 3     | 2     | 2             | 3            | 2              | 1            | 0           | 8         | 22%          | 12           | 4.6   | Easy       |
| 24  | lion-classic               | 4     | 3     | 2             | 3            | 20             | 1            | 0           | 14        | 39%          | 13           | 4.7   | Easy       |
| 25  | corn-hen-cat-chick         | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 18        | 25%          | 30           | 4.9   | Easy       |
| 26  | chick-and-dog              | 5     | 3     | 2             | 3            | 22             | 0            | 0           | 44        | 17%          | 26           | 4.7   | Easy       |
| 27  | lion-cat-chick             | 3     | 2     | 2             | 3            | 4              | 1            | 0           | 8         | 35%          | 10           | 4.3   | Easy       |
| 28  | first-skunk                | 3     | 2     | 1             | 5            | 8              | 0            | 0           | 12        | 12%          | 27           | 4.8   | Easy       |
| 29  | dog-cat-chick              | 5     | 3     | 2             | 3            | 16             | 0            | 0           | 34        | 28%          | 27           | 4.8   | Easy       |
| 30  | fox-and-hen                | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 16        | 33%          | 30           | 4.9   | Easy       |
| 31  | lion-and-elephant          | 3     | 2     | 2             | 5            | 8              | 0            | 0           | 13        | 9%           | 31           | 4.9   | Easy       |
| 32  | dog-cow-chick              | 5     | 3     | 2             | 3            | 6              | 0            | 0           | 55        | 8%           | 34           | 5.1   | Medium     |
| 33  | bystander                  | 3     | 1     | 1             | 5            | 2              | 0            | 0           | 12        | 13%          | 35           | 5.1   | Medium     |
| 34  | skunk-and-dog              | 4     | 2     | 1             | 5            | 32             | 0            | 0           | 27        | 9%           | 36           | 5.2   | Medium     |
| 35  | lion-wolves-owl            | 4     | 3     | 2             | 3            | 15             | 1            | 0           | 12        | 33%          | 12           | 4.6   | Easy       |
| 36  | sparrow-cow-lion           | 4     | 3     | 2             | 3            | 12             | 1            | 0           | 14        | 40%          | 15           | 4.9   | Easy       |
| 37  | wolves-sheep-cow           | 5     | 3     | 2             | 5            | 32             | 0            | 0           | 20        | 33%          | 38           | 5.2   | Medium     |
| 38  | trade-chain                | 4     | 1     | 1             | 5            | 2              | 0            | 1           | 14        | 45%          | 35           | 5.6   | Medium     |
| 39  | mouse-cheese-elephant      | 3     | 2     | 2             | 5            | 4              | 1            | 0           | 10        | 24%          | 28           | 5.8   | Medium     |
| 40  | chain-cow-chick            | 5     | 3     | 2             | 5            | 116            | 0            | 0           | 32        | 33%          | 41           | 5.4   | Medium     |
| 41  | lion-cat-chicks            | 5     | 3     | 3             | 5            | 42             | 0            | 0           | 26        | 36%          | 42           | 5.4   | Medium     |
| 42  | classic-cow                | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 16        | 22%          | 43           | 5.4   | Medium     |
| 43  | sparrow-skunk-corn         | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 24        | 14%          | 33           | 5.1   | Medium     |
| 44  | wolves-and-owl             | 5     | 3     | 3             | 3            | 6              | 1            | 0           | 16        | 41%          | 24           | 5.6   | Medium     |
| 45  | lion-two-cows              | 3     | 3     | 2             | 3            | 1              | 1            | 0           | 8         | 20%          | 22           | 5.5   | Medium     |
| 46  | sparrow-elephant-corn      | 5     | 2     | 2             | 5            | 12             | 0            | 0           | 30        | 29%          | 51           | 5.7   | Medium     |
| 47  | trade-skunk-and-chick      | 3     | 2     | 2             | 5            | 2              | 1            | 0           | 11        | 23%          | 30           | 5.9   | Medium     |
| 48  | skunk-and-chick            | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 20        | 25%          | 49           | 5.6   | Medium     |
| 49  | sheep-and-hens             | 5     | 3     | 2             | 3            | 1              | 1            | 0           | 12        | 30%          | 25           | 5.7   | Medium     |
| 50  | lion-mouse-cheese-elephant | 4     | 3     | 2             | 3            | 2              | 1            | 0           | 18        | 32%          | 25           | 5.6   | Medium     |
| 51  | trade-dog-and-cat          | 4     | 1     | 1             | 6            | 4              | 0            | 1           | 18        | 29%          | 45           | 6.0   | Medium     |
| 52  | second-seat                | 4     | 2     | 2             | 5            | 5              | 1            | 0           | 10        | 27%          | 31           | 5.9   | Medium     |
| 53  | cat-cow-chick              | 3     | 2     | 2             | 5            | 2              | 1            | 0           | 12        | 15%          | 30           | 5.9   | Medium     |
| 54  | lion-loop                  | 4     | 3     | 3             | 5            | 40             | 1            | 0           | 16        | 38%          | 29           | 5.9   | Medium     |
| 55  | chicks-and-cows            | 6     | 3     | 2             | 5            | 38             | 0            | 0           | 54        | 12%          | 63           | 6.0   | Medium     |
| 56  | skunk-cheese-cow           | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 24        | 15%          | 50           | 5.6   | Medium     |
| 57  | dog-and-cheese             | 4     | 1     | 1             | 7            | 8              | 0            | 0           | 27        | 11%          | 75           | 6.2   | Medium     |
| 58  | lion-chick-skunk           | 3     | 3     | 2             | 5            | 2              | 1            | 0           | 10        | 25%          | 25           | 5.6   | Medium     |
| 59  | cat-in-the-middle          | 5     | 2     | 2             | 5            | 12             | 0            | 0           | 32        | 37%          | 75           | 6.2   | Medium     |
| 60  | skunk-fox-dog-cats         | 5     | 2     | 1             | 5            | 2              | 0            | 0           | 32        | 25%          | 75           | 6.2   | Medium     |
| 61  | hens-corn-chick            | 4     | 2     | 2             | 5            | 8              | 1            | 0           | 16        | 20%          | 39           | 6.3   | Medium     |
| 62  | lion-guard-dog             | 4     | 2     | 2             | 5            | 14             | 1            | 0           | 16        | 39%          | 37           | 6.2   | Medium     |
| 63  | third-seat                 | 6     | 3     | 2             | 5            | 92             | 0            | 0           | 52        | 45%          | 85           | 6.4   | Medium     |
| 64  | geese-and-skunk            | 6     | 3     | 1             | 5            | 108            | 0            | 0           | 60        | 25%          | 66           | 6.1   | Medium     |
| 65  | classic-dog                | 4     | 1     | 1             | 7            | 2              | 0            | 0           | 22        | 28%          | 89           | 6.5   | Medium     |
| 66  | sparrow-two-cats           | 5     | 3     | 2             | 3            | 1              | 1            | 0           | 24        | 20%          | 37           | 6.2   | Medium     |
| 67  | hens-cats-owl              | 5     | 2     | 1             | 5            | 2              | 1            | 0           | 14        | 18%          | 49           | 6.6   | Medium     |
| 68  | dog-cat-elephant           | 4     | 2     | 2             | 5            | 2              | 1            | 0           | 16        | 38%          | 54           | 6.7   | Medium     |
| 69  | sparrow-elephant-lion      | 4     | 2     | 2             | 5            | 12             | 1            | 0           | 20        | 29%          | 45           | 6.5   | Medium     |
| 70  | lion-and-geese             | 5     | 2     | 2             | 7            | 28             | 0            | 0           | 31        | 31%          | 90           | 6.5   | Medium     |
| 71  | classic                    | 3     | 1     | 1             | 7            | 1              | 1            | 0           | 8         | 24%          | 49           | 6.6   | Medium     |
| 72  | hen-and-cheeses            | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 20        | 31%          | 52           | 6.7   | Medium     |
| 73  | trade-guard-dog            | 5     | 1     | 1             | 6            | 1              | 0            | 1           | 29        | 44%          | 91           | 7.0   | Hard       |
| 74  | lion-wolf-elephant-owl     | 4     | 2     | 2             | 5            | 4              | 1            | 0           | 20        | 26%          | 55           | 6.8   | Medium     |
| 75  | sparrow-and-chicks         | 6     | 2     | 2             | 7            | 22             | 0            | 0           | 54        | 14%          | 110          | 6.8   | Medium     |
| 76  | skunk-wolves-fox           | 6     | 3     | 2             | 5            | 12             | 0            | 0           | 48        | 33%          | 108          | 6.8   | Medium     |
| 77  | chain-cow                  | 5     | 2     | 2             | 5            | 2              | 0            | 0           | 32        | 38%          | 111          | 6.8   | Medium     |
| 78  | geese-one-seat             | 3     | 1     | 1             | 7            | 1              | 1            | 0           | 9         | 17%          | 63           | 7.0   | Hard       |
| 79  | lion-dog-elephant          | 5     | 2     | 2             | 7            | 84             | 0            | 0           | 43        | 27%          | 118          | 6.9   | Medium     |
| 80  | two-wolves-dog             | 5     | 1     | 1             | 9            | 2              | 0            | 0           | 25        | 22%          | 126          | 7.0   | Hard       |
| 81  | wolf-mouse-chick           | 5     | 2     | 2             | 5            | 24             | 1            | 0           | 36        | 26%          | 70           | 7.1   | Hard       |
| 82  | lion-and-roosters          | 5     | 3     | 3             | 5            | 24             | 2            | 0           | 14        | 57%          | 30           | 6.9   | Medium     |
| 83  | farm-dog-chick             | 6     | 2     | 2             | 5            | 2              | 0            | 0           | 72        | 37%          | 147          | 7.2   | Hard       |
| 84  | two-chains-cow             | 7     | 3     | 2             | 5            | 14             | 0            | 0           | 64        | 44%          | 141          | 7.1   | Hard       |
| 85  | lion-cat-cow-chick         | 4     | 3     | 3             | 5            | 24             | 2            | 0           | 14        | 42%          | 29           | 6.9   | Medium     |
| 86  | wolves-and-hen             | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 22        | 45%          | 74           | 7.2   | Hard       |
| 87  | skunk-cat-cow              | 4     | 2     | 2             | 7            | 2              | 1            | 0           | 18        | 18%          | 66           | 7.0   | Hard       |
| 88  | hen-and-chicks             | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 24        | 35%          | 69           | 7.1   | Hard       |
| 89  | sparrow-elephant-chick     | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 36        | 27%          | 84           | 7.4   | Hard       |
| 90  | lion-skunk-elephant        | 5     | 3     | 3             | 7            | 32             | 1            | 0           | 30        | 46%          | 94           | 7.6   | Hard       |
| 91  | trade-owl-and-geese        | 4     | 1     | 1             | 8            | 2              | 1            | 1           | 14        | 31%          | 75           | 7.7   | Hard       |
| 92  | skunk-wolves-corn          | 6     | 3     | 2             | 5            | 12             | 1            | 0           | 40        | 40%          | 75           | 7.2   | Hard       |
| 93  | sparrow-lion-two-seats     | 4     | 2     | 2             | 5            | 4              | 2            | 0           | 14        | 48%          | 43           | 7.4   | Hard       |
| 94  | dog-and-mouse              | 5     | 1     | 1             | 9            | 4              | 0            | 0           | 40        | 26%          | 182          | 7.5   | Hard       |
| 95  | hen-and-roosters           | 4     | 2     | 2             | 5            | 3              | 2            | 0           | 10        | 50%          | 44           | 7.5   | Hard       |
| 96  | hen-dog-three-chicks       | 6     | 2     | 2             | 7            | 20             | 1            | 0           | 36        | 39%          | 93           | 7.5   | Hard       |
| 97  | hen-cat-mouse-chick        | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 30        | 39%          | 98           | 7.6   | Hard       |
| 98  | fox-cats-geese             | 8     | 3     | 2             | 5            | 4              | 1            | 0           | 60        | 46%          | 102          | 7.7   | Hard       |
| 99  | skunk-farm-geese           | 6     | 2     | 2             | 7            | 48             | 1            | 0           | 48        | 45%          | 109          | 7.8   | Hard       |
| 100 | two-hens-chick-cow         | 6     | 2     | 2             | 9            | 28             | 1            | 0           | 40        | 35%          | 163          | 8.3   | Hard       |
| 101 | classic-cat-owl            | 5     | 2     | 2             | 5            | 8              | 1            | 0           | 34        | 34%          | 91           | 7.5   | Hard       |
| 102 | lion-and-owl               | 5     | 2     | 2             | 7            | 22             | 1            | 0           | 32        | 38%          | 119          | 7.9   | Hard       |
| 103 | skunk-two-dogs             | 6     | 3     | 2             | 7            | 120            | 1            | 0           | 40        | 35%          | 123          | 7.9   | Hard       |
| 104 | dog-and-cat                | 4     | 1     | 1             | 9            | 4              | 1            | 0           | 20        | 28%          | 138          | 8.1   | Hard       |
| 105 | two-chicks-farm            | 8     | 3     | 3             | 5            | 10             | 0            | 0           | 72        | 62%          | 307          | 8.3   | Hard       |
| 106 | lion-sheep-hens            | 6     | 3     | 2             | 5            | 4              | 2            | 0           | 16        | 53%          | 53           | 7.7   | Hard       |
| 107 | trade-roosters-and-corn    | 5     | 2     | 2             | 5            | 4              | 2            | 0           | 22        | 57%          | 65           | 8.0   | Hard       |
| 108 | roosters-dog-cow           | 6     | 3     | 3             | 5            | 16             | 2            | 0           | 36        | 54%          | 88           | 8.5   | Hard       |
| 109 | elephant-two-cheeses       | 5     | 2     | 2             | 7            | 2              | 2            | 0           | 16        | 53%          | 90           | 8.5   | Hard       |
| 110 | lion-two-mice-elephant     | 4     | 2     | 2             | 7            | 4              | 2            | 0           | 12        | 41%          | 61           | 7.9   | Hard       |
| 111 | dog-cat-chick-cow          | 6     | 2     | 2             | 7            | 12             | 1            | 0           | 68        | 38%          | 187          | 8.5   | Hard       |
| 112 | lion-cats-cheese-elephant  | 6     | 3     | 3             | 5            | 2              | 2            | 0           | 42        | 54%          | 78           | 8.3   | Hard       |
| 113 | fox-cat-geese              | 5     | 1     | 1             | 11           | 2              | 1            | 0           | 28        | 27%          | 187          | 8.5   | Hard       |
| 114 | corn-hens-owl-two-seats    | 5     | 2     | 2             | 7            | 14             | 2            | 0           | 18        | 44%          | 97           | 8.6   | Hard       |
| 115 | lion-dog-chain             | 6     | 3     | 2             | 5            | 24             | 2            | 0           | 36        | 66%          | 82           | 8.4   | Hard       |
| 116 | double-classic             | 6     | 2     | 2             | 7            | 1              | 2            | 0           | 14        | 53%          | 97           | 8.6   | Hard       |
| 117 | fox-cat-cow                | 6     | 2     | 2             | 7            | 8              | 1            | 0           | 48        | 40%          | 199          | 8.6   | Hard       |
| 118 | lion-geese-corn            | 5     | 2     | 2             | 7            | 14             | 2            | 0           | 18        | 59%          | 85           | 8.4   | Hard       |
| 119 | trade-cat-and-mouse        | 5     | 2     | 2             | 7            | 4              | 2            | 0           | 26        | 46%          | 110          | 8.8   | Hard       |
| 120 | dog-chain                  | 6     | 2     | 2             | 7            | 44             | 1            | 0           | 54        | 50%          | 236          | 8.9   | Hard       |
| 121 | dog-cat-mouse              | 5     | 1     | 1             | 11           | 4              | 1            | 0           | 32        | 43%          | 243          | 8.9   | Hard       |
| 122 | sparrow-wolf-skunk         | 7     | 2     | 2             | 7            | 2              | 1            | 0           | 120       | 29%          | 238          | 8.9   | Hard       |
| 123 | lion-corn-mice             | 6     | 3     | 3             | 5            | 6              | 2            | 0           | 34        | 54%          | 125          | 9.0   | Very hard  |
| 124 | hens-and-elephant          | 5     | 2     | 2             | 7            | 8              | 2            | 0           | 24        | 40%          | 130          | 9.0   | Very hard  |
| 125 | geese-and-owl              | 4     | 1     | 1             | 11           | 2              | 2            | 0           | 16        | 30%          | 136          | 9.1   | Very hard  |
| 126 | sparrow-elephant-mice      | 5     | 2     | 2             | 7            | 24             | 2            | 0           | 24        | 40%          | 127          | 9.0   | Very hard  |
| 127 | double-chick               | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 32        | 55%          | 176          | 9.5   | Very hard  |
| 128 | lion-skunk-corn            | 5     | 2     | 2             | 7            | 8              | 2            | 0           | 22        | 49%          | 124          | 9.0   | Very hard  |
| 129 | cats-and-hen               | 7     | 3     | 3             | 5            | 4              | 2            | 0           | 36        | 52%          | 139          | 9.1   | Very hard  |
| 130 | skunk-three-cats           | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 24        | 48%          | 149          | 9.2   | Very hard  |
| 131 | dog-three-cats             | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 28        | 55%          | 149          | 9.2   | Very hard  |
| 132 | lion-sheep-owl             | 6     | 3     | 3             | 5            | 14             | 3            | 0           | 24        | 59%          | 84           | 9.4   | Very hard  |
| 133 | farm                       | 5     | 2     | 2             | 7            | 40             | 2            | 0           | 26        | 49%          | 164          | 9.4   | Very hard  |
| 134 | geese-corn-cow             | 7     | 2     | 2             | 9            | 172            | 1            | 0           | 84        | 49%          | 351          | 9.5   | Very hard  |
| 135 | two-chains                 | 6     | 2     | 2             | 7            | 9              | 2            | 0           | 32        | 49%          | 200          | 9.6   | Very hard  |
| 136 | dogs-and-cats              | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 34        | 47%          | 230          | 9.8   | Very hard  |
| 137 | sparrow-elephant-skunk     | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 42        | 54%          | 282          | 10.1  | Very hard  |
| 138 | dog-two-mice               | 6     | 2     | 2             | 7            | 6              | 2            | 0           | 40        | 56%          | 244          | 9.9   | Very hard  |
| 139 | lion-dog-cat               | 5     | 2     | 2             | 7            | 8              | 3            | 0           | 22        | 65%          | 125          | 10.0  | Very hard  |
| 140 | trade-wolf                 | 5     | 1     | 1             | 11           | 2              | 2            | 1           | 30        | 42%          | 225          | 10.3  | Very hard  |
| 141 | finale                     | 7     | 2     | 2             | 11           | 12             | 2            | 0           | 36        | 51%          | 251          | 10.0  | Very hard  |
| 142 | three-cats-chick           | 4     | 2     | 2             | 7            | 1              | 4            | 0           | 10        | 35%          | 63           | 10.0  | Very hard  |
| 143 | skunk-farm                 | 6     | 2     | 2             | 9            | 96             | 2            | 0           | 40        | 54%          | 239          | 9.9   | Very hard  |
| 144 | lion-dog-mice-cheese       | 6     | 3     | 3             | 5            | 4              | 3            | 0           | 24        | 71%          | 143          | 10.2  | Very hard  |
| 145 | elephant-cow-skunk         | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 48        | 49%          | 295          | 10.2  | Very hard  |
| 146 | sparrow-corn-lion          | 5     | 2     | 2             | 7            | 2              | 3            | 0           | 24        | 58%          | 148          | 10.2  | Very hard  |
| 147 | cats-skunk-owl             | 6     | 2     | 2             | 9            | 2              | 2            | 0           | 32        | 52%          | 310          | 10.3  | Very hard  |
| 148 | chick-mouse-cow            | 8     | 2     | 2             | 9            | 8              | 1            | 0           | 168       | 53%          | 740          | 10.5  | Very hard  |
| 149 | mice-chicks-cow            | 7     | 2     | 2             | 9            | 10             | 2            | 0           | 56        | 61%          | 334          | 10.4  | Very hard  |
| 150 | lion-cow-skunk-owl         | 4     | 2     | 2             | 9            | 1              | 4            | 0           | 12        | 49%          | 99           | 10.6  | Very hard  |
| 151 | lion-mice-chick            | 5     | 2     | 2             | 9            | 8              | 3            | 0           | 22        | 48%          | 133          | 10.1  | Very hard  |
| 152 | sparrow-two-mice           | 7     | 2     | 2             | 9            | 16             | 2            | 0           | 60        | 56%          | 407          | 10.7  | Very hard  |
| 153 | farm-dog                   | 6     | 2     | 2             | 7            | 12             | 2            | 0           | 52        | 50%          | 406          | 10.7  | Very hard  |
| 154 | two-dogs-cow               | 7     | 2     | 2             | 9            | 2              | 2            | 0           | 60        | 59%          | 483          | 10.9  | Very hard  |
| 155 | chick-and-mice             | 8     | 2     | 2             | 9            | 12             | 2            | 0           | 112       | 62%          | 764          | 11.6  | Very hard  |
| 156 | lion-big-loop              | 7     | 3     | 3             | 7            | 8              | 3            | 0           | 38        | 71%          | 274          | 11.1  | Very hard  |
| 157 | chicks-and-cheese          | 7     | 2     | 2             | 9            | 4              | 3            | 0           | 38        | 58%          | 261          | 11.0  | Very hard  |
| 158 | two-cats-cow               | 7     | 2     | 2             | 9            | 8              | 2            | 0           | 80        | 57%          | 555          | 11.1  | Very hard  |
| 159 | farm-chicks-cheese         | 8     | 2     | 2             | 9            | 30             | 2            | 0           | 96        | 53%          | 640          | 11.3  | Very hard  |
| 160 | roosters-and-elephant      | 6     | 3     | 3             | 7            | 80             | 4            | 0           | 30        | 62%          | 192          | 11.6  | Very hard  |
| 161 | dog-skunk-owl              | 7     | 2     | 2             | 9            | 4              | 2            | 0           | 94        | 64%          | 770          | 11.6  | Very hard  |
| 162 | trade-lion-hen-cat         | 5     | 2     | 2             | 9            | 1              | 4            | 0           | 19        | 46%          | 195          | 11.6  | Very hard  |
| 163 | geese-chain-cow            | 8     | 2     | 2             | 11           | 592            | 2            | 0           | 112       | 58%          | 805          | 11.7  | Very hard  |
| 164 | geese-and-hens             | 8     | 3     | 3             | 7            | 44             | 3            | 0           | 60        | 71%          | 439          | 11.8  | Very hard  |
| 165 | skunk-two-chains           | 8     | 3     | 3             | 7            | 16             | 3            | 0           | 64        | 69%          | 445          | 11.8  | Very hard  |
| 166 | hens-cats-chicks           | 8     | 3     | 3             | 7            | 86             | 3            | 0           | 64        | 66%          | 521          | 12.0  | Very hard  |
| 167 | hens-dog-chick-cow         | 8     | 2     | 2             | 11           | 756            | 2            | 0           | 160       | 57%          | 1178         | 12.2  | Very hard  |
| 168 | farm-wolves-cow            | 8     | 2     | 2             | 11           | 674            | 2            | 0           | 148       | 57%          | 1247         | 12.3  | Very hard  |
| 169 | farm-cats-cow              | 8     | 2     | 2             | 11           | 448            | 2            | 0           | 160       | 57%          | 1273         | 12.3  | Very hard  |
| 170 | elephant-cats-cheeses      | 7     | 2     | 2             | 11           | 8              | 4            | 0           | 52        | 69%          | 349          | 12.4  | Very hard  |
| 171 | trade-lion-and-chick       | 4     | 2     | 2             | 13           | 1              | 5            | 1           | 14        | 36%          | 169          | 12.9  | Very hard  |
| 172 | dog-mouse-cheeses          | 8     | 2     | 2             | 9            | 4              | 2            | 0           | 148       | 61%          | 1410         | 12.5  | Very hard  |
| 173 | farm-chick-cow             | 8     | 2     | 2             | 11           | 110            | 3            | 0           | 112       | 64%          | 709          | 12.5  | Very hard  |
| 174 | dog-two-cats-mice          | 8     | 3     | 3             | 7            | 54             | 3            | 0           | 80        | 68%          | 742          | 12.5  | Very hard  |
| 175 | hens-dog-mice              | 8     | 3     | 3             | 7            | 162            | 3            | 0           | 80        | 67%          | 783          | 12.6  | Very hard  |
| 176 | roosters-and-owl           | 7     | 3     | 3             | 7            | 16             | 4            | 0           | 56        | 69%          | 436          | 12.8  | Very hard  |
| 177 | farm-two-dogs              | 8     | 3     | 3             | 7            | 110            | 3            | 0           | 88        | 63%          | 954          | 12.9  | Very hard  |
| 178 | two-hens-two-wolves        | 8     | 2     | 2             | 11           | 274            | 3            | 0           | 120       | 61%          | 955          | 12.9  | Very hard  |
| 179 | roosters-cats-chick        | 8     | 3     | 3             | 7            | 6              | 4            | 0           | 64        | 71%          | 485          | 12.9  | Very hard  |
| 180 | roosters-three-chicks      | 7     | 2     | 2             | 11           | 4              | 5            | 0           | 32        | 59%          | 278          | 13.1  | Very hard  |
| 181 | roosters-two-sheep         | 7     | 2     | 2             | 11           | 32             | 5            | 0           | 44        | 72%          | 308          | 13.3  | Very hard  |
| 182 | roosters-farm              | 8     | 3     | 3             | 7            | 36             | 4            | 0           | 80        | 71%          | 722          | 13.5  | Very hard  |
| 183 | roosters-wolves-cow        | 8     | 3     | 3             | 9            | 40             | 5            | 0           | 56        | 79%          | 401          | 13.6  | Very hard  |
| 184 | roosters-hens-cow          | 8     | 3     | 3             | 9            | 64             | 5            | 0           | 64        | 75%          | 430          | 13.7  | Very hard  |
| 185 | roosters-guard-dog         | 7     | 2     | 2             | 11           | 192            | 5            | 0           | 68        | 69%          | 473          | 13.9  | Very hard  |
| 186 | lion-guard-dog-skunk       | 7     | 2     | 2             | 13           | 24             | 5            | 0           | 92        | 71%          | 531          | 14.1  | Very hard  |
| 187 | sparrow-cats-cows-lion     | 6     | 2     | 2             | 11           | 1              | 6            | 0           | 26        | 68%          | 304          | 14.2  | Very hard  |
| 188 | lion-cows-chicks           | 7     | 2     | 2             | 13           | 6              | 5            | 0           | 58        | 58%          | 607          | 14.2  | Very hard  |
| 189 | lion-cats-cows-owl         | 7     | 3     | 3             | 9            | 2              | 6            | 0           | 34        | 79%          | 344          | 14.4  | Very hard  |
| 190 | roosters-hens-skunk        | 8     | 3     | 3             | 9            | 12             | 6            | 0           | 64        | 74%          | 418          | 14.7  | Very hard  |
| 191 | lion-cheeses-cows          | 6     | 2     | 2             | 13           | 1              | 6            | 0           | 30        | 57%          | 408          | 14.7  | Very hard  |
| 192 | trade-lion-and-sparrow     | 6     | 2     | 2             | 11           | 4              | 6            | 0           | 38        | 64%          | 347          | 14.4  | Very hard  |
| 193 | farm-skunk-owl             | 8     | 2     | 2             | 13           | 16             | 4            | 0           | 134       | 68%          | 1737         | 14.8  | Very hard  |
| 194 | lion-geese-mice            | 7     | 2     | 2             | 13           | 4              | 7            | 0           | 38        | 76%          | 324          | 15.3  | Very hard  |
| 195 | trade-lion-and-elephant    | 6     | 2     | 2             | 13           | 4              | 6            | 0           | 46        | 53%          | 512          | 15.0  | Very hard  |
| 196 | lion-geese-owl             | 6     | 2     | 2             | 13           | 16             | 8            | 0           | 28        | 75%          | 235          | 15.9  | Very hard  |
| 197 | lion-roosters-mouse        | 7     | 3     | 3             | 9            | 8              | 7            | 0           | 38        | 78%          | 287          | 15.2  | Very hard  |
| 198 | trade-geese-and-skunk      | 6     | 2     | 2             | 13           | 1              | 7            | 0           | 29        | 60%          | 461          | 15.8  | Very hard  |
| 199 | lion-dogs-hen-cat          | 7     | 2     | 2             | 13           | 32             | 7            | 0           | 58        | 79%          | 390          | 15.6  | Very hard  |
| 200 | lion-geese-cows            | 6     | 2     | 2             | 15           | 4              | 6            | 0           | 32        | 60%          | 476          | 14.9  | Very hard  |

- **Smallest boat:** the fewest seats that would still solve it. More seats than that make a level easier.
- **Best solutions:** the different ways to solve it in the fewest trips.
- **Brought back:** the fewest items a best solution takes away from the shore they belong on. That is the far shore, but for those who start there: on levels whose name starts with `trade-` the two sides swap.
- **Empty trips:** how often the boat must leave empty though someone there wants to cross. Only where the two sides swap.
- **Positions:** the different safe positions that can be reached.
- **Losing trips:** the share of all possible trips, from all those positions, that lose the level.
- **Random trips:** the average number of trips for a player who picks any safe trip at random.
- **Score:** log2(random trips) + brought back + half the empty trips. Under 5 is easy, under 7 medium, under 9 hard.

Items that can swap places without changing the puzzle count as the same.

## Score by level

```mermaid
xychart-beta
  x-axis "Level" 1 --> 200
  y-axis "Score" 0 --> 16
  line [1.6, 3.2, 3.6, 3.3, 3.5, 3.3, 3.6, 3.3, 3.7, 3.5, 3.7, 3.7, 3.5, 3.8, 4.2, 3.4, 4.3, 3.6, 4.0, 4.5, 4.4, 4.4, 4.6, 4.7, 4.9, 4.7, 4.3, 4.8, 4.8, 4.9, 4.9, 5.1, 5.1, 5.2, 4.6, 4.9, 5.2, 5.6, 5.8, 5.4, 5.4, 5.4, 5.1, 5.6, 5.5, 5.7, 5.9, 5.6, 5.7, 5.6, 6.0, 5.9, 5.9, 5.9, 6.0, 5.6, 6.2, 5.6, 6.2, 6.2, 6.3, 6.2, 6.4, 6.1, 6.5, 6.2, 6.6, 6.7, 6.5, 6.5, 6.6, 6.7, 7.0, 6.8, 6.8, 6.8, 6.8, 7.0, 6.9, 7.0, 7.1, 6.9, 7.2, 7.1, 6.9, 7.2, 7.0, 7.1, 7.4, 7.6, 7.7, 7.2, 7.4, 7.5, 7.5, 7.5, 7.6, 7.7, 7.8, 8.3, 7.5, 7.9, 7.9, 8.1, 8.3, 7.7, 8.0, 8.5, 8.5, 7.9, 8.5, 8.3, 8.5, 8.6, 8.4, 8.6, 8.6, 8.4, 8.8, 8.9, 8.9, 8.9, 9.0, 9.0, 9.1, 9.0, 9.5, 9.0, 9.1, 9.2, 9.2, 9.4, 9.4, 9.5, 9.6, 9.8, 10.1, 9.9, 10.0, 10.3, 10.0, 10.0, 9.9, 10.2, 10.2, 10.2, 10.3, 10.5, 10.4, 10.6, 10.1, 10.7, 10.7, 10.9, 11.6, 11.1, 11.0, 11.1, 11.3, 11.6, 11.6, 11.6, 11.7, 11.8, 11.8, 12.0, 12.2, 12.3, 12.3, 12.4, 12.9, 12.5, 12.5, 12.5, 12.6, 12.8, 12.9, 12.9, 12.9, 13.1, 13.3, 13.5, 13.6, 13.7, 13.9, 14.1, 14.2, 14.2, 14.4, 14.7, 14.7, 14.4, 14.8, 15.3, 15.0, 15.9, 15.2, 15.8, 15.6, 14.9]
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
- **Same shape as:** 71 (classic)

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
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, chick

### 5. mouse-cheese-cow

- **Items:** mouse, cheese, cow
- **Seats:** 3
- **Pairs:** mouse eats cheese
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** 13 (two-roosters)
- **Same shape as:** 37 (wolves-sheep-cow)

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
- **Same shape as:** 52 (second-seat), 116 (double-classic)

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
- **Never without an animal beside it:** chick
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
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (3.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: dog, mouse

### 10. two-geese

- **Items:** fox, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 goose
2. Back: nobody
3. Over: fox

### 11. hen-and-geese

- **Items:** fox, hen, 2 goose
- **Seats:** 3
- **Pairs:** fox eats hen, fox eats goose (not when another goose is there)
- **Difficulty:** Easy (3.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen
2. Back: nobody
3. Over: fox, 2 goose

### 12. two-mice-elephant

- **Items:** 2 mouse, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Difficulty:** Easy (3.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant
2. Back: nobody
3. Over: 2 mouse

### 13. two-roosters

- **Items:** hen, 2 rooster
- **Seats:** 2
- **Pairs:** two roosters quarrel
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** 5 (mouse-cheese-cow)
- **Same shape as:** none

A best solution:

1. Over: rooster
2. Back: nobody
3. Over: hen, rooster

### 14. fox-and-mouse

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

### 15. elephant-two-mice-cheese

- **Items:** 2 mouse, cheese, elephant
- **Seats:** 3
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Easy (4.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, elephant
2. Back: nobody
3. Over: 2 mouse

### 16. two-cats-owl

- **Items:** 2 cat, owl
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Difficulty:** Easy (3.4)
- **Same puzzle as:** none
- **Same shape as:** 67 (hens-cats-owl)

A best solution:

1. Over: owl
2. Back: nobody
3. Over: 2 cat

### 17. roosters-and-corn

- **Items:** corn, 2 rooster
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Difficulty:** Easy (4.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: rooster
3. Over: corn, rooster

### 18. corn-hens-owl

- **Items:** corn, 2 hen, owl
- **Seats:** 3
- **Pairs:** hen eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Easy (3.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: nobody
3. Over: corn, owl

### 19. sparrow-cat-cow

- **Items:** cat, cow, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Easy (4.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: cat

### 20. lion-and-wolves

- **Items:** 2 wolf, sheep, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, lion
2. Back: lion
3. Over: 2 wolf, lion

### 21. chick-in-a-crowd

- **Items:** 2 wolf, 2 sheep, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf, chick

### 22. trade-classic

- **Items:** wolf, sheep, corn
- **Starts across the river:** sheep
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Easy (4.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf
2. Back: sheep
3. Over: corn

### 23. two-cats-chick

- **Items:** 2 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** 142 (three-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat

### 24. lion-classic

- **Items:** wolf, sheep, corn, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, lion
2. Back: lion
3. Over: wolf, corn, lion

### 25. corn-hen-cat-chick

- **Items:** corn, hen, cat, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 88 (hen-and-chicks)

A best solution:

1. Over: hen, chick
2. Back: nobody
3. Over: corn, cat

### 26. chick-and-dog

- **Items:** wolf, sheep, corn, dog, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, chick
2. Back: nobody
3. Over: wolf, corn, dog

### 27. lion-cat-chick

- **Items:** cat, chick, lion
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, lion
2. Back: lion
3. Over: cat, lion

### 28. first-skunk

- **Items:** wolf, sheep, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep
- **Never with an animal beside it:** skunk
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** 42 (classic-cow), 141 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: wolf

### 29. dog-cat-chick

- **Items:** wolf, sheep, dog, cat, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cat
2. Back: nobody
3. Over: wolf, dog, chick

### 30. fox-and-hen

- **Items:** fox, hen, corn, sheep
- **Seats:** 2
- **Pairs:** fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 86 (wolves-and-hen)

A best solution:

1. Over: hen, sheep
2. Back: nobody
3. Over: fox, corn

### 31. lion-and-elephant

- **Items:** sheep, elephant, lion
- **Seats:** 2
- **Pairs:** none
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: elephant
4. Back: nobody
5. Over: sheep

### 32. dog-cow-chick

- **Items:** wolf, sheep, dog, cow, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, chick
2. Back: nobody
3. Over: wolf, sheep, dog

### 33. bystander

- **Items:** wolf, goat, cat
- **Seats:** 1
- **Pairs:** wolf eats goat
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf

### 34. skunk-and-dog

- **Items:** wolf, sheep, dog, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: skunk
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: wolf, dog

### 35. lion-wolves-owl

- **Items:** 2 wolf, owl, lion
- **Seats:** 3
- **Pairs:** none
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: lion
3. Over: 2 wolf, lion

### 36. sparrow-cow-lion

- **Items:** cat, cow, lion, sparrow
- **Seats:** 3
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cat, cow, sparrow

### 37. wolves-sheep-cow

- **Items:** 2 wolf, sheep, goat, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep, wolf eats goat
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** 5 (mouse-cheese-cow)

A best solution:

1. Over: sheep, goat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: 2 wolf

### 38. trade-chain

- **Items:** dog, cat, mouse, cheese
- **Starts across the river:** dog, cheese
- **Seats:** 1
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: cheese
3. Over: nobody
4. Back: dog
5. Over: cat

### 39. mouse-cheese-elephant

- **Items:** mouse, cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Medium (5.8)
- **Same puzzle as:** none
- **Same shape as:** 109 (elephant-two-cheeses)

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: elephant
4. Back: mouse
5. Over: mouse, cheese

### 40. chain-cow-chick

- **Items:** cat, mouse, cheese, cow, chick
- **Seats:** 3
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cat, cheese

### 41. lion-cat-chicks

- **Items:** cat, 2 chick, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 chick
2. Back: nobody
3. Over: elephant, lion
4. Back: nobody
5. Over: cat

### 42. classic-cow

- **Items:** wolf, sheep, cabbage, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats cabbage
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** 28 (first-skunk), 141 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, cabbage

### 43. sparrow-skunk-corn

- **Items:** corn, cow, skunk, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Never with an animal beside it:** skunk
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: corn, skunk

### 44. wolves-and-owl

- **Items:** 2 wolf, sheep, goat, owl
- **Seats:** 3
- **Pairs:** wolf eats sheep, wolf eats goat
- **Never left with two other animals:** owl
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, goat, owl
2. Back: owl
3. Over: 2 wolf, owl

### 45. lion-two-cows

- **Items:** 2 cow, lion
- **Seats:** 3
- **Pairs:** none
- **Never left with another animal:** lion
- **Difficulty:** Medium (5.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, lion
2. Back: lion
3. Over: cow, lion

### 46. sparrow-elephant-corn

- **Items:** 2 corn, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, sparrow
2. Back: nobody
3. Over: lion
4. Back: nobody
5. Over: 2 corn

### 47. trade-skunk-and-chick

- **Items:** cat, chick, skunk
- **Starts across the river:** chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: cat, chick
3. Over: cat
4. Back: nobody
5. Over: skunk

### 48. skunk-and-chick

- **Items:** cat, mouse, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: cat

### 49. sheep-and-hens

- **Items:** sheep, goat, corn, 2 hen
- **Seats:** 3
- **Pairs:** sheep eats corn, goat eats corn, hen eats corn
- **Difficulty:** Medium (5.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, goat, corn
2. Back: corn
3. Over: 2 hen, corn

### 50. lion-mouse-cheese-elephant

- **Items:** mouse, cheese, elephant, lion
- **Seats:** 3
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, elephant
2. Back: mouse
3. Over: mouse, cheese, lion

### 51. trade-dog-and-cat

- **Items:** wolf, goat, dog, cat
- **Starts across the river:** wolf, goat, dog
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), dog chases cat
- **Difficulty:** Medium (6.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: goat
3. Over: cat
4. Back: dog
5. Over: nobody
6. Back: wolf

### 52. second-seat

- **Items:** wolf, goat, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats corn
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 116 (double-classic)

A best solution:

1. Over: goat
2. Back: nobody
3. Over: wolf, corn
4. Back: goat
5. Over: corn, goat

### 53. cat-cow-chick

- **Items:** cat, cow, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 87 (skunk-cat-cow), 130 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: cat
5. Over: cat, chick

### 54. lion-loop

- **Items:** cat, mouse, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats mouse, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: elephant, lion
4. Back: mouse
5. Over: cat, mouse

### 55. chicks-and-cows

- **Items:** wolf, sheep, 2 cow, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Medium (6.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, chick
2. Back: nobody
3. Over: cow, chick
4. Back: nobody
5. Over: wolf, cow

### 56. skunk-cheese-cow

- **Items:** mouse, cheese, cow, skunk
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, skunk
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: mouse

### 57. dog-and-cheese

- **Items:** wolf, sheep, dog, mouse
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: sheep
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: wolf

### 58. lion-chick-skunk

- **Items:** chick, skunk, lion
- **Seats:** 3
- **Pairs:** none
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: skunk
4. Back: lion
5. Over: chick, lion

### 59. cat-in-the-middle

- **Items:** hen, cat, mouse, cheese, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: hen
4. Back: nobody
5. Over: cat, cheese

### 60. skunk-fox-dog-cats

- **Items:** fox, dog, 2 cat, skunk
- **Seats:** 2
- **Pairs:** dog chases cat
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: fox, dog

### 61. hens-corn-chick

- **Items:** corn, 2 hen, chick
- **Seats:** 2
- **Pairs:** hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (6.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: hen
3. Over: hen, chick
4. Back: nobody
5. Over: corn

### 62. lion-guard-dog

- **Items:** wolf, sheep, dog, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: sheep, dog
4. Back: lion
5. Over: wolf, lion

### 63. third-seat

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

### 64. geese-and-skunk

- **Items:** fox, mouse, cheese, skunk, 2 goose
- **Seats:** 3
- **Pairs:** fox eats goose (not when another goose is there), mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, 2 goose
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: fox, mouse

### 65. classic-dog

- **Items:** wolf, goat, cabbage, dog
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), goat eats cabbage
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cabbage
2. Back: nobody
3. Over: wolf
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: goat

### 66. sparrow-two-cats

- **Items:** 2 cat, 2 cow, sparrow
- **Seats:** 3
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cow, sparrow
2. Back: sparrow
3. Over: cat, cow, sparrow

### 67. hens-cats-owl

- **Items:** 2 hen, 2 cat, owl
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** 16 (two-cats-owl)

A best solution:

1. Over: hen, owl
2. Back: nobody
3. Over: hen, cat
4. Back: owl
5. Over: cat, owl

### 68. dog-cat-elephant

- **Items:** dog, cat, mouse, elephant
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant
- **Difficulty:** Medium (6.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: elephant
4. Back: nobody
5. Over: dog, mouse

### 69. sparrow-elephant-lion

- **Items:** cat, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: elephant, sparrow
4. Back: nobody
5. Over: cat

### 70. lion-and-geese

- **Items:** fox, 2 goose, elephant, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: elephant
4. Back: nobody
5. Over: 2 goose
6. Back: nobody
7. Over: fox

### 71. classic

- **Items:** wolf, goat, cabbage
- **Seats:** 1
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** 2 (two-trips)

A best solution:

1. Over: goat
2. Back: nobody
3. Over: wolf
4. Back: goat
5. Over: cabbage
6. Back: nobody
7. Over: goat

### 72. hen-and-cheeses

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

### 73. trade-guard-dog

- **Items:** wolf, sheep, 2 corn, dog
- **Starts across the river:** 2 corn
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf
2. Back: nobody
3. Over: dog
4. Back: corn
5. Over: sheep
6. Back: corn

### 74. lion-wolf-elephant-owl

- **Items:** wolf, elephant, owl, lion
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: owl
3. Over: elephant
4. Back: nobody
5. Over: wolf, owl

### 75. sparrow-and-chicks

- **Items:** corn, 2 cow, 2 chick, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Never without an animal beside it:** 2 chick
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: 2 chick
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: corn

### 76. skunk-wolves-fox

- **Items:** 2 wolf, sheep, fox, hen, skunk
- **Seats:** 3
- **Pairs:** wolf eats sheep, fox eats hen
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: 2 wolf, fox

### 77. chain-cow

- **Items:** dog, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** 154 (two-dogs-cow)

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 78. geese-one-seat

- **Items:** fox, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: fox
2. Back: nobody
3. Over: goose
4. Back: fox
5. Over: goose
6. Back: nobody
7. Over: fox

### 79. lion-dog-elephant

- **Items:** wolf, sheep, dog, elephant, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: elephant
4. Back: nobody
5. Over: sheep
6. Back: nobody
7. Over: wolf, dog

### 80. two-wolves-dog

- **Items:** 2 wolf, sheep, goat, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), wolf eats goat (not when a dog is there)
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: goat
4. Back: nobody
5. Over: dog
6. Back: nobody
7. Over: wolf
8. Back: nobody
9. Over: wolf

### 81. wolf-mouse-chick

- **Items:** wolf, sheep, mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: mouse, chick
4. Back: cheese
5. Over: wolf, cheese

### 82. lion-and-roosters

- **Items:** 2 corn, 2 rooster, lion
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: rooster
3. Over: 2 corn, lion
4. Back: rooster
5. Over: 2 rooster

### 83. farm-dog-chick

- **Items:** wolf, sheep, corn, hen, dog, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: dog, chick
4. Back: nobody
5. Over: wolf, corn

### 84. two-chains-cow

- **Items:** wolf, goat, cabbage, cat, mouse, cheese, cow
- **Seats:** 3
- **Pairs:** wolf eats goat, goat eats cabbage, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, cabbage, mouse

### 85. lion-cat-cow-chick

- **Items:** cat, cow, chick, lion
- **Seats:** 3
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, lion
2. Back: lion
3. Over: cow, lion
4. Back: lion
5. Over: cat, lion

### 86. wolves-and-hen

- **Items:** 2 wolf, sheep, corn, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** 30 (fox-and-hen)

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: 2 wolf
4. Back: sheep
5. Over: sheep, corn

### 87. skunk-cat-cow

- **Items:** cat, cow, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** 53 (cat-cow-chick), 130 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: cat
7. Over: cat, chick

### 88. hen-and-chicks

- **Items:** corn, hen, cat, 2 chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** 25 (corn-hen-cat-chick)

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: corn, cat

### 89. sparrow-elephant-chick

- **Items:** corn, mouse, chick, elephant, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, mouse chases elephant
- **Never without an animal beside it:** chick
- **Takes no seat beside an elephant:** sparrow
- **Difficulty:** Hard (7.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, sparrow
2. Back: nobody
3. Over: mouse, chick
4. Back: mouse
5. Over: corn, mouse

### 90. lion-skunk-elephant

- **Items:** cat, mouse, skunk, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats mouse, mouse chases elephant
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: elephant, lion
6. Back: mouse
7. Over: cat, mouse

### 91. trade-owl-and-geese

- **Items:** fox, 2 goose, owl
- **Starts across the river:** fox, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: fox
3. Over: owl
4. Back: goose
5. Over: fox
6. Back: goose
7. Over: nobody
8. Back: fox

### 92. skunk-wolves-corn

- **Items:** 2 wolf, sheep, 2 cabbage, skunk
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats cabbage
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: 2 cabbage, skunk
4. Back: sheep
5. Over: 2 wolf, sheep

### 93. sparrow-lion-two-seats

- **Items:** cat, cow, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.4)
- **Same puzzle as:** none
- **Same shape as:** 187 (sparrow-cats-cows-lion)

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cow, sparrow
4. Back: lion
5. Over: cat, lion

### 94. dog-and-mouse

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

### 95. hen-and-roosters

- **Items:** corn, hen, 2 rooster
- **Seats:** 2
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster
2. Back: rooster
3. Over: hen, rooster
4. Back: corn
5. Over: corn, rooster

### 96. hen-dog-three-chicks

- **Items:** hen, dog, cat, 3 chick
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: dog, chick
6. Back: nobody
7. Over: hen, cat

### 97. hen-cat-mouse-chick

- **Items:** corn, hen, cat, mouse, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats mouse, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (7.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: mouse, chick
4. Back: cat
5. Over: corn, cat

### 98. fox-cats-geese

- **Items:** fox, 2 cat, mouse, 2 cheese, 2 goose
- **Seats:** 3
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, 2 goose
2. Back: nobody
3. Over: 2 cat, cheese
4. Back: mouse
5. Over: fox, cheese, mouse

### 99. skunk-farm-geese

- **Items:** sheep, corn, fox, skunk, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), sheep eats corn, goose eats corn
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: nobody
3. Over: 2 goose
4. Back: corn
5. Over: sheep, fox
6. Back: nobody
7. Over: corn, skunk

### 100. two-hens-chick-cow

- **Items:** sheep, corn, 2 hen, cow, chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: sheep, chick
6. Back: corn
7. Over: 2 hen
8. Back: nobody
9. Over: corn

### 101. classic-cat-owl

- **Items:** wolf, goat, cabbage, cat, owl
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Never left with two other animals:** owl
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, owl
2. Back: nobody
3. Over: cabbage, cat
4. Back: goat
5. Over: wolf, goat

### 102. lion-and-owl

- **Items:** sheep, corn, elephant, owl, lion
- **Seats:** 2
- **Pairs:** sheep eats corn
- **Never left with two other animals:** owl
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, owl
2. Back: nobody
3. Over: lion
4. Back: owl
5. Over: elephant
6. Back: nobody
7. Over: sheep, owl

### 103. skunk-two-dogs

- **Items:** 2 dog, cat, 2 chick, skunk
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never with an animal beside it:** skunk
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

### 104. dog-and-cat

- **Items:** wolf, sheep, dog, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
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

### 105. two-chicks-farm

- **Items:** wolf, 2 sheep, 2 corn, hen, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Hard (8.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, hen
2. Back: nobody
3. Over: 2 chick
4. Back: nobody
5. Over: wolf, 2 corn

### 106. lion-sheep-hens

- **Items:** 2 sheep, corn, 2 hen, lion
- **Seats:** 3
- **Pairs:** sheep eats corn, hen eats corn
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: nobody
3. Over: 2 sheep, hen
4. Back: corn, lion
5. Over: hen, corn, lion

### 107. trade-roosters-and-corn

- **Items:** corn, skunk, 2 rooster, owl
- **Starts across the river:** corn
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Hard (8.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: rooster, owl
2. Back: corn
3. Over: corn, skunk
4. Back: corn, owl
5. Over: rooster, owl

### 108. roosters-dog-cow

- **Items:** corn, dog, cat, cow, 2 rooster
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel, dog chases cat
- **Difficulty:** Hard (8.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, 2 rooster
2. Back: rooster
3. Over: cow, rooster
4. Back: rooster
5. Over: corn, dog, rooster

### 109. elephant-two-cheeses

- **Items:** 2 mouse, 2 cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Hard (8.5)
- **Same puzzle as:** none
- **Same shape as:** 39 (mouse-cheese-elephant)

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: elephant
4. Back: 2 mouse
5. Over: 2 cheese
6. Back: nobody
7. Over: 2 mouse

### 110. lion-two-mice-elephant

- **Items:** 2 mouse, elephant, lion
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: lion
4. Back: 2 mouse
5. Over: elephant
6. Back: nobody
7. Over: 2 mouse

### 111. dog-cat-chick-cow

- **Items:** wolf, sheep, dog, cat, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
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

### 112. lion-cats-cheese-elephant

- **Items:** 2 cat, mouse, cheese, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats mouse, mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (8.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, cheese, lion
2. Back: mouse
3. Over: mouse, elephant
4. Back: mouse
5. Over: 2 cat, mouse

### 113. fox-cat-geese

- **Items:** fox, cat, mouse, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse
- **Difficulty:** Hard (8.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: fox
4. Back: nobody
5. Over: goose
6. Back: fox
7. Over: goose
8. Back: nobody
9. Over: fox
10. Back: nobody
11. Over: cat

### 114. corn-hens-owl-two-seats

- **Items:** 2 corn, 2 hen, owl
- **Seats:** 2
- **Pairs:** hen eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: nobody
3. Over: owl
4. Back: hen
5. Over: 2 corn
6. Back: hen
7. Over: 2 hen

### 115. lion-dog-chain

- **Items:** wolf, sheep, dog, cat, mouse, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse
- **Never left with another animal:** lion
- **Difficulty:** Hard (8.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, lion
2. Back: cat
3. Over: sheep, dog, mouse
4. Back: lion
5. Over: wolf, cat, lion

### 116. double-classic

- **Items:** 2 wolf, 2 goat, 2 cabbage
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 52 (second-seat)

A best solution:

1. Over: 2 goat
2. Back: nobody
3. Over: 2 wolf
4. Back: 2 goat
5. Over: 2 cabbage
6. Back: nobody
7. Over: 2 goat

### 117. fox-cat-cow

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

### 118. lion-geese-corn

- **Items:** corn, fox, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn
- **Never left with another animal:** lion
- **Difficulty:** Hard (8.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: nobody
3. Over: 2 goose
4. Back: corn, lion
5. Over: fox
6. Back: nobody
7. Over: corn, lion

### 119. trade-cat-and-mouse

- **Items:** cat, mouse, 2 cheese, elephant
- **Starts across the river:** cat
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse chases elephant, mouse eats cheese
- **Difficulty:** Hard (8.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: cat
3. Over: elephant
4. Back: mouse
5. Over: mouse, cheese
6. Back: mouse
7. Over: mouse, cheese

### 120. dog-chain

- **Items:** wolf, sheep, dog, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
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

### 121. dog-cat-mouse

- **Items:** wolf, goat, dog, cat, mouse
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), dog chases cat, cat eats mouse
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: nobody
3. Over: goat
4. Back: nobody
5. Over: mouse
6. Back: cat
7. Over: dog
8. Back: nobody
9. Over: wolf
10. Back: nobody
11. Over: cat

### 122. sparrow-wolf-skunk

- **Items:** wolf, corn, cat, 2 cow, skunk, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Never with an animal beside it:** skunk
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: corn, skunk
4. Back: sparrow
5. Over: wolf, cat
6. Back: nobody
7. Over: cow, sparrow

### 123. lion-corn-mice

- **Items:** sheep, cabbage, 2 mouse, elephant, lion
- **Seats:** 3
- **Pairs:** sheep eats cabbage, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cabbage, 2 mouse
2. Back: nobody
3. Over: elephant, lion
4. Back: 2 mouse
5. Over: sheep, 2 mouse

### 124. hens-and-elephant

- **Items:** fox, 2 hen, mouse, elephant
- **Seats:** 2
- **Pairs:** fox eats hen, mouse chases elephant
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: fox, mouse
2. Back: nobody
3. Over: elephant
4. Back: mouse
5. Over: 2 hen
6. Back: fox
7. Over: fox, mouse

### 125. geese-and-owl

- **Items:** fox, 2 goose, owl
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (9.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl
2. Back: nobody
3. Over: fox
4. Back: nobody
5. Over: goose
6. Back: fox
7. Over: goose
8. Back: owl
9. Over: fox
10. Back: nobody
11. Over: owl

### 126. sparrow-elephant-mice

- **Items:** corn, 2 mouse, elephant, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, mouse chases elephant
- **Takes no seat beside an elephant:** sparrow
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, sparrow
2. Back: nobody
3. Over: mouse
4. Back: elephant
5. Over: corn, mouse
6. Back: sparrow
7. Over: elephant, sparrow

### 127. double-chick

- **Items:** 2 wolf, 2 sheep, corn, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (9.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: wolf, chick
4. Back: 2 sheep
5. Over: wolf, corn
6. Back: nobody
7. Over: 2 sheep

### 128. lion-skunk-corn

- **Items:** goat, 2 cabbage, skunk, lion
- **Seats:** 2
- **Pairs:** goat eats cabbage
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, lion
2. Back: lion
3. Over: skunk
4. Back: nobody
5. Over: 2 cabbage
6. Back: goat
7. Over: goat, lion

### 129. cats-and-hen

- **Items:** corn, hen, 3 cat, 2 chick
- **Seats:** 3
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (9.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, 2 chick
2. Back: nobody
3. Over: 3 cat
4. Back: 2 chick
5. Over: corn, 2 chick

### 130. skunk-three-cats

- **Items:** 3 cat, 2 chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (9.2)
- **Same puzzle as:** none
- **Same shape as:** 53 (cat-cow-chick), 87 (skunk-cat-cow)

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

### 131. dog-three-cats

- **Items:** dog, 3 cat, cheese, chick
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (9.2)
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

### 132. lion-sheep-owl

- **Items:** 2 sheep, 2 corn, owl, lion
- **Seats:** 3
- **Pairs:** sheep eats corn
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, lion
2. Back: lion
3. Over: 2 corn, lion
4. Back: 2 sheep
5. Over: 2 sheep, owl

### 133. farm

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

### 134. geese-corn-cow

- **Items:** corn, fox, mouse, cheese, cow, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, mouse eats cheese
- **Difficulty:** Very hard (9.5)
- **Same puzzle as:** none
- **Same shape as:** 163 (geese-chain-cow)

A best solution:

1. Over: corn, cheese
2. Back: nobody
3. Over: 2 goose
4. Back: corn
5. Over: cow
6. Back: nobody
7. Over: fox
8. Back: nobody
9. Over: corn, mouse

### 135. two-chains

- **Items:** wolf, goat, cabbage, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (9.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, mouse
2. Back: nobody
3. Over: cat, cheese
4. Back: mouse
5. Over: wolf, cabbage
6. Back: goat
7. Over: goat, mouse

### 136. dogs-and-cats

- **Items:** wolf, sheep, 2 dog, 2 cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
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

### 137. sparrow-elephant-skunk

- **Items:** 2 mouse, skunk, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never with an animal beside it:** skunk
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (10.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: lion
4. Back: 2 mouse
5. Over: elephant, sparrow
6. Back: nobody
7. Over: skunk
8. Back: nobody
9. Over: 2 mouse

### 138. dog-two-mice

- **Items:** hen, dog, cat, 2 mouse, cheese
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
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

### 139. lion-dog-cat

- **Items:** wolf, sheep, dog, cat, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never left with another animal:** lion
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, lion
2. Back: lion
3. Over: sheep, lion
4. Back: lion
5. Over: wolf, dog
6. Back: cat
7. Over: cat, lion

### 140. trade-wolf

- **Items:** wolf, sheep, 2 corn, dog
- **Starts across the river:** wolf
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Difficulty:** Very hard (10.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: wolf
3. Over: dog
4. Back: nobody
5. Over: wolf
6. Back: nobody
7. Over: corn
8. Back: sheep
9. Over: corn
10. Back: wolf
11. Over: sheep

### 141. finale

- **Items:** 2 wolf, 2 goat, cabbage, 2 cow
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 28 (first-skunk), 42 (classic-cow)

A best solution:

1. Over: 2 goat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: wolf
8. Back: 2 goat
9. Over: wolf, cabbage
10. Back: nobody
11. Over: 2 goat

### 142. three-cats-chick

- **Items:** 3 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 23 (two-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat
4. Back: cat, chick
5. Over: 2 cat
6. Back: cat
7. Over: cat, chick

### 143. skunk-farm

- **Items:** wolf, 2 sheep, corn, hen, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (9.9)
- **Same puzzle as:** none
- **Same shape as:** none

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

### 144. lion-dog-mice-cheese

- **Items:** dog, cat, 2 mouse, cheese, lion
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Never left with another animal:** lion
- **Difficulty:** Very hard (10.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese, lion
2. Back: lion
3. Over: dog, 2 mouse
4. Back: cat, cheese
5. Over: cat, cheese, lion

### 145. elephant-cow-skunk

- **Items:** 2 mouse, cheese, cow, skunk, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (10.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: elephant
4. Back: 2 mouse
5. Over: cheese, skunk
6. Back: nobody
7. Over: cow
8. Back: nobody
9. Over: 2 mouse

### 146. sparrow-corn-lion

- **Items:** corn, cat, cow, lion, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (10.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cow, sparrow
4. Back: lion
5. Over: corn, cat
6. Back: sparrow
7. Over: lion, sparrow

### 147. cats-skunk-owl

- **Items:** dog, 2 cat, cow, skunk, owl
- **Seats:** 2
- **Pairs:** dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (10.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, owl
2. Back: nobody
3. Over: cow
4. Back: owl
5. Over: 2 cat
6. Back: dog
7. Over: skunk
8. Back: nobody
9. Over: dog, owl

### 148. chick-mouse-cow

- **Items:** 2 wolf, sheep, cabbage, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats cabbage, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (10.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, chick
6. Back: sheep
7. Over: wolf, cabbage
8. Back: nobody
9. Over: sheep, mouse

### 149. mice-chicks-cow

- **Items:** cat, 2 mouse, cheese, cow, 2 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** 2 chick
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

### 150. lion-cow-skunk-owl

- **Items:** cow, skunk, owl, lion
- **Seats:** 2
- **Pairs:** none
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (10.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: owl
3. Over: cow
4. Back: lion
5. Over: owl, lion
6. Back: lion
7. Over: skunk
8. Back: owl
9. Over: owl, lion

### 151. lion-mice-chick

- **Items:** 2 mouse, chick, elephant, lion
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (10.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: lion
4. Back: 2 mouse
5. Over: elephant
6. Back: nobody
7. Over: mouse, chick
8. Back: mouse
9. Over: 2 mouse

### 152. sparrow-two-mice

- **Items:** cat, 2 mouse, cheese, 2 cow, sparrow
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats sparrow, mouse eats cheese
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Very hard (10.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cow, sparrow
6. Back: cat
7. Over: 2 mouse
8. Back: cheese
9. Over: cat, cheese

### 153. farm-dog

- **Items:** wolf, sheep, corn, hen, dog, cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog chases cat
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

### 154. two-dogs-cow

- **Items:** 2 dog, cat, mouse, 2 cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.9)
- **Same puzzle as:** none
- **Same shape as:** 77 (chain-cow)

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

### 155. chick-and-mice

- **Items:** 2 wolf, goat, corn, 2 mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats corn, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, cheese
2. Back: nobody
3. Over: mouse, chick
4. Back: cheese
5. Over: corn, mouse
6. Back: goat
7. Over: 2 wolf
8. Back: nobody
9. Over: goat, cheese

### 156. lion-big-loop

- **Items:** 2 dog, cat, 2 mouse, elephant, lion
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (11.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, 2 mouse
2. Back: 2 mouse
3. Over: elephant, lion
4. Back: nobody
5. Over: 2 dog
6. Back: cat
7. Over: cat, 2 mouse

### 157. chicks-and-cheese

- **Items:** cat, mouse, 2 cheese, 3 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Very hard (11.0)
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

### 158. two-cats-cow

- **Items:** hen, 2 cat, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.1)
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

### 159. farm-chicks-cheese

- **Items:** sheep, corn, hen, cat, 2 cheese, 2 chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (11.3)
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

### 160. roosters-and-elephant

- **Items:** corn, hen, mouse, 2 rooster, elephant
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel, mouse chases elephant
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, mouse, rooster
2. Back: rooster
3. Over: rooster, elephant
4. Back: mouse, rooster
5. Over: hen, rooster
6. Back: corn
7. Over: corn, mouse, rooster

### 161. dog-skunk-owl

- **Items:** wolf, sheep, hen, dog, cat, skunk, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** 193 (farm-skunk-owl)

A best solution:

1. Over: cat, owl
2. Back: nobody
3. Over: skunk
4. Back: cat
5. Over: sheep, dog
6. Back: owl
7. Over: wolf, hen
8. Back: nobody
9. Over: cat, owl

### 162. trade-lion-hen-cat

- **Items:** hen, cat, cow, skunk, lion
- **Starts across the river:** cow, skunk
- **Seats:** 2
- **Pairs:** none
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cat
2. Back: cow
3. Over: lion
4. Back: hen, lion
5. Over: lion
6. Back: cat, lion
7. Over: lion
8. Back: skunk
9. Over: hen, cat

### 163. geese-chain-cow

- **Items:** corn, fox, cat, mouse, cheese, cow, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (11.7)
- **Same puzzle as:** none
- **Same shape as:** 134 (geese-corn-cow)

A best solution:

1. Over: corn, mouse
2. Back: nobody
3. Over: 2 goose
4. Back: corn
5. Over: cow
6. Back: nobody
7. Over: cat
8. Back: mouse
9. Over: fox, cheese
10. Back: nobody
11. Over: corn, mouse

### 164. geese-and-hens

- **Items:** 2 corn, fox, 2 hen, cat, 2 goose
- **Seats:** 3
- **Pairs:** fox eats hen, fox eats goose (not when another goose is there), hen eats corn, goose eats corn
- **Difficulty:** Very hard (11.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 corn, fox
2. Back: nobody
3. Over: 2 goose
4. Back: 2 corn
5. Over: 2 hen, cat
6. Back: fox
7. Over: 2 corn, fox

### 165. skunk-two-chains

- **Items:** dog, 2 cat, 2 mouse, 2 cheese, skunk
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (11.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, 2 mouse
2. Back: nobody
3. Over: cheese, skunk
4. Back: 2 mouse
5. Over: 2 cat, cheese
6. Back: dog
7. Over: dog, 2 mouse

### 166. hens-cats-chicks

- **Items:** corn, 2 hen, 2 cat, mouse, 2 chick
- **Seats:** 3
- **Pairs:** hen eats corn, cat eats mouse, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (12.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, 2 cat
2. Back: nobody
3. Over: 2 chick
4. Back: 2 cat
5. Over: 2 hen, mouse
6. Back: corn
7. Over: corn, 2 cat

### 167. hens-dog-chick-cow

- **Items:** corn, 2 hen, dog, cat, cheese, cow, chick
- **Seats:** 2
- **Pairs:** hen eats corn, dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: cheese
6. Back: nobody
7. Over: dog, chick
8. Back: cat
9. Over: 2 hen
10. Back: corn
11. Over: corn, cat

### 168. farm-wolves-cow

- **Items:** 2 wolf, sheep, corn, hen, dog, cat, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog chases cat
- **Difficulty:** Very hard (12.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: hen
6. Back: corn
7. Over: sheep, dog
8. Back: cat
9. Over: 2 wolf
10. Back: nobody
11. Over: corn, cat

### 169. farm-cats-cow

- **Items:** wolf, sheep, dog, 2 cat, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.3)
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

### 170. elephant-cats-cheeses

- **Items:** dog, 2 cat, mouse, 2 cheese, elephant
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant, mouse eats cheese
- **Difficulty:** Very hard (12.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, mouse
2. Back: nobody
3. Over: elephant
4. Back: mouse
5. Over: mouse, cheese
6. Back: mouse
7. Over: mouse, cheese
8. Back: mouse
9. Over: 2 cat
10. Back: dog
11. Over: dog, mouse

### 171. trade-lion-and-chick

- **Items:** 2 cow, chick, lion
- **Starts across the river:** chick
- **Seats:** 2
- **Pairs:** none
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: chick, lion
3. Over: lion
4. Back: nobody
5. Over: cow
6. Back: lion
7. Over: chick, lion
8. Back: lion
9. Over: cow
10. Back: nobody
11. Over: lion
12. Back: chick, lion
13. Over: lion

### 172. dog-mouse-cheeses

- **Items:** wolf, sheep, hen, dog, cat, mouse, 2 cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (12.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: sheep, hen
6. Back: nobody
7. Over: wolf, dog
8. Back: cat
9. Over: cat, mouse

### 173. farm-chick-cow

- **Items:** 2 wolf, sheep, 2 corn, hen, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: 2 corn
6. Back: sheep, hen
7. Over: sheep, chick
8. Back: sheep
9. Over: 2 wolf
10. Back: nobody
11. Over: sheep, hen

### 174. dog-two-cats-mice

- **Items:** wolf, sheep, dog, 2 cat, 2 mouse, cheese
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (12.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat, cheese
2. Back: nobody
3. Over: 2 mouse
4. Back: 2 cat, cheese
5. Over: wolf, sheep, dog
6. Back: nobody
7. Over: 2 cat, cheese

### 175. hens-dog-mice

- **Items:** corn, 2 hen, dog, cat, 2 mouse, cheese
- **Seats:** 3
- **Pairs:** hen eats corn, dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (12.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, cat, cheese
2. Back: nobody
3. Over: 2 mouse
4. Back: cat, cheese
5. Over: 2 hen, dog
6. Back: corn
7. Over: corn, cat, cheese

### 176. roosters-and-owl

- **Items:** corn, hen, cat, cow, 2 rooster, owl
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (12.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster, owl
2. Back: rooster
3. Over: cow, rooster
4. Back: rooster
5. Over: hen, cat, rooster
6. Back: corn, owl
7. Over: corn, rooster, owl

### 177. farm-two-dogs

- **Items:** wolf, goat, corn, hen, 2 dog, 2 cat
- **Seats:** 3
- **Pairs:** wolf eats goat (not when a dog is there), goat eats corn, hen eats corn, dog chases cat
- **Difficulty:** Very hard (12.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, 2 cat
2. Back: nobody
3. Over: hen, dog
4. Back: corn, 2 cat
5. Over: wolf, goat, dog
6. Back: nobody
7. Over: corn, 2 cat

### 178. two-hens-two-wolves

- **Items:** 2 wolf, sheep, corn, 2 hen, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, corn
2. Back: corn
3. Over: 2 hen
4. Back: nobody
5. Over: cheese
6. Back: nobody
7. Over: wolf, chick
8. Back: sheep
9. Over: wolf, corn
10. Back: corn
11. Over: sheep, corn

### 179. roosters-cats-chick

- **Items:** 2 corn, 2 cat, cheese, chick, 2 rooster
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, 2 rooster
2. Back: rooster
3. Over: cat, cheese, rooster
4. Back: chick, rooster
5. Over: 2 corn, cat
6. Back: rooster
7. Over: chick, 2 rooster

### 180. roosters-three-chicks

- **Items:** 2 corn, 3 chick, 2 rooster
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Very hard (13.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: rooster
3. Over: chick, rooster
4. Back: rooster
5. Over: chick, rooster
6. Back: rooster
7. Over: chick, rooster
8. Back: rooster
9. Over: 2 corn
10. Back: rooster
11. Over: 2 rooster

### 181. roosters-two-sheep

- **Items:** wolf, 2 sheep, corn, dog, 2 rooster
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (13.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster
2. Back: rooster
3. Over: sheep, rooster
4. Back: corn
5. Over: sheep, rooster
6. Back: rooster
7. Over: dog, rooster
8. Back: rooster
9. Over: wolf, rooster
10. Back: rooster
11. Over: corn, rooster

### 182. roosters-farm

- **Items:** corn, hen, dog, mouse, 2 cheese, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel, mouse eats cheese
- **Difficulty:** Very hard (13.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, mouse, rooster
2. Back: rooster
3. Over: 2 cheese, rooster
4. Back: mouse, rooster
5. Over: hen, dog, rooster
6. Back: corn
7. Over: corn, mouse, rooster

### 183. roosters-wolves-cow

- **Items:** 2 wolf, sheep, 2 corn, cow, 2 rooster
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (13.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, 2 rooster
2. Back: rooster
3. Over: cow, rooster
4. Back: rooster
5. Over: 2 corn
6. Back: sheep, rooster
7. Over: 2 wolf, rooster
8. Back: rooster
9. Over: sheep, 2 rooster

### 184. roosters-hens-cow

- **Items:** 2 corn, 2 hen, cow, chick, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (13.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 corn, rooster
2. Back: rooster
3. Over: chick, rooster
4. Back: rooster
5. Over: cow, rooster
6. Back: rooster
7. Over: 2 hen, rooster
8. Back: 2 corn
9. Over: 2 corn, rooster

### 185. roosters-guard-dog

- **Items:** wolf, sheep, corn, dog, mouse, 2 rooster
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (13.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster
2. Back: rooster
3. Over: mouse, rooster
4. Back: rooster
5. Over: sheep, rooster
6. Back: corn
7. Over: dog, rooster
8. Back: rooster
9. Over: wolf, rooster
10. Back: rooster
11. Over: corn, rooster

### 186. lion-guard-dog-skunk

- **Items:** wolf, goat, cabbage, dog, cow, skunk, lion
- **Seats:** 2
- **Pairs:** wolf eats goat (not when a dog is there), goat eats cabbage
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cabbage, lion
2. Back: nobody
3. Over: skunk
4. Back: lion
5. Over: goat, lion
6. Back: cabbage, lion
7. Over: dog, lion
8. Back: lion
9. Over: wolf, lion
10. Back: lion
11. Over: cow
12. Back: nobody
13. Over: cabbage, lion

### 187. sparrow-cats-cows-lion

- **Items:** 2 cat, 2 cow, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.2)
- **Same puzzle as:** none
- **Same shape as:** 93 (sparrow-lion-two-seats)

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cow, sparrow
4. Back: lion
5. Over: cat, lion
6. Back: lion, sparrow
7. Over: cat, lion
8. Back: lion
9. Over: cow, sparrow
10. Back: sparrow
11. Over: lion, sparrow

### 188. lion-cows-chicks

- **Items:** mouse, cheese, 2 cow, 2 chick, lion
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never without an animal beside it:** 2 chick
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, lion
2. Back: nobody
3. Over: cow
4. Back: lion
5. Over: chick, lion
6. Back: lion
7. Over: chick, lion
8. Back: lion
9. Over: mouse, lion
10. Back: cheese, lion
11. Over: cow
12. Back: nobody
13. Over: cheese, lion

### 189. lion-cats-cows-owl

- **Items:** dog, 2 cat, 2 cow, owl, lion
- **Seats:** 3
- **Pairs:** dog chases cat
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, owl, lion
2. Back: lion
3. Over: cow, lion
4. Back: owl, lion
5. Over: 2 cat, lion
6. Back: dog, lion
7. Over: cow, lion
8. Back: lion
9. Over: dog, owl, lion

### 190. roosters-hens-skunk

- **Items:** 2 corn, 2 hen, cow, skunk, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (14.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 corn, rooster
2. Back: rooster
3. Over: cow, rooster
4. Back: rooster
5. Over: 2 hen, rooster
6. Back: 2 corn
7. Over: 2 corn, skunk
8. Back: 2 corn
9. Over: 2 corn, rooster

### 191. lion-cheeses-cows

- **Items:** mouse, 2 cheese, 2 cow, lion
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, lion
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: cow
6. Back: cheese, lion
7. Over: mouse, lion
8. Back: cheese, lion
9. Over: cow
10. Back: nobody
11. Over: 2 cheese
12. Back: mouse
13. Over: mouse, lion

### 192. trade-lion-and-sparrow

- **Items:** sheep, cat, 2 cow, lion, sparrow
- **Starts across the river:** sheep, cat
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: sheep, cat
3. Over: cow, sparrow
4. Back: lion
5. Over: cat, lion
6. Back: lion, sparrow
7. Over: sheep, lion
8. Back: lion
9. Over: cow, sparrow
10. Back: sheep, cat
11. Over: lion

### 193. farm-skunk-owl

- **Items:** wolf, sheep, hen, dog, cat, cow, skunk, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (14.8)
- **Same puzzle as:** none
- **Same shape as:** 161 (dog-skunk-owl)

A best solution:

1. Over: cat, owl
2. Back: nobody
3. Over: cow
4. Back: owl
5. Over: hen, owl
6. Back: owl
7. Over: sheep, owl
8. Back: owl
9. Over: wolf, dog
10. Back: cat
11. Over: skunk
12. Back: nobody
13. Over: cat, owl

### 194. lion-geese-mice

- **Items:** fox, cat, 2 mouse, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, lion
2. Back: lion
3. Over: fox, lion
4. Back: lion
5. Over: goose, lion
6. Back: fox, lion
7. Over: goose, lion
8. Back: lion
9. Over: fox, lion
10. Back: lion
11. Over: 2 mouse
12. Back: cat
13. Over: cat, lion

### 195. trade-lion-and-elephant

- **Items:** mouse, 2 cheese, cow, elephant, lion
- **Starts across the river:** elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (15.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, lion
2. Back: mouse
3. Over: 2 cheese
4. Back: elephant
5. Over: mouse
6. Back: mouse, lion
7. Over: mouse
8. Back: 2 cheese
9. Over: cow
10. Back: nobody
11. Over: 2 cheese
12. Back: mouse
13. Over: mouse, lion

### 196. lion-geese-owl

- **Items:** fox, cat, 2 goose, owl, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: lion
3. Over: cat, lion
4. Back: lion
5. Over: fox, lion
6. Back: owl, lion
7. Over: goose, lion
8. Back: fox, lion
9. Over: goose, lion
10. Back: lion
11. Over: fox, lion
12. Back: lion
13. Over: owl, lion

### 197. lion-roosters-mouse

- **Items:** 2 corn, mouse, cow, 2 rooster, lion
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster, lion
2. Back: rooster, lion
3. Over: mouse, rooster, lion
4. Back: rooster, lion
5. Over: cow, rooster
6. Back: rooster
7. Over: 2 corn, lion
8. Back: rooster, lion
9. Over: 2 rooster, lion

### 198. trade-geese-and-skunk

- **Items:** fox, cow, skunk, 2 goose, lion
- **Starts across the river:** fox, cow, skunk
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 goose
2. Back: cow
3. Over: lion
4. Back: fox, lion
5. Over: lion
6. Back: goose, lion
7. Over: fox, lion
8. Back: goose, lion
9. Over: lion
10. Back: fox, lion
11. Over: lion
12. Back: skunk
13. Over: 2 goose

### 199. lion-dogs-hen-cat

- **Items:** wolf, sheep, hen, 2 dog, cat, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, lion
2. Back: lion
3. Over: hen, lion
4. Back: lion
5. Over: sheep, lion
6. Back: lion
7. Over: dog, lion
8. Back: cat, lion
9. Over: dog, lion
10. Back: lion
11. Over: wolf, lion
12. Back: lion
13. Over: cat, lion

### 200. lion-geese-cows

- **Items:** fox, 2 cow, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: cow
4. Back: lion
5. Over: fox, lion
6. Back: lion
7. Over: goose, lion
8. Back: fox, lion
9. Over: goose, lion
10. Back: lion
11. Over: fox, lion
12. Back: lion
13. Over: cow
14. Back: nobody
15. Over: lion
