<!-- Generated from LEVELS in src/features/river-crossing/logic.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

| #   | Level                      | Items | Seats | Smallest boat | Fewest trips | Best solutions | Brought back | Positions | Losing trips | Random trips | Score | Difficulty |
| --- | -------------------------- | ----- | ----- | ------------- | ------------ | -------------- | ------------ | --------- | ------------ | ------------ | ----- | ---------- |
| 1   | first-trip                 | 1     | 1     | 1             | 1            | 1              | 0            | 3         | 0%           | 3            | 1.6   | Easy       |
| 2   | two-trips                  | 2     | 1     | 1             | 3            | 2              | 0            | 6         | 9%           | 9            | 3.2   | Easy       |
| 3   | first-cow                  | 2     | 2     | 2             | 3            | 2              | 0            | 7         | 0%           | 12           | 3.6   | Easy       |
| 4   | first-chick                | 3     | 2     | 2             | 3            | 8              | 0            | 12        | 9%           | 10           | 3.3   | Easy       |
| 5   | mouse-cheese-cow           | 3     | 3     | 2             | 3            | 10             | 0            | 12        | 10%          | 11           | 3.5   | Easy       |
| 6   | cat-mouse-cheese           | 3     | 2     | 1             | 3            | 5              | 0            | 8         | 17%          | 10           | 3.3   | Easy       |
| 7   | dog-and-sheep              | 3     | 2     | 1             | 3            | 10             | 0            | 13        | 8%           | 12           | 3.6   | Easy       |
| 8   | cat-mouse-chick            | 3     | 2     | 2             | 3            | 6              | 0            | 10        | 20%          | 10           | 3.3   | Easy       |
| 9   | chain-three-seats          | 4     | 3     | 2             | 3            | 26             | 0            | 16        | 29%          | 13           | 3.7   | Easy       |
| 10  | two-geese                  | 3     | 2     | 1             | 3            | 5              | 0            | 9         | 13%          | 12           | 3.5   | Easy       |
| 11  | hen-and-geese              | 4     | 3     | 2             | 3            | 19             | 0            | 16        | 21%          | 13           | 3.7   | Easy       |
| 12  | two-mice-elephant          | 3     | 2     | 2             | 3            | 2              | 0            | 8         | 20%          | 13           | 3.7   | Easy       |
| 13  | two-roosters               | 3     | 2     | 1             | 3            | 5              | 0            | 8         | 17%          | 11           | 3.5   | Easy       |
| 14  | fox-and-mouse              | 4     | 3     | 2             | 3            | 32             | 0            | 18        | 21%          | 14           | 3.8   | Easy       |
| 15  | elephant-two-mice-cheese   | 4     | 3     | 2             | 3            | 4              | 0            | 12        | 34%          | 18           | 4.2   | Easy       |
| 16  | two-cats-owl               | 3     | 2     | 1             | 3            | 7              | 0            | 10        | 4%           | 10           | 3.4   | Easy       |
| 17  | roosters-and-corn          | 3     | 2     | 2             | 3            | 3              | 1            | 6         | 37%          | 10           | 4.3   | Easy       |
| 18  | corn-hens-owl              | 4     | 3     | 2             | 3            | 19             | 0            | 14        | 23%          | 12           | 3.6   | Easy       |
| 19  | lion-and-wolves            | 4     | 3     | 2             | 3            | 11             | 1            | 10        | 42%          | 11           | 4.5   | Easy       |
| 20  | chick-in-a-crowd           | 5     | 3     | 2             | 3            | 8              | 0            | 20        | 28%          | 21           | 4.4   | Easy       |
| 21  | two-cats-chick             | 3     | 2     | 2             | 3            | 2              | 1            | 8         | 22%          | 12           | 4.6   | Easy       |
| 22  | lion-classic               | 4     | 3     | 2             | 3            | 20             | 1            | 14        | 39%          | 13           | 4.7   | Easy       |
| 23  | corn-hen-cat-chick         | 4     | 2     | 2             | 3            | 2              | 0            | 18        | 25%          | 30           | 4.9   | Easy       |
| 24  | chick-and-dog              | 5     | 3     | 2             | 3            | 22             | 0            | 44        | 17%          | 26           | 4.7   | Easy       |
| 25  | lion-cat-chick             | 3     | 2     | 2             | 3            | 4              | 1            | 8         | 35%          | 10           | 4.3   | Easy       |
| 26  | first-skunk                | 3     | 2     | 1             | 5            | 8              | 0            | 12        | 12%          | 27           | 4.8   | Easy       |
| 27  | dog-cat-chick              | 5     | 3     | 2             | 3            | 16             | 0            | 34        | 28%          | 27           | 4.8   | Easy       |
| 28  | fox-and-hen                | 4     | 2     | 2             | 3            | 2              | 0            | 16        | 33%          | 30           | 4.9   | Easy       |
| 29  | lion-and-elephant          | 3     | 2     | 2             | 5            | 8              | 0            | 13        | 9%           | 31           | 4.9   | Easy       |
| 30  | dog-cow-chick              | 5     | 3     | 2             | 3            | 6              | 0            | 55        | 8%           | 34           | 5.1   | Medium     |
| 31  | bystander                  | 3     | 1     | 1             | 5            | 2              | 0            | 12        | 13%          | 35           | 5.1   | Medium     |
| 32  | skunk-and-dog              | 4     | 2     | 1             | 5            | 32             | 0            | 27        | 9%           | 36           | 5.2   | Medium     |
| 33  | lion-wolves-owl            | 4     | 3     | 2             | 3            | 15             | 1            | 12        | 33%          | 12           | 4.6   | Easy       |
| 34  | wolves-sheep-cow           | 5     | 3     | 2             | 5            | 32             | 0            | 20        | 33%          | 38           | 5.2   | Medium     |
| 35  | guard-dog                  | 3     | 1     | 1             | 5            | 2              | 0            | 13        | 10%          | 40           | 5.3   | Medium     |
| 36  | chain-cow-chick            | 5     | 3     | 2             | 5            | 116            | 0            | 32        | 33%          | 41           | 5.4   | Medium     |
| 37  | lion-cat-chicks            | 5     | 3     | 3             | 5            | 42             | 0            | 26        | 36%          | 42           | 5.4   | Medium     |
| 38  | classic-cow                | 4     | 2     | 2             | 5            | 4              | 0            | 16        | 22%          | 43           | 5.4   | Medium     |
| 39  | wolves-and-owl             | 5     | 3     | 3             | 3            | 6              | 1            | 16        | 41%          | 24           | 5.6   | Medium     |
| 40  | lion-two-cows              | 3     | 3     | 2             | 3            | 1              | 1            | 8         | 20%          | 22           | 5.5   | Medium     |
| 41  | skunk-and-chick            | 4     | 2     | 2             | 5            | 4              | 0            | 20        | 25%          | 49           | 5.6   | Medium     |
| 42  | sheep-and-hens             | 5     | 3     | 2             | 3            | 1              | 1            | 12        | 30%          | 25           | 5.7   | Medium     |
| 43  | lion-mouse-cheese-elephant | 4     | 3     | 2             | 3            | 2              | 1            | 18        | 32%          | 25           | 5.6   | Medium     |
| 44  | mouse-cheese-elephant      | 3     | 2     | 2             | 5            | 4              | 1            | 10        | 24%          | 28           | 5.8   | Medium     |
| 45  | second-seat                | 4     | 2     | 2             | 5            | 5              | 1            | 10        | 27%          | 31           | 5.9   | Medium     |
| 46  | cat-cow-chick              | 3     | 2     | 2             | 5            | 2              | 1            | 12        | 15%          | 30           | 5.9   | Medium     |
| 47  | lion-loop                  | 4     | 3     | 3             | 5            | 40             | 1            | 16        | 38%          | 29           | 5.9   | Medium     |
| 48  | chicks-and-cows            | 6     | 3     | 2             | 5            | 38             | 0            | 54        | 12%          | 63           | 6.0   | Medium     |
| 49  | skunk-cheese-cow           | 4     | 2     | 2             | 5            | 4              | 0            | 24        | 15%          | 50           | 5.6   | Medium     |
| 50  | dog-and-cheese             | 4     | 1     | 1             | 7            | 8              | 0            | 27        | 11%          | 75           | 6.2   | Medium     |
| 51  | lion-chick-skunk           | 3     | 3     | 2             | 5            | 2              | 1            | 10        | 25%          | 25           | 5.6   | Medium     |
| 52  | cat-in-the-middle          | 5     | 2     | 2             | 5            | 12             | 0            | 32        | 37%          | 75           | 6.2   | Medium     |
| 53  | skunk-fox-dog-cats         | 5     | 2     | 1             | 5            | 2              | 0            | 32        | 25%          | 75           | 6.2   | Medium     |
| 54  | hens-corn-chick            | 4     | 2     | 2             | 5            | 8              | 1            | 16        | 20%          | 39           | 6.3   | Medium     |
| 55  | lion-guard-dog             | 4     | 2     | 2             | 5            | 14             | 1            | 16        | 39%          | 37           | 6.2   | Medium     |
| 56  | third-seat                 | 6     | 3     | 2             | 5            | 92             | 0            | 52        | 45%          | 85           | 6.4   | Medium     |
| 57  | geese-and-skunk            | 6     | 3     | 1             | 5            | 108            | 0            | 60        | 25%          | 66           | 6.1   | Medium     |
| 58  | classic-dog                | 4     | 1     | 1             | 7            | 2              | 0            | 22        | 28%          | 89           | 6.5   | Medium     |
| 59  | hens-cats-owl              | 5     | 2     | 1             | 5            | 2              | 1            | 14        | 18%          | 49           | 6.6   | Medium     |
| 60  | lion-and-geese             | 5     | 2     | 2             | 7            | 28             | 0            | 31        | 31%          | 90           | 6.5   | Medium     |
| 61  | classic                    | 3     | 1     | 1             | 7            | 1              | 1            | 8         | 24%          | 49           | 6.6   | Medium     |
| 62  | hen-and-cheeses            | 5     | 2     | 2             | 5            | 2              | 1            | 20        | 31%          | 52           | 6.7   | Medium     |
| 63  | dog-cat-elephant           | 4     | 2     | 2             | 5            | 2              | 1            | 16        | 38%          | 54           | 6.7   | Medium     |
| 64  | lion-wolf-elephant-owl     | 4     | 2     | 2             | 5            | 4              | 1            | 20        | 26%          | 55           | 6.8   | Medium     |
| 65  | skunk-wolves-fox           | 6     | 3     | 2             | 5            | 12             | 0            | 48        | 33%          | 108          | 6.8   | Medium     |
| 66  | chain-cow                  | 5     | 2     | 2             | 5            | 2              | 0            | 32        | 38%          | 111          | 6.8   | Medium     |
| 67  | geese-one-seat             | 3     | 1     | 1             | 7            | 1              | 1            | 9         | 17%          | 63           | 7.0   | Hard       |
| 68  | lion-dog-elephant          | 5     | 2     | 2             | 7            | 84             | 0            | 43        | 27%          | 118          | 6.9   | Medium     |
| 69  | two-wolves-dog             | 5     | 1     | 1             | 9            | 2              | 0            | 25        | 22%          | 126          | 7.0   | Hard       |
| 70  | wolf-mouse-chick           | 5     | 2     | 2             | 5            | 24             | 1            | 36        | 26%          | 70           | 7.1   | Hard       |
| 71  | lion-and-roosters          | 5     | 3     | 3             | 5            | 24             | 2            | 14        | 57%          | 30           | 6.9   | Medium     |
| 72  | farm-dog-chick             | 6     | 2     | 2             | 5            | 2              | 0            | 72        | 37%          | 147          | 7.2   | Hard       |
| 73  | two-chains-cow             | 7     | 3     | 2             | 5            | 14             | 0            | 64        | 44%          | 141          | 7.1   | Hard       |
| 74  | lion-cat-cow-chick         | 4     | 3     | 3             | 5            | 24             | 2            | 14        | 42%          | 29           | 6.9   | Medium     |
| 75  | wolves-and-hen             | 5     | 2     | 2             | 5            | 2              | 1            | 22        | 45%          | 74           | 7.2   | Hard       |
| 76  | skunk-cat-cow              | 4     | 2     | 2             | 7            | 2              | 1            | 18        | 18%          | 66           | 7.0   | Hard       |
| 77  | hen-and-chicks             | 5     | 2     | 2             | 5            | 4              | 1            | 24        | 35%          | 69           | 7.1   | Hard       |
| 78  | lion-skunk-elephant        | 5     | 3     | 3             | 7            | 32             | 1            | 30        | 46%          | 94           | 7.6   | Hard       |
| 79  | skunk-wolves-corn          | 6     | 3     | 2             | 5            | 12             | 1            | 40        | 40%          | 75           | 7.2   | Hard       |
| 80  | dog-and-mouse              | 5     | 1     | 1             | 9            | 4              | 0            | 40        | 26%          | 182          | 7.5   | Hard       |
| 81  | hen-and-roosters           | 4     | 2     | 2             | 5            | 3              | 2            | 10        | 50%          | 44           | 7.5   | Hard       |
| 82  | hen-dog-three-chicks       | 6     | 2     | 2             | 7            | 20             | 1            | 36        | 39%          | 93           | 7.5   | Hard       |
| 83  | hen-cat-mouse-chick        | 5     | 2     | 2             | 5            | 4              | 1            | 30        | 39%          | 98           | 7.6   | Hard       |
| 84  | fox-cats-geese             | 8     | 3     | 2             | 5            | 4              | 1            | 60        | 46%          | 102          | 7.7   | Hard       |
| 85  | skunk-farm-geese           | 6     | 2     | 2             | 7            | 48             | 1            | 48        | 45%          | 109          | 7.8   | Hard       |
| 86  | two-hens-chick-cow         | 6     | 2     | 2             | 9            | 28             | 1            | 40        | 35%          | 163          | 8.3   | Hard       |
| 87  | classic-cat-owl            | 5     | 2     | 2             | 5            | 8              | 1            | 34        | 34%          | 91           | 7.5   | Hard       |
| 88  | lion-and-owl               | 5     | 2     | 2             | 7            | 22             | 1            | 32        | 38%          | 119          | 7.9   | Hard       |
| 89  | skunk-two-dogs             | 6     | 3     | 2             | 7            | 120            | 1            | 40        | 35%          | 123          | 7.9   | Hard       |
| 90  | dog-and-cat                | 4     | 1     | 1             | 9            | 4              | 1            | 20        | 28%          | 138          | 8.1   | Hard       |
| 91  | two-chicks-farm            | 8     | 3     | 3             | 5            | 10             | 0            | 72        | 62%          | 307          | 8.3   | Hard       |
| 92  | lion-sheep-hens            | 6     | 3     | 2             | 5            | 4              | 2            | 16        | 53%          | 53           | 7.7   | Hard       |
| 93  | roosters-dog-cow           | 6     | 3     | 3             | 5            | 16             | 2            | 36        | 54%          | 88           | 8.5   | Hard       |
| 94  | elephant-two-cheeses       | 5     | 2     | 2             | 7            | 2              | 2            | 16        | 53%          | 90           | 8.5   | Hard       |
| 95  | lion-two-mice-elephant     | 4     | 2     | 2             | 7            | 4              | 2            | 12        | 41%          | 61           | 7.9   | Hard       |
| 96  | dog-cat-chick-cow          | 6     | 2     | 2             | 7            | 12             | 1            | 68        | 38%          | 187          | 8.5   | Hard       |
| 97  | lion-cats-cheese-elephant  | 6     | 3     | 3             | 5            | 2              | 2            | 42        | 54%          | 78           | 8.3   | Hard       |
| 98  | fox-cat-geese              | 5     | 1     | 1             | 11           | 2              | 1            | 28        | 27%          | 187          | 8.5   | Hard       |
| 99  | corn-hens-owl-two-seats    | 5     | 2     | 2             | 7            | 14             | 2            | 18        | 44%          | 97           | 8.6   | Hard       |
| 100 | lion-dog-chain             | 6     | 3     | 2             | 5            | 24             | 2            | 36        | 66%          | 82           | 8.4   | Hard       |
| 101 | double-classic             | 6     | 2     | 2             | 7            | 1              | 2            | 14        | 53%          | 97           | 8.6   | Hard       |
| 102 | fox-cat-cow                | 6     | 2     | 2             | 7            | 8              | 1            | 48        | 40%          | 199          | 8.6   | Hard       |
| 103 | lion-geese-corn            | 5     | 2     | 2             | 7            | 14             | 2            | 18        | 59%          | 85           | 8.4   | Hard       |
| 104 | dog-chain                  | 6     | 2     | 2             | 7            | 44             | 1            | 54        | 50%          | 236          | 8.9   | Hard       |
| 105 | dog-cat-mouse              | 5     | 1     | 1             | 11           | 4              | 1            | 32        | 43%          | 243          | 8.9   | Hard       |
| 106 | lion-corn-mice             | 6     | 3     | 3             | 5            | 6              | 2            | 34        | 54%          | 125          | 9.0   | Very hard  |
| 107 | hens-and-elephant          | 5     | 2     | 2             | 7            | 8              | 2            | 24        | 40%          | 130          | 9.0   | Very hard  |
| 108 | geese-and-owl              | 4     | 1     | 1             | 11           | 2              | 2            | 16        | 30%          | 136          | 9.1   | Very hard  |
| 109 | double-chick               | 6     | 2     | 2             | 7            | 2              | 2            | 32        | 55%          | 176          | 9.5   | Very hard  |
| 110 | lion-skunk-corn            | 5     | 2     | 2             | 7            | 8              | 2            | 22        | 49%          | 124          | 9.0   | Very hard  |
| 111 | cats-and-hen               | 7     | 3     | 3             | 5            | 4              | 2            | 36        | 52%          | 139          | 9.1   | Very hard  |
| 112 | skunk-three-cats           | 6     | 2     | 2             | 9            | 4              | 2            | 24        | 48%          | 149          | 9.2   | Very hard  |
| 113 | dog-three-cats             | 6     | 2     | 2             | 7            | 2              | 2            | 28        | 55%          | 149          | 9.2   | Very hard  |
| 114 | lion-sheep-owl             | 6     | 3     | 3             | 5            | 14             | 3            | 24        | 59%          | 84           | 9.4   | Very hard  |
| 115 | farm                       | 5     | 2     | 2             | 7            | 40             | 2            | 26        | 49%          | 164          | 9.4   | Very hard  |
| 116 | geese-corn-cow             | 7     | 2     | 2             | 9            | 172            | 1            | 84        | 49%          | 351          | 9.5   | Very hard  |
| 117 | two-chains                 | 6     | 2     | 2             | 7            | 9              | 2            | 32        | 49%          | 200          | 9.6   | Very hard  |
| 118 | dogs-and-cats              | 6     | 2     | 2             | 7            | 2              | 2            | 34        | 47%          | 230          | 9.8   | Very hard  |
| 119 | dog-two-mice               | 6     | 2     | 2             | 7            | 6              | 2            | 40        | 56%          | 244          | 9.9   | Very hard  |
| 120 | lion-dog-cat               | 5     | 2     | 2             | 7            | 8              | 3            | 22        | 65%          | 125          | 10.0  | Very hard  |
| 121 | finale                     | 7     | 2     | 2             | 11           | 12             | 2            | 36        | 51%          | 251          | 10.0  | Very hard  |
| 122 | three-cats-chick           | 4     | 2     | 2             | 7            | 1              | 4            | 10        | 35%          | 63           | 10.0  | Very hard  |
| 123 | skunk-farm                 | 6     | 2     | 2             | 9            | 96             | 2            | 40        | 54%          | 239          | 9.9   | Very hard  |
| 124 | lion-dog-mice-cheese       | 6     | 3     | 3             | 5            | 4              | 3            | 24        | 71%          | 143          | 10.2  | Very hard  |
| 125 | elephant-cow-skunk         | 6     | 2     | 2             | 9            | 4              | 2            | 48        | 49%          | 295          | 10.2  | Very hard  |
| 126 | cats-skunk-owl             | 6     | 2     | 2             | 9            | 2              | 2            | 32        | 52%          | 310          | 10.3  | Very hard  |
| 127 | chick-mouse-cow            | 8     | 2     | 2             | 9            | 8              | 1            | 168       | 53%          | 740          | 10.5  | Very hard  |
| 128 | mice-chicks-cow            | 7     | 2     | 2             | 9            | 10             | 2            | 56        | 61%          | 334          | 10.4  | Very hard  |
| 129 | lion-mice-chick            | 5     | 2     | 2             | 9            | 8              | 3            | 22        | 48%          | 133          | 10.1  | Very hard  |
| 130 | farm-dog                   | 6     | 2     | 2             | 7            | 12             | 2            | 52        | 50%          | 406          | 10.7  | Very hard  |
| 131 | two-dogs-cow               | 7     | 2     | 2             | 9            | 2              | 2            | 60        | 59%          | 483          | 10.9  | Very hard  |
| 132 | chick-and-mice             | 8     | 2     | 2             | 9            | 12             | 2            | 112       | 62%          | 764          | 11.6  | Very hard  |
| 133 | lion-big-loop              | 7     | 3     | 3             | 7            | 8              | 3            | 38        | 71%          | 274          | 11.1  | Very hard  |
| 134 | chicks-and-cheese          | 7     | 2     | 2             | 9            | 4              | 3            | 38        | 58%          | 261          | 11.0  | Very hard  |
| 135 | two-cats-cow               | 7     | 2     | 2             | 9            | 8              | 2            | 80        | 57%          | 555          | 11.1  | Very hard  |
| 136 | farm-chicks-cheese         | 8     | 2     | 2             | 9            | 30             | 2            | 96        | 53%          | 640          | 11.3  | Very hard  |
| 137 | roosters-and-elephant      | 6     | 3     | 3             | 7            | 80             | 4            | 30        | 62%          | 192          | 11.6  | Very hard  |
| 138 | dog-skunk-owl              | 7     | 2     | 2             | 9            | 4              | 2            | 94        | 64%          | 770          | 11.6  | Very hard  |
| 139 | geese-chain-cow            | 8     | 2     | 2             | 11           | 592            | 2            | 112       | 58%          | 805          | 11.7  | Very hard  |
| 140 | geese-and-hens             | 8     | 3     | 3             | 7            | 44             | 3            | 60        | 71%          | 439          | 11.8  | Very hard  |
| 141 | skunk-two-chains           | 8     | 3     | 3             | 7            | 16             | 3            | 64        | 69%          | 445          | 11.8  | Very hard  |
| 142 | hens-cats-chicks           | 8     | 3     | 3             | 7            | 86             | 3            | 64        | 66%          | 521          | 12.0  | Very hard  |
| 143 | hens-dog-chick-cow         | 8     | 2     | 2             | 11           | 756            | 2            | 160       | 57%          | 1178         | 12.2  | Very hard  |
| 144 | farm-wolves-cow            | 8     | 2     | 2             | 11           | 674            | 2            | 148       | 57%          | 1247         | 12.3  | Very hard  |
| 145 | farm-cats-cow              | 8     | 2     | 2             | 11           | 448            | 2            | 160       | 57%          | 1273         | 12.3  | Very hard  |
| 146 | elephant-cats-cheeses      | 7     | 2     | 2             | 11           | 8              | 4            | 52        | 69%          | 349          | 12.4  | Very hard  |
| 147 | dog-mouse-cheeses          | 8     | 2     | 2             | 9            | 4              | 2            | 148       | 61%          | 1410         | 12.5  | Very hard  |
| 148 | farm-chick-cow             | 8     | 2     | 2             | 11           | 110            | 3            | 112       | 64%          | 709          | 12.5  | Very hard  |
| 149 | dog-two-cats-mice          | 8     | 3     | 3             | 7            | 54             | 3            | 80        | 68%          | 742          | 12.5  | Very hard  |
| 150 | hens-dog-mice              | 8     | 3     | 3             | 7            | 162            | 3            | 80        | 67%          | 783          | 12.6  | Very hard  |
| 151 | roosters-and-owl           | 7     | 3     | 3             | 7            | 16             | 4            | 56        | 69%          | 436          | 12.8  | Very hard  |
| 152 | farm-two-dogs              | 8     | 3     | 3             | 7            | 110            | 3            | 88        | 63%          | 954          | 12.9  | Very hard  |
| 153 | two-hens-two-wolves        | 8     | 2     | 2             | 11           | 274            | 3            | 120       | 61%          | 955          | 12.9  | Very hard  |
| 154 | roosters-cats-chick        | 8     | 3     | 3             | 7            | 6              | 4            | 64        | 71%          | 485          | 12.9  | Very hard  |
| 155 | roosters-three-chicks      | 7     | 2     | 2             | 11           | 4              | 5            | 32        | 59%          | 278          | 13.1  | Very hard  |
| 156 | roosters-two-sheep         | 7     | 2     | 2             | 11           | 32             | 5            | 44        | 72%          | 308          | 13.3  | Very hard  |
| 157 | roosters-farm              | 8     | 3     | 3             | 7            | 36             | 4            | 80        | 71%          | 722          | 13.5  | Very hard  |
| 158 | roosters-wolves-cow        | 8     | 3     | 3             | 9            | 40             | 5            | 56        | 79%          | 401          | 13.6  | Very hard  |
| 159 | roosters-hens-cow          | 8     | 3     | 3             | 9            | 64             | 5            | 64        | 75%          | 430          | 13.7  | Very hard  |
| 160 | roosters-guard-dog         | 7     | 2     | 2             | 11           | 192            | 5            | 68        | 69%          | 473          | 13.9  | Very hard  |

- **Smallest boat:** the fewest seats that would still solve it. More seats than that make a level easier.
- **Best solutions:** the different ways to solve it in the fewest trips.
- **Brought back:** the fewest items a best solution takes back to the start shore.
- **Positions:** the different safe positions that can be reached.
- **Losing trips:** the share of all possible trips, from all those positions, that lose the level.
- **Random trips:** the average number of trips for a player who picks any safe trip at random.
- **Score:** log2(random trips) + brought back. Under 5 is easy, under 7 medium, under 9 hard.

Items that can swap places without changing the puzzle count as the same.

## Score by level

```mermaid
xychart-beta
  x-axis "Level" 1 --> 160
  y-axis "Score" 0 --> 14
  line [1.6, 3.2, 3.6, 3.3, 3.5, 3.3, 3.6, 3.3, 3.7, 3.5, 3.7, 3.7, 3.5, 3.8, 4.2, 3.4, 4.3, 3.6, 4.5, 4.4, 4.6, 4.7, 4.9, 4.7, 4.3, 4.8, 4.8, 4.9, 4.9, 5.1, 5.1, 5.2, 4.6, 5.2, 5.3, 5.4, 5.4, 5.4, 5.6, 5.5, 5.6, 5.7, 5.6, 5.8, 5.9, 5.9, 5.9, 6.0, 5.6, 6.2, 5.6, 6.2, 6.2, 6.3, 6.2, 6.4, 6.1, 6.5, 6.6, 6.5, 6.6, 6.7, 6.7, 6.8, 6.8, 6.8, 7.0, 6.9, 7.0, 7.1, 6.9, 7.2, 7.1, 6.9, 7.2, 7.0, 7.1, 7.6, 7.2, 7.5, 7.5, 7.5, 7.6, 7.7, 7.8, 8.3, 7.5, 7.9, 7.9, 8.1, 8.3, 7.7, 8.5, 8.5, 7.9, 8.5, 8.3, 8.5, 8.6, 8.4, 8.6, 8.6, 8.4, 8.9, 8.9, 9.0, 9.0, 9.1, 9.5, 9.0, 9.1, 9.2, 9.2, 9.4, 9.4, 9.5, 9.6, 9.8, 9.9, 10.0, 10.0, 10.0, 9.9, 10.2, 10.2, 10.3, 10.5, 10.4, 10.1, 10.7, 10.9, 11.6, 11.1, 11.0, 11.1, 11.3, 11.6, 11.6, 11.7, 11.8, 11.8, 12.0, 12.2, 12.3, 12.3, 12.4, 12.5, 12.5, 12.5, 12.6, 12.8, 12.9, 12.9, 12.9, 13.1, 13.3, 13.5, 13.6, 13.7, 13.9]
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
- **Same shape as:** 61 (classic)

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
- **Same shape as:** 34 (wolves-sheep-cow)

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
- **Same shape as:** 45 (second-seat), 101 (double-classic)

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
- **Same shape as:** 59 (hens-cats-owl)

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

### 19. lion-and-wolves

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

### 20. chick-in-a-crowd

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

### 21. two-cats-chick

- **Items:** 2 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** 122 (three-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat

### 22. lion-classic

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

### 23. corn-hen-cat-chick

- **Items:** corn, hen, cat, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 77 (hen-and-chicks)

A best solution:

1. Over: hen, chick
2. Back: nobody
3. Over: corn, cat

### 24. chick-and-dog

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

### 25. lion-cat-chick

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

### 26. first-skunk

- **Items:** wolf, sheep, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep
- **Never with an animal beside it:** skunk
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** 38 (classic-cow), 121 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: wolf

### 27. dog-cat-chick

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

### 28. fox-and-hen

- **Items:** fox, hen, corn, sheep
- **Seats:** 2
- **Pairs:** fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** 75 (wolves-and-hen)

A best solution:

1. Over: hen, sheep
2. Back: nobody
3. Over: fox, corn

### 29. lion-and-elephant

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

### 30. dog-cow-chick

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

### 31. bystander

- **Items:** wolf, sheep, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf

### 32. skunk-and-dog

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

### 33. lion-wolves-owl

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

### 34. wolves-sheep-cow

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

### 35. guard-dog

- **Items:** wolf, sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (5.3)
- **Same puzzle as:** none
- **Same shape as:** 69 (two-wolves-dog)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: dog
4. Back: nobody
5. Over: wolf

### 36. chain-cow-chick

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

### 37. lion-cat-chicks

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

### 38. classic-cow

- **Items:** wolf, sheep, corn, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** 26 (first-skunk), 121 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, corn

### 39. wolves-and-owl

- **Items:** 2 wolf, 2 sheep, owl
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never left with two other animals:** owl
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, owl
2. Back: owl
3. Over: 2 wolf, owl

### 40. lion-two-cows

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

### 41. skunk-and-chick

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

### 42. sheep-and-hens

- **Items:** 2 sheep, corn, 2 hen
- **Seats:** 3
- **Pairs:** sheep eats corn, hen eats corn
- **Difficulty:** Medium (5.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, corn
2. Back: corn
3. Over: 2 hen, corn

### 43. lion-mouse-cheese-elephant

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

### 44. mouse-cheese-elephant

- **Items:** mouse, cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Medium (5.8)
- **Same puzzle as:** none
- **Same shape as:** 94 (elephant-two-cheeses)

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: elephant
4. Back: mouse
5. Over: mouse, cheese

### 45. second-seat

- **Items:** wolf, sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 101 (double-classic)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf, corn
4. Back: sheep
5. Over: corn, sheep

### 46. cat-cow-chick

- **Items:** cat, cow, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** 76 (skunk-cat-cow), 112 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: cat
5. Over: cat, chick

### 47. lion-loop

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

### 48. chicks-and-cows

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

### 49. skunk-cheese-cow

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

### 50. dog-and-cheese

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

### 51. lion-chick-skunk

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

### 52. cat-in-the-middle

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

### 53. skunk-fox-dog-cats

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

### 54. hens-corn-chick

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

### 55. lion-guard-dog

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

### 56. third-seat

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

### 57. geese-and-skunk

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

### 58. classic-dog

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

### 59. hens-cats-owl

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

### 60. lion-and-geese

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

### 61. classic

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

### 62. hen-and-cheeses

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

### 63. dog-cat-elephant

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

### 64. lion-wolf-elephant-owl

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

### 65. skunk-wolves-fox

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

### 66. chain-cow

- **Items:** dog, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** 131 (two-dogs-cow)

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 67. geese-one-seat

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

### 68. lion-dog-elephant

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

### 69. two-wolves-dog

- **Items:** 2 wolf, 2 sheep, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** 35 (guard-dog)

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

### 70. wolf-mouse-chick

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

### 71. lion-and-roosters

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

### 72. farm-dog-chick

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

### 73. two-chains-cow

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

### 74. lion-cat-cow-chick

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

### 75. wolves-and-hen

- **Items:** 2 wolf, sheep, corn, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** 28 (fox-and-hen)

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: 2 wolf
4. Back: sheep
5. Over: sheep, corn

### 76. skunk-cat-cow

- **Items:** cat, cow, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** 46 (cat-cow-chick), 112 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: cat
7. Over: cat, chick

### 77. hen-and-chicks

- **Items:** corn, hen, cat, 2 chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** 23 (corn-hen-cat-chick)

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: corn, cat

### 78. lion-skunk-elephant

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

### 79. skunk-wolves-corn

- **Items:** 2 wolf, sheep, 2 corn, skunk
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: 2 corn, skunk
4. Back: sheep
5. Over: 2 wolf, sheep

### 80. dog-and-mouse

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

### 81. hen-and-roosters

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

### 82. hen-dog-three-chicks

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

### 83. hen-cat-mouse-chick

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

### 84. fox-cats-geese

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

### 85. skunk-farm-geese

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

### 86. two-hens-chick-cow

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

### 87. classic-cat-owl

- **Items:** wolf, sheep, corn, cat, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, owl
2. Back: nobody
3. Over: corn, cat
4. Back: sheep
5. Over: wolf, sheep

### 88. lion-and-owl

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

### 89. skunk-two-dogs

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

### 90. dog-and-cat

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

### 91. two-chicks-farm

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

### 92. lion-sheep-hens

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

### 93. roosters-dog-cow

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

### 94. elephant-two-cheeses

- **Items:** 2 mouse, 2 cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Hard (8.5)
- **Same puzzle as:** none
- **Same shape as:** 44 (mouse-cheese-elephant)

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: elephant
4. Back: 2 mouse
5. Over: 2 cheese
6. Back: nobody
7. Over: 2 mouse

### 95. lion-two-mice-elephant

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

### 96. dog-cat-chick-cow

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

### 97. lion-cats-cheese-elephant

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

### 98. fox-cat-geese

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

### 99. corn-hens-owl-two-seats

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

### 100. lion-dog-chain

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

### 101. double-classic

- **Items:** 2 wolf, 2 sheep, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Hard (8.6)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 45 (second-seat)

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf
4. Back: 2 sheep
5. Over: 2 corn
6. Back: nobody
7. Over: 2 sheep

### 102. fox-cat-cow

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

### 103. lion-geese-corn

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

### 104. dog-chain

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

### 105. dog-cat-mouse

- **Items:** wolf, sheep, dog, cat, mouse
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse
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

### 106. lion-corn-mice

- **Items:** sheep, corn, 2 mouse, elephant, lion
- **Seats:** 3
- **Pairs:** sheep eats corn, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, 2 mouse
2. Back: nobody
3. Over: elephant, lion
4. Back: 2 mouse
5. Over: sheep, 2 mouse

### 107. hens-and-elephant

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

### 108. geese-and-owl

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

### 109. double-chick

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

### 110. lion-skunk-corn

- **Items:** sheep, 2 corn, skunk, lion
- **Seats:** 2
- **Pairs:** sheep eats corn
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, lion
2. Back: lion
3. Over: skunk
4. Back: nobody
5. Over: 2 corn
6. Back: sheep
7. Over: sheep, lion

### 111. cats-and-hen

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

### 112. skunk-three-cats

- **Items:** 3 cat, 2 chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (9.2)
- **Same puzzle as:** none
- **Same shape as:** 46 (cat-cow-chick), 76 (skunk-cat-cow)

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

### 113. dog-three-cats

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

### 114. lion-sheep-owl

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

### 115. farm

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

### 116. geese-corn-cow

- **Items:** corn, fox, mouse, cheese, cow, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, mouse eats cheese
- **Difficulty:** Very hard (9.5)
- **Same puzzle as:** none
- **Same shape as:** 139 (geese-chain-cow)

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

### 117. two-chains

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

### 118. dogs-and-cats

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

### 119. dog-two-mice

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

### 120. lion-dog-cat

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

### 121. finale

- **Items:** 2 wolf, 2 sheep, corn, 2 cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 26 (first-skunk), 38 (classic-cow)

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

### 122. three-cats-chick

- **Items:** 3 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (10.0)
- **Same puzzle as:** none
- **Same shape as:** 21 (two-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat
4. Back: cat, chick
5. Over: 2 cat
6. Back: cat
7. Over: cat, chick

### 123. skunk-farm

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

### 124. lion-dog-mice-cheese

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

### 125. elephant-cow-skunk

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

### 126. cats-skunk-owl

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

### 127. chick-mouse-cow

- **Items:** 2 wolf, sheep, corn, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, mouse eats cheese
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
7. Over: wolf, corn
8. Back: nobody
9. Over: sheep, mouse

### 128. mice-chicks-cow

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

### 129. lion-mice-chick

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

### 130. farm-dog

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

### 131. two-dogs-cow

- **Items:** 2 dog, cat, mouse, 2 cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.9)
- **Same puzzle as:** none
- **Same shape as:** 66 (chain-cow)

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

### 132. chick-and-mice

- **Items:** 2 wolf, sheep, corn, 2 mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: mouse, chick
4. Back: cheese
5. Over: corn, mouse
6. Back: sheep
7. Over: 2 wolf
8. Back: nobody
9. Over: sheep, cheese

### 133. lion-big-loop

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

### 134. chicks-and-cheese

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

### 135. two-cats-cow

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

### 136. farm-chicks-cheese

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

### 137. roosters-and-elephant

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

### 138. dog-skunk-owl

- **Items:** wolf, sheep, hen, dog, cat, skunk, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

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

### 139. geese-chain-cow

- **Items:** corn, fox, cat, mouse, cheese, cow, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (11.7)
- **Same puzzle as:** none
- **Same shape as:** 116 (geese-corn-cow)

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

### 140. geese-and-hens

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

### 141. skunk-two-chains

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

### 142. hens-cats-chicks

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

### 143. hens-dog-chick-cow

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

### 144. farm-wolves-cow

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

### 145. farm-cats-cow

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

### 146. elephant-cats-cheeses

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

### 147. dog-mouse-cheeses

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

### 148. farm-chick-cow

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

### 149. dog-two-cats-mice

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

### 150. hens-dog-mice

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

### 151. roosters-and-owl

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

### 152. farm-two-dogs

- **Items:** wolf, sheep, corn, hen, 2 dog, 2 cat
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog chases cat
- **Difficulty:** Very hard (12.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, 2 cat
2. Back: nobody
3. Over: hen, dog
4. Back: corn, 2 cat
5. Over: wolf, sheep, dog
6. Back: nobody
7. Over: corn, 2 cat

### 153. two-hens-two-wolves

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

### 154. roosters-cats-chick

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

### 155. roosters-three-chicks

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

### 156. roosters-two-sheep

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

### 157. roosters-farm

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

### 158. roosters-wolves-cow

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

### 159. roosters-hens-cow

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

### 160. roosters-guard-dog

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
