<!-- Generated from LEVELS in src/features/river-crossing/engine/levels.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

| #   | Level                       | Items | Seats | Smallest boat | Fewest trips | Best solutions | Brought back | Empty trips | Positions | Losing trips | Choice | Forced | Score | Difficulty |
| --- | --------------------------- | ----- | ----- | ------------- | ------------ | -------------- | ------------ | ----------- | --------- | ------------ | ------ | ------ | ----- | ---------- |
| 1   | first-trip                  | 1     | 1     | 1             | 1            | 1              | 0            | 0           | 3         | 0%           | 1.0    | 0%     | 1.0   | Easy       |
| 2   | two-trips                   | 2     | 1     | 1             | 3            | 2              | 0            | 0           | 6         | 9%           | 0.0    | 67%    | 1.5   | Easy       |
| 3   | first-cow                   | 2     | 2     | 2             | 3            | 2              | 0            | 0           | 7         | 0%           | 0.6    | 67%    | 1.8   | Easy       |
| 4   | first-chick                 | 3     | 2     | 2             | 3            | 8              | 0            | 0           | 12        | 9%           | 0.8    | 17%    | 1.9   | Easy       |
| 5   | mouse-cheese-cow            | 3     | 3     | 2             | 3            | 10             | 0            | 0           | 12        | 10%          | 1.2    | 13%    | 2.1   | Easy       |
| 6   | cat-mouse-cheese            | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 8         | 17%          | 0.8    | 13%    | 1.9   | Easy       |
| 7   | dog-and-sheep               | 3     | 2     | 1             | 3            | 10             | 0            | 0           | 13        | 8%           | 1.4    | 13%    | 2.2   | Easy       |
| 8   | cat-mouse-chick             | 3     | 2     | 2             | 3            | 6              | 0            | 0           | 10        | 20%          | 0.7    | 22%    | 1.8   | Easy       |
| 9   | two-geese                   | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 9         | 13%          | 1.2    | 13%    | 2.1   | Easy       |
| 10  | two-cats-owl                | 3     | 2     | 1             | 3            | 7              | 0            | 0           | 10        | 4%           | 1.0    | 19%    | 2.0   | Easy       |
| 11  | hen-and-geese               | 4     | 3     | 2             | 3            | 19             | 0            | 0           | 16        | 21%          | 1.7    | 7%     | 2.3   | Easy       |
| 12  | two-roosters                | 3     | 2     | 1             | 3            | 5              | 0            | 0           | 8         | 17%          | 1.0    | 27%    | 2.0   | Easy       |
| 13  | chain-three-seats           | 4     | 3     | 2             | 3            | 26             | 0            | 0           | 16        | 29%          | 2.0    | 0%     | 2.5   | Easy       |
| 14  | two-mice-elephant           | 3     | 2     | 2             | 3            | 2              | 0            | 0           | 8         | 20%          | 1.0    | 33%    | 2.0   | Easy       |
| 15  | lion-and-wolves             | 4     | 3     | 2             | 3            | 11             | 1            | 0           | 10        | 42%          | 1.5    | 0%     | 2.7   | Easy       |
| 16  | roosters-and-corn           | 3     | 2     | 2             | 3            | 3              | 1            | 0           | 6         | 37%          | 0.7    | 22%    | 2.3   | Easy       |
| 17  | corn-hens-owl               | 4     | 3     | 2             | 3            | 19             | 0            | 0           | 14        | 23%          | 1.7    | 0%     | 2.4   | Easy       |
| 18  | elephant-two-mice-cheese    | 4     | 3     | 2             | 3            | 4              | 0            | 0           | 12        | 34%          | 2.4    | 0%     | 2.7   | Easy       |
| 19  | sparrow-cat-cow             | 3     | 2     | 2             | 3            | 4              | 0            | 0           | 12        | 11%          | 2.0    | 17%    | 2.5   | Easy       |
| 20  | lion-cat-chick              | 3     | 2     | 2             | 3            | 4              | 1            | 0           | 8         | 35%          | 0.5    | 33%    | 2.3   | Easy       |
| 21  | two-cats-chick              | 3     | 2     | 2             | 3            | 2              | 1            | 0           | 8         | 22%          | 1.0    | 33%    | 2.5   | Easy       |
| 22  | trade-classic               | 3     | 1     | 1             | 3            | 1              | 0            | 0           | 6         | 31%          | 1.0    | 67%    | 2.0   | Easy       |
| 23  | chick-in-a-crowd            | 5     | 3     | 2             | 3            | 8              | 0            | 0           | 20        | 28%          | 2.8    | 0%     | 2.9   | Easy       |
| 24  | donkeys-and-corn            | 4     | 3     | 2             | 3            | 3              | 1            | 0           | 8         | 24%          | 1.3    | 22%    | 2.6   | Easy       |
| 25  | fox-and-mouse               | 4     | 3     | 2             | 3            | 32             | 0            | 0           | 18        | 21%          | 2.0    | 0%     | 2.5   | Easy       |
| 26  | lion-classic                | 4     | 3     | 2             | 3            | 20             | 1            | 0           | 14        | 39%          | 1.8    | 0%     | 2.9   | Easy       |
| 27  | first-budgie                | 3     | 1     | 1             | 3            | 1              | 0            | 0           | 10        | 15%          | 2.6    | 33%    | 2.8   | Easy       |
| 28  | corn-hen-cat-chick          | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 18        | 25%          | 3.2    | 0%     | 3.1   | Easy       |
| 29  | lion-wolves-owl             | 4     | 3     | 2             | 3            | 15             | 1            | 0           | 12        | 33%          | 1.7    | 0%     | 2.8   | Easy       |
| 30  | first-skunk                 | 3     | 2     | 1             | 5            | 8              | 0            | 0           | 12        | 12%          | 1.5    | 20%    | 3.3   | Easy       |
| 31  | six-budgies-two-cats        | 8     | 2     | 2             | 3            | 5              | 0            | 1           | 16        | 0%           | 3.1    | 0%     | 3.1   | Easy       |
| 32  | donkey-and-hen              | 3     | 2     | 2             | 3            | 2              | 1            | 0           | 10        | 22%          | 1.6    | 33%    | 2.8   | Easy       |
| 33  | chick-and-dog               | 5     | 3     | 2             | 3            | 22             | 0            | 0           | 44        | 17%          | 3.9    | 0%     | 3.4   | Easy       |
| 34  | sparrow-cow-lion            | 4     | 3     | 2             | 3            | 12             | 1            | 0           | 14        | 40%          | 2.2    | 0%     | 3.1   | Easy       |
| 35  | dog-cat-chick               | 5     | 3     | 2             | 3            | 16             | 0            | 0           | 34        | 28%          | 3.9    | 0%     | 3.4   | Easy       |
| 36  | fox-and-hen                 | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 16        | 33%          | 3.8    | 0%     | 3.4   | Easy       |
| 37  | lion-chick-skunk            | 3     | 3     | 2             | 5            | 2              | 1            | 0           | 10        | 25%          | 0.0    | 80%    | 3.0   | Easy       |
| 38  | raccoon-and-cow             | 4     | 3     | 2             | 3            | 4              | 0            | 0           | 19        | 13%          | 3.6    | 0%     | 3.3   | Easy       |
| 39  | lion-and-elephant           | 3     | 2     | 2             | 5            | 8              | 0            | 0           | 13        | 9%           | 1.9    | 20%    | 3.5   | Easy       |
| 40  | trade-skunk-and-chick       | 3     | 2     | 2             | 5            | 2              | 1            | 0           | 11        | 23%          | 0.6    | 80%    | 3.3   | Easy       |
| 41  | home-hen-and-chick          | 3     | 2     | 2             | 3            | 1              | 1            | 0           | 15        | 0%           | 3.0    | 0%     | 3.5   | Easy       |
| 42  | bystander                   | 3     | 1     | 1             | 5            | 2              | 0            | 0           | 12        | 13%          | 2.0    | 40%    | 3.5   | Easy       |
| 43  | trade-chain                 | 4     | 1     | 1             | 5            | 2              | 0            | 1           | 14        | 45%          | 2.0    | 40%    | 3.5   | Easy       |
| 44  | lion-two-cows               | 3     | 3     | 2             | 3            | 1              | 1            | 0           | 8         | 20%          | 3.0    | 0%     | 3.5   | Easy       |
| 45  | cat-cow-chick               | 3     | 2     | 2             | 5            | 2              | 1            | 0           | 12        | 15%          | 1.0    | 60%    | 3.5   | Easy       |
| 46  | home-corn-and-donkeys       | 3     | 2     | 2             | 5            | 1              | 2            | 1           | 6         | 25%          | 0.0    | 100%   | 3.5   | Easy       |
| 47  | trade-cat-and-chicks        | 4     | 2     | 2             | 3            | 1              | 1            | 0           | 10        | 31%          | 3.0    | 0%     | 3.5   | Easy       |
| 48  | mouse-cheese-elephant       | 3     | 2     | 2             | 5            | 4              | 1            | 0           | 10        | 24%          | 1.3    | 30%    | 3.6   | Easy       |
| 49  | trade-donkey-and-cow        | 3     | 2     | 2             | 4            | 1              | 1            | 0           | 12        | 23%          | 2.0    | 50%    | 3.5   | Easy       |
| 50  | raccoon-hen-lion            | 4     | 2     | 1             | 3            | 2              | 0            | 0           | 18        | 28%          | 4.2    | 0%     | 3.6   | Easy       |
| 51  | sparrow-skunk-corn          | 4     | 2     | 2             | 3            | 2              | 0            | 0           | 24        | 14%          | 4.5    | 0%     | 3.7   | Easy       |
| 52  | wolves-sheep-cow            | 5     | 3     | 2             | 5            | 32             | 0            | 0           | 20        | 33%          | 3.5    | 0%     | 4.2   | Easy       |
| 53  | second-seat                 | 4     | 2     | 2             | 5            | 5              | 1            | 0           | 10        | 27%          | 1.8    | 8%     | 3.9   | Easy       |
| 54  | kangaroo-mouse-elephant     | 4     | 2     | 2             | 5            | 18             | 0            | 0           | 25        | 17%          | 2.7    | 24%    | 3.9   | Easy       |
| 55  | wolves-and-owl              | 5     | 3     | 3             | 3            | 6              | 1            | 0           | 16        | 41%          | 3.1    | 0%     | 3.5   | Easy       |
| 56  | lion-mouse-cheese-elephant  | 4     | 3     | 2             | 3            | 2              | 1            | 0           | 18        | 32%          | 4.3    | 0%     | 4.2   | Easy       |
| 57  | dog-cow-chick               | 5     | 3     | 2             | 3            | 6              | 0            | 0           | 55        | 8%           | 5.4    | 0%     | 4.2   | Easy       |
| 58  | classic-cow                 | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 16        | 22%          | 3.6    | 10%    | 4.3   | Easy       |
| 59  | classic                     | 3     | 1     | 1             | 7            | 1              | 1            | 0           | 8         | 24%          | 0.0    | 100%   | 4.0   | Easy       |
| 60  | lion-loop                   | 4     | 3     | 3             | 5            | 40             | 1            | 0           | 16        | 38%          | 2.5    | 4%     | 4.2   | Easy       |
| 61  | kangaroo-and-hens           | 5     | 2     | 1             | 5            | 18             | 0            | 0           | 22        | 24%          | 3.1    | 4%     | 4.1   | Easy       |
| 62  | sheep-and-hens              | 5     | 3     | 2             | 3            | 1              | 1            | 0           | 12        | 30%          | 4.8    | 0%     | 4.4   | Easy       |
| 63  | home-cat-and-budgies        | 4     | 1     | 1             | 5            | 4              | 1            | 2           | 10        | 0%           | 1.5    | 30%    | 3.8   | Easy       |
| 64  | hens-corn-chick             | 4     | 2     | 2             | 5            | 8              | 1            | 0           | 16        | 20%          | 3.2    | 10%    | 4.6   | Easy       |
| 65  | donkeys-and-roosters        | 5     | 3     | 2             | 3            | 1              | 1            | 0           | 14        | 44%          | 4.8    | 0%     | 4.4   | Easy       |
| 66  | trade-budgie-and-hens       | 5     | 1     | 1             | 5            | 1              | 0            | 1           | 12        | 44%          | 4.2    | 40%    | 4.6   | Easy       |
| 67  | lion-guard-dog              | 4     | 2     | 2             | 5            | 14             | 1            | 0           | 16        | 39%          | 3.0    | 6%     | 4.5   | Easy       |
| 68  | skunk-and-chick             | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 20        | 25%          | 4.0    | 10%    | 4.5   | Easy       |
| 69  | trade-dog-and-cat           | 4     | 1     | 1             | 6            | 4              | 0            | 1           | 18        | 29%          | 3.0    | 17%    | 4.5   | Easy       |
| 70  | lion-cat-chicks             | 5     | 3     | 3             | 5            | 42             | 0            | 0           | 26        | 36%          | 4.0    | 10%    | 4.5   | Easy       |
| 71  | sparrow-elephant-corn       | 5     | 2     | 2             | 5            | 12             | 0            | 0           | 30        | 29%          | 4.6    | 0%     | 4.8   | Easy       |
| 72  | trade-six-mice              | 8     | 3     | 3             | 4            | 1              | 0            | 1           | 18        | 61%          | 5.2    | 0%     | 4.6   | Easy       |
| 73  | home-corn-and-budgies       | 7     | 3     | 3             | 3            | 4              | 2            | 1           | 20        | 30%          | 4.1    | 0%     | 4.6   | Easy       |
| 74  | lion-and-roosters           | 5     | 3     | 3             | 5            | 24             | 2            | 0           | 14        | 57%          | 2.2    | 8%     | 4.6   | Easy       |
| 75  | geese-one-seat              | 3     | 1     | 1             | 7            | 1              | 1            | 0           | 9         | 17%          | 1.0    | 86%    | 4.5   | Easy       |
| 76  | trade-raccoon-and-elephant  | 4     | 2     | 2             | 4            | 1              | 0            | 1           | 22        | 21%          | 5.9    | 25%    | 5.0   | Medium     |
| 77  | home-mice-and-elephant      | 4     | 2     | 2             | 5            | 2              | 1            | 1           | 16        | 22%          | 3.6    | 20%    | 4.8   | Easy       |
| 78  | lion-cat-cow-chick          | 4     | 3     | 3             | 5            | 24             | 2            | 0           | 14        | 42%          | 2.3    | 7%     | 4.6   | Easy       |
| 79  | cat-in-the-middle           | 5     | 2     | 2             | 5            | 12             | 0            | 0           | 32        | 37%          | 4.8    | 0%     | 4.9   | Easy       |
| 80  | budgie-dog-two-corn         | 4     | 2     | 1             | 3            | 1              | 1            | 0           | 14        | 16%          | 5.8    | 0%     | 4.9   | Easy       |
| 81  | sparrow-elephant-lion       | 4     | 2     | 2             | 5            | 12             | 1            | 0           | 20        | 29%          | 3.9    | 7%     | 4.9   | Easy       |
| 82  | skunk-cheese-cow            | 4     | 2     | 2             | 5            | 4              | 0            | 0           | 24        | 15%          | 5.0    | 10%    | 5.0   | Medium     |
| 83  | skunk-cat-cow               | 4     | 2     | 2             | 7            | 2              | 1            | 0           | 18        | 18%          | 2.0    | 57%    | 5.0   | Medium     |
| 84  | kangaroo-fox-hen-skunk      | 5     | 3     | 1             | 3            | 2              | 0            | 0           | 51        | 15%          | 7.0    | 0%     | 5.0   | Medium     |
| 85  | budgie-and-corn             | 3     | 1     | 1             | 5            | 1              | 1            | 0           | 10        | 12%          | 4.6    | 20%    | 5.3   | Medium     |
| 86  | hen-and-roosters            | 4     | 2     | 2             | 5            | 3              | 2            | 0           | 10        | 50%          | 3.1    | 20%    | 5.1   | Medium     |
| 87  | kangaroo-cat-two-mice       | 4     | 1     | 1             | 7            | 2              | 0            | 0           | 18        | 21%          | 3.0    | 43%    | 5.0   | Medium     |
| 88  | donkey-fox-geese            | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 24        | 43%          | 4.2    | 20%    | 5.1   | Medium     |
| 89  | trade-budgie-and-wolf       | 5     | 1     | 1             | 5            | 1              | 1            | 0           | 24        | 23%          | 4.8    | 40%    | 5.4   | Medium     |
| 90  | trade-lion-cats-chick       | 5     | 2     | 2             | 5            | 2              | 2            | 0           | 20        | 62%          | 4.6    | 0%     | 5.8   | Medium     |
| 91  | sparrow-lion-two-seats      | 4     | 2     | 2             | 5            | 4              | 2            | 0           | 14        | 48%          | 3.3    | 0%     | 5.2   | Medium     |
| 92  | dog-cat-elephant            | 4     | 2     | 2             | 5            | 2              | 1            | 0           | 16        | 38%          | 4.6    | 0%     | 5.3   | Medium     |
| 93  | dog-and-cheese              | 4     | 1     | 1             | 7            | 8              | 0            | 0           | 27        | 11%          | 3.8    | 29%    | 5.4   | Medium     |
| 94  | chicks-and-cows             | 6     | 3     | 2             | 5            | 38             | 0            | 0           | 54        | 12%          | 6.0    | 0%     | 5.5   | Medium     |
| 95  | trade-owl-and-geese         | 4     | 1     | 1             | 8            | 2              | 1            | 1           | 14        | 31%          | 2.0    | 63%    | 5.5   | Medium     |
| 96  | hen-and-chicks              | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 24        | 35%          | 5.0    | 0%     | 5.5   | Medium     |
| 97  | lion-wolf-elephant-owl      | 4     | 2     | 2             | 5            | 4              | 1            | 0           | 20        | 26%          | 5.1    | 0%     | 5.5   | Medium     |
| 98  | classic-dog                 | 4     | 1     | 1             | 7            | 2              | 0            | 0           | 22        | 28%          | 4.6    | 29%    | 5.8   | Medium     |
| 99  | trade-raccoon-and-food      | 6     | 2     | 2             | 6            | 1              | 1            | 1           | 14        | 45%          | 4.0    | 33%    | 5.5   | Medium     |
| 100 | hens-cats-owl               | 5     | 2     | 1             | 5            | 2              | 1            | 0           | 14        | 18%          | 5.2    | 0%     | 5.6   | Medium     |
| 101 | trade-guard-dog             | 5     | 1     | 1             | 6            | 1              | 0            | 1           | 29        | 44%          | 5.2    | 33%    | 5.6   | Medium     |
| 102 | hen-and-cheeses             | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 20        | 31%          | 5.8    | 0%     | 5.9   | Medium     |
| 103 | sparrow-two-cats            | 5     | 3     | 2             | 3            | 1              | 1            | 0           | 24        | 20%          | 7.2    | 0%     | 5.6   | Medium     |
| 104 | lion-two-mice-elephant      | 4     | 2     | 2             | 7            | 4              | 2            | 0           | 12        | 41%          | 2.3    | 36%    | 5.6   | Medium     |
| 105 | wolf-mouse-chick            | 5     | 2     | 2             | 5            | 24             | 1            | 0           | 36        | 26%          | 5.1    | 0%     | 5.6   | Medium     |
| 106 | kangaroo-dogs-cats-chick    | 6     | 2     | 2             | 5            | 2              | 0            | 0           | 36        | 49%          | 6.6    | 0%     | 5.8   | Medium     |
| 107 | raccoon-and-hens            | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 26        | 38%          | 6.1    | 0%     | 6.0   | Medium     |
| 108 | lion-sheep-hens             | 6     | 3     | 2             | 5            | 4              | 2            | 0           | 16        | 53%          | 5.1    | 0%     | 6.1   | Medium     |
| 109 | lion-and-geese              | 5     | 2     | 2             | 7            | 28             | 0            | 0           | 31        | 31%          | 4.9    | 11%    | 5.9   | Medium     |
| 110 | skunk-fox-dog-cats          | 5     | 2     | 1             | 5            | 2              | 0            | 0           | 32        | 25%          | 7.2    | 0%     | 6.1   | Medium     |
| 111 | three-cats-chick            | 4     | 2     | 2             | 7            | 1              | 4            | 0           | 10        | 35%          | 2.0    | 71%    | 6.5   | Medium     |
| 112 | trade-wolf-and-dogs         | 8     | 1     | 1             | 7            | 4              | 1            | 0           | 16        | 33%          | 3.7    | 43%    | 5.8   | Medium     |
| 113 | sparrow-elephant-chick      | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 36        | 27%          | 6.9    | 0%     | 6.5   | Medium     |
| 114 | wolves-and-hen              | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 22        | 45%          | 6.2    | 0%     | 6.1   | Medium     |
| 115 | classic-cat-owl             | 5     | 2     | 2             | 5            | 8              | 1            | 0           | 34        | 34%          | 6.1    | 0%     | 6.1   | Medium     |
| 116 | four-raccoons               | 5     | 1     | 1             | 9            | 1              | 0            | 0           | 17        | 11%          | 3.6    | 67%    | 6.3   | Medium     |
| 117 | lion-geese-corn             | 5     | 2     | 2             | 7            | 14             | 2            | 0           | 18        | 59%          | 3.6    | 27%    | 6.3   | Medium     |
| 118 | chain-cow                   | 5     | 2     | 2             | 5            | 2              | 0            | 0           | 32        | 38%          | 7.8    | 0%     | 6.4   | Medium     |
| 119 | double-classic              | 6     | 2     | 2             | 7            | 1              | 2            | 0           | 14        | 53%          | 4.0    | 43%    | 6.5   | Medium     |
| 120 | skunk-wolves-corn           | 6     | 3     | 2             | 5            | 12             | 1            | 0           | 40        | 40%          | 6.2    | 3%     | 6.1   | Medium     |
| 121 | sparrow-elephant-mice       | 5     | 2     | 2             | 7            | 24             | 2            | 0           | 24        | 40%          | 4.4    | 20%    | 6.7   | Medium     |
| 122 | lion-dog-elephant           | 5     | 2     | 2             | 7            | 84             | 0            | 0           | 43        | 27%          | 5.9    | 7%     | 6.4   | Medium     |
| 123 | hen-cat-mouse-chick         | 5     | 2     | 2             | 5            | 4              | 1            | 0           | 30        | 39%          | 6.3    | 0%     | 6.2   | Medium     |
| 124 | corn-hens-owl-two-seats     | 5     | 2     | 2             | 7            | 14             | 2            | 0           | 18        | 44%          | 3.7    | 18%    | 6.4   | Medium     |
| 125 | dog-and-cat                 | 4     | 1     | 1             | 9            | 4              | 1            | 0           | 20        | 28%          | 3.0    | 44%    | 6.5   | Medium     |
| 126 | fox-hen-skunk-owl           | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 34        | 36%          | 6.9    | 0%     | 6.5   | Medium     |
| 127 | trade-four-roosters         | 6     | 3     | 3             | 5            | 1              | 4            | 0           | 12        | 72%          | 4.0    | 20%    | 6.5   | Medium     |
| 128 | lion-sheep-owl              | 6     | 3     | 3             | 5            | 14             | 3            | 0           | 24        | 59%          | 5.3    | 0%     | 6.6   | Medium     |
| 129 | skunk-farm-geese            | 6     | 2     | 2             | 7            | 48             | 1            | 0           | 48        | 45%          | 5.5    | 1%     | 6.8   | Medium     |
| 130 | lion-dog-chain              | 6     | 3     | 2             | 5            | 24             | 2            | 0           | 36        | 66%          | 6.2    | 0%     | 6.6   | Medium     |
| 131 | trade-roosters-and-corn     | 5     | 2     | 2             | 5            | 4              | 2            | 0           | 22        | 57%          | 5.3    | 10%    | 6.2   | Medium     |
| 132 | home-dog-and-cats           | 5     | 2     | 2             | 5            | 3              | 2            | 0           | 20        | 51%          | 5.9    | 7%     | 6.4   | Medium     |
| 133 | trade-donkey-lion-owl       | 5     | 2     | 2             | 7            | 2              | 3            | 0           | 21        | 61%          | 3.3    | 57%    | 6.7   | Medium     |
| 134 | trade-budgie-and-donkey     | 6     | 2     | 2             | 5            | 2              | 2            | 1           | 26        | 38%          | 5.9    | 20%    | 6.5   | Medium     |
| 135 | trade-kangaroo-and-roosters | 5     | 2     | 2             | 5            | 2              | 0            | 1           | 28        | 36%          | 8.2    | 0%     | 6.6   | Medium     |
| 136 | two-chains-cow              | 7     | 3     | 2             | 5            | 14             | 0            | 0           | 64        | 44%          | 8.5    | 0%     | 6.7   | Medium     |
| 137 | home-budgie-and-corn        | 4     | 1     | 1             | 7            | 1              | 2            | 0           | 14        | 23%          | 4.6    | 43%    | 6.8   | Medium     |
| 138 | elephant-two-cheeses        | 5     | 2     | 2             | 7            | 2              | 2            | 0           | 16        | 53%          | 4.2    | 43%    | 6.6   | Medium     |
| 139 | two-wolves-dog              | 5     | 1     | 1             | 9            | 2              | 0            | 0           | 25        | 22%          | 4.6    | 44%    | 6.8   | Medium     |
| 140 | sparrow-and-chicks          | 6     | 2     | 2             | 7            | 22             | 0            | 0           | 54        | 14%          | 6.7    | 5%     | 6.9   | Medium     |
| 141 | lion-skunk-corn             | 5     | 2     | 2             | 7            | 8              | 2            | 0           | 22        | 49%          | 4.7    | 14%    | 6.9   | Medium     |
| 142 | six-mice-cat                | 7     | 3     | 2             | 5            | 1              | 2            | 0           | 16        | 40%          | 6.8    | 0%     | 6.9   | Medium     |
| 143 | cats-and-hen                | 7     | 3     | 3             | 5            | 4              | 2            | 0           | 36        | 52%          | 6.8    | 0%     | 6.9   | Medium     |
| 144 | trade-sparrow-elephant      | 5     | 2     | 2             | 5            | 2              | 2            | 0           | 28        | 46%          | 7.2    | 0%     | 7.1   | Hard       |
| 145 | two-chicks-farm             | 8     | 3     | 3             | 5            | 10             | 0            | 0           | 72        | 62%          | 8.8    | 0%     | 6.9   | Medium     |
| 146 | lion-and-owl                | 5     | 2     | 2             | 7            | 22             | 1            | 0           | 32        | 38%          | 5.9    | 0%     | 7.0   | Hard       |
| 147 | hen-dog-three-chicks        | 6     | 2     | 2             | 7            | 20             | 1            | 0           | 36        | 39%          | 5.8    | 6%     | 6.9   | Medium     |
| 148 | trade-raccoon-and-fox       | 5     | 1     | 1             | 7            | 1              | 1            | 0           | 32        | 9%           | 6.0    | 14%    | 7.0   | Hard       |
| 149 | lion-three-sheep            | 6     | 3     | 3             | 5            | 2              | 3            | 0           | 18        | 70%          | 6.2    | 20%    | 7.1   | Hard       |
| 150 | trade-cat-and-mouse         | 5     | 2     | 2             | 7            | 4              | 2            | 0           | 26        | 46%          | 4.9    | 29%    | 7.0   | Hard       |
| 151 | geese-and-owl               | 4     | 1     | 1             | 11           | 2              | 2            | 0           | 16        | 30%          | 1.0    | 82%    | 7.0   | Hard       |
| 152 | roosters-dog-cow            | 6     | 3     | 3             | 5            | 16             | 2            | 0           | 36        | 54%          | 7.2    | 0%     | 7.1   | Hard       |
| 153 | lion-corn-mice              | 6     | 3     | 3             | 5            | 6              | 2            | 0           | 34        | 54%          | 7.2    | 0%     | 7.1   | Hard       |
| 154 | trade-lion-and-owl          | 6     | 2     | 2             | 7            | 4              | 3            | 0           | 16        | 69%          | 4.3    | 36%    | 7.1   | Hard       |
| 155 | raccoon-cows-sparrow        | 5     | 2     | 2             | 5            | 2              | 1            | 0           | 34        | 19%          | 8.3    | 0%     | 7.2   | Hard       |
| 156 | cat-chicks-elephant         | 5     | 2     | 2             | 7            | 2              | 2            | 0           | 22        | 45%          | 5.6    | 14%    | 7.3   | Hard       |
| 157 | farm                        | 5     | 2     | 2             | 7            | 40             | 2            | 0           | 26        | 49%          | 5.4    | 14%    | 7.2   | Hard       |
| 158 | kangaroo-and-sparrow        | 6     | 2     | 2             | 5            | 2              | 0            | 0           | 51        | 19%          | 9.4    | 0%     | 7.2   | Hard       |
| 159 | hens-and-elephant           | 5     | 2     | 2             | 7            | 8              | 2            | 0           | 24        | 40%          | 5.5    | 14%    | 7.2   | Hard       |
| 160 | trade-roosters-and-skunk    | 6     | 3     | 3             | 5            | 4              | 3            | 0           | 32        | 59%          | 6.8    | 0%     | 7.4   | Hard       |
| 161 | lion-dog-mice-cheese        | 6     | 3     | 3             | 5            | 4              | 3            | 0           | 24        | 71%          | 7.0    | 20%    | 7.5   | Hard       |
| 162 | skunk-three-cats            | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 24        | 48%          | 4.1    | 44%    | 7.5   | Hard       |
| 163 | lion-dog-cat                | 5     | 2     | 2             | 7            | 8              | 3            | 0           | 22        | 65%          | 5.4    | 14%    | 7.7   | Hard       |
| 164 | lion-cheeses-chick          | 6     | 2     | 2             | 7            | 6              | 2            | 0           | 28        | 49%          | 6.5    | 0%     | 7.7   | Hard       |
| 165 | budgie-wolf-two-corn        | 5     | 2     | 2             | 5            | 1              | 2            | 0           | 18        | 46%          | 8.8    | 0%     | 7.9   | Hard       |
| 166 | lion-cow-skunk-owl          | 4     | 2     | 2             | 9            | 1              | 4            | 0           | 12        | 49%          | 2.0    | 78%    | 7.5   | Hard       |
| 167 | home-dog-and-budgies        | 6     | 2     | 2             | 5            | 1              | 1            | 0           | 48        | 20%          | 9.5    | 0%     | 7.7   | Hard       |
| 168 | trade-kangaroo-and-dog      | 5     | 1     | 1             | 7            | 2              | 0            | 2           | 38        | 34%          | 8.3    | 0%     | 7.7   | Hard       |
| 169 | farm-dog-chick              | 6     | 2     | 2             | 5            | 2              | 0            | 0           | 72        | 37%          | 10.7   | 0%     | 7.8   | Hard       |
| 170 | home-owl-and-lions          | 7     | 3     | 2             | 5            | 1              | 1            | 0           | 26        | 47%          | 9.3    | 0%     | 7.7   | Hard       |
| 171 | dog-chain                   | 6     | 2     | 2             | 7            | 44             | 1            | 0           | 54        | 50%          | 7.4    | 0%     | 7.7   | Hard       |
| 172 | skunk-three-corn            | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 24        | 50%          | 6.6    | 29%    | 7.8   | Hard       |
| 173 | two-hens-chick-cow          | 6     | 2     | 2             | 9            | 28             | 1            | 0           | 40        | 35%          | 5.8    | 9%     | 7.9   | Hard       |
| 174 | donkey-dog-and-cats         | 5     | 2     | 2             | 7            | 4              | 3            | 0           | 24        | 39%          | 5.9    | 14%    | 7.9   | Hard       |
| 175 | geese-two-foxes             | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 26        | 61%          | 7.0    | 14%    | 8.0   | Hard       |
| 176 | dog-three-cats              | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 28        | 55%          | 7.0    | 29%    | 8.0   | Hard       |
| 177 | trade-wolves-and-roosters   | 6     | 2     | 2             | 7            | 3              | 3            | 0           | 18        | 69%          | 6.8    | 24%    | 8.4   | Hard       |
| 178 | lion-cats-cheese-elephant   | 6     | 3     | 3             | 5            | 2              | 2            | 0           | 42        | 54%          | 9.2    | 0%     | 8.1   | Hard       |
| 179 | double-chick                | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 32        | 55%          | 7.2    | 29%    | 8.1   | Hard       |
| 180 | lion-mice-chick             | 5     | 2     | 2             | 9            | 8              | 3            | 0           | 22        | 48%          | 4.3    | 22%    | 8.1   | Hard       |
| 181 | dog-and-mouse               | 5     | 1     | 1             | 9            | 4              | 0            | 0           | 40        | 26%          | 7.3    | 22%    | 8.2   | Hard       |
| 182 | two-chains                  | 6     | 2     | 2             | 7            | 9              | 2            | 0           | 32        | 49%          | 7.3    | 14%    | 8.2   | Hard       |
| 183 | fox-cats-geese              | 8     | 3     | 2             | 5            | 4              | 1            | 0           | 60        | 46%          | 10.4   | 0%     | 8.2   | Hard       |
| 184 | trade-lion-sheep-chick      | 6     | 2     | 2             | 7            | 4              | 3            | 0           | 24        | 69%          | 6.6    | 14%    | 8.3   | Hard       |
| 185 | fox-cat-cow                 | 6     | 2     | 2             | 7            | 8              | 1            | 0           | 48        | 40%          | 9.0    | 0%     | 8.5   | Hard       |
| 186 | raccoon-and-mouse           | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 26        | 57%          | 7.8    | 29%    | 8.4   | Hard       |
| 187 | dog-cat-chick-cow           | 6     | 2     | 2             | 7            | 12             | 1            | 0           | 68        | 38%          | 9.6    | 5%     | 8.8   | Hard       |
| 188 | budgie-mice-elephant        | 6     | 3     | 3             | 5            | 3              | 3            | 0           | 32        | 50%          | 9.6    | 0%     | 8.8   | Hard       |
| 189 | trade-hen-and-owl           | 6     | 2     | 2             | 7            | 4              | 3            | 0           | 26        | 60%          | 7.3    | 21%    | 8.7   | Hard       |
| 190 | trade-donkey-and-sheep      | 5     | 2     | 2             | 7            | 2              | 4            | 0           | 24        | 59%          | 6.3    | 29%    | 8.7   | Hard       |
| 191 | dog-two-mice                | 6     | 2     | 2             | 7            | 6              | 2            | 0           | 40        | 56%          | 8.6    | 19%    | 8.8   | Hard       |
| 192 | wolf-cats-chick             | 6     | 2     | 2             | 7            | 3              | 2            | 0           | 32        | 49%          | 7.8    | 14%    | 8.4   | Hard       |
| 193 | home-cat-and-cow            | 8     | 2     | 2             | 5            | 1              | 2            | 0           | 56        | 35%          | 10.3   | 0%     | 8.7   | Hard       |
| 194 | roosters-and-elephant       | 6     | 3     | 3             | 7            | 80             | 4            | 0           | 30        | 62%          | 6.7    | 14%    | 8.8   | Hard       |
| 195 | home-mouse-and-wolves       | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 30        | 49%          | 8.9    | 0%     | 8.9   | Hard       |
| 196 | trade-lion-hen-cat          | 5     | 2     | 2             | 9            | 1              | 4            | 0           | 19        | 46%          | 4.8    | 67%    | 8.9   | Hard       |
| 197 | fox-cat-geese               | 5     | 1     | 1             | 11           | 2              | 1            | 0           | 28        | 27%          | 6.0    | 36%    | 9.0   | Very hard  |
| 198 | trade-raccoon-donkey-lion   | 5     | 2     | 2             | 7            | 2              | 4            | 0           | 26        | 57%          | 6.9    | 29%    | 9.0   | Very hard  |
| 199 | sparrow-corn-lion           | 5     | 2     | 2             | 7            | 2              | 3            | 0           | 24        | 58%          | 8.0    | 14%    | 9.0   | Very hard  |
| 200 | trade-wolf                  | 5     | 1     | 1             | 11           | 2              | 2            | 1           | 30        | 42%          | 5.2    | 55%    | 9.1   | Very hard  |
| 201 | dog-cat-mouse               | 5     | 1     | 1             | 11           | 4              | 1            | 0           | 32        | 43%          | 6.3    | 45%    | 9.2   | Very hard  |
| 202 | dogs-and-cats               | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 34        | 47%          | 9.3    | 14%    | 9.2   | Very hard  |
| 203 | farm-dog                    | 6     | 2     | 2             | 7            | 12             | 2            | 0           | 52        | 50%          | 9.4    | 14%    | 9.2   | Very hard  |
| 204 | trade-chick-and-mice        | 6     | 2     | 2             | 7            | 2              | 2            | 0           | 36        | 42%          | 8.8    | 0%     | 8.9   | Hard       |
| 205 | lion-big-loop               | 7     | 3     | 3             | 7            | 8              | 3            | 0           | 38        | 71%          | 8.8    | 14%    | 9.4   | Very hard  |
| 206 | geese-corn-cow              | 7     | 2     | 2             | 9            | 172            | 1            | 0           | 84        | 49%          | 8.8    | 0%     | 9.4   | Very hard  |
| 207 | hens-cats-chicks            | 8     | 3     | 3             | 7            | 86             | 3            | 0           | 64        | 66%          | 8.9    | 14%    | 9.5   | Very hard  |
| 208 | geese-and-hens              | 8     | 3     | 3             | 7            | 44             | 3            | 0           | 60        | 71%          | 9.2    | 16%    | 9.6   | Very hard  |
| 209 | finale                      | 7     | 2     | 2             | 11           | 12             | 2            | 0           | 36        | 51%          | 6.3    | 23%    | 9.6   | Very hard  |
| 210 | home-mouse-and-lion         | 6     | 2     | 2             | 7            | 1              | 2            | 0           | 38        | 57%          | 10.3   | 0%     | 9.7   | Very hard  |
| 211 | skunk-two-chains            | 8     | 3     | 3             | 7            | 16             | 3            | 0           | 64        | 69%          | 9.8    | 16%    | 9.9   | Very hard  |
| 212 | trade-budgie-and-dogs       | 6     | 1     | 1             | 11           | 4              | 2            | 2           | 26        | 45%          | 7.5    | 45%    | 10.2  | Very hard  |
| 213 | sparrow-elephant-skunk      | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 42        | 54%          | 8.8    | 11%    | 9.9   | Very hard  |
| 214 | hens-dog-mice               | 8     | 3     | 3             | 7            | 162            | 3            | 0           | 80        | 67%          | 10.0   | 14%    | 10.0  | Very hard  |
| 215 | mice-chicks-cow             | 7     | 2     | 2             | 9            | 10             | 2            | 0           | 56        | 61%          | 9.1    | 16%    | 10.0  | Very hard  |
| 216 | trade-kangaroo-and-wolf     | 6     | 1     | 1             | 11           | 2              | 2            | 1           | 41        | 49%          | 7.3    | 45%    | 10.2  | Very hard  |
| 217 | farm-two-dogs               | 8     | 3     | 3             | 7            | 110            | 3            | 0           | 88        | 63%          | 10.5   | 14%    | 10.3  | Very hard  |
| 218 | dog-two-cats-mice           | 8     | 3     | 3             | 7            | 54             | 3            | 0           | 80        | 68%          | 10.7   | 14%    | 10.3  | Very hard  |
| 219 | elephant-cow-skunk          | 6     | 2     | 2             | 9            | 4              | 2            | 0           | 48        | 49%          | 9.7    | 22%    | 10.4  | Very hard  |
| 220 | donkeys-wolves-sheep        | 6     | 2     | 2             | 9            | 2              | 4            | 0           | 30        | 53%          | 8.0    | 11%    | 10.5  | Very hard  |
| 221 | chicks-and-cheese           | 7     | 2     | 2             | 9            | 4              | 3            | 0           | 38        | 58%          | 9.4    | 11%    | 10.7  | Very hard  |
| 222 | cats-skunk-owl              | 6     | 2     | 2             | 9            | 2              | 2            | 0           | 32        | 52%          | 10.5   | 11%    | 10.8  | Very hard  |
| 223 | sparrow-two-mice            | 7     | 2     | 2             | 9            | 16             | 2            | 0           | 60        | 56%          | 10.6   | 17%    | 10.8  | Very hard  |
| 224 | farm-chicks-cheese          | 8     | 2     | 2             | 9            | 30             | 2            | 0           | 96        | 53%          | 10.8   | 11%    | 10.9  | Very hard  |
| 225 | home-owl-and-wolves         | 7     | 2     | 2             | 7            | 2              | 2            | 0           | 50        | 67%          | 13.1   | 0%     | 11.1  | Very hard  |
| 226 | roosters-cats-chick         | 8     | 3     | 3             | 7            | 6              | 4            | 0           | 64        | 71%          | 11.5   | 14%    | 11.3  | Very hard  |
| 227 | roosters-and-owl            | 7     | 3     | 3             | 7            | 16             | 4            | 0           | 56        | 69%          | 11.7   | 14%    | 11.3  | Very hard  |
| 228 | two-cats-cow                | 7     | 2     | 2             | 9            | 8              | 2            | 0           | 80        | 57%          | 11.7   | 17%    | 11.4  | Very hard  |
| 229 | roosters-wolves-cow         | 8     | 3     | 3             | 9            | 40             | 5            | 0           | 56        | 79%          | 9.1    | 12%    | 11.6  | Very hard  |
| 230 | roosters-hens-cow           | 8     | 3     | 3             | 9            | 64             | 5            | 0           | 64        | 75%          | 9.3    | 12%    | 11.6  | Very hard  |
| 231 | home-budgie-and-skunk       | 7     | 2     | 2             | 7            | 2              | 1            | 0           | 88        | 25%          | 15.3   | 0%     | 11.6  | Very hard  |
| 232 | sparrow-wolf-skunk          | 7     | 2     | 2             | 7            | 2              | 1            | 0           | 120       | 29%          | 15.4   | 0%     | 11.7  | Very hard  |
| 233 | roosters-farm               | 8     | 3     | 3             | 7            | 36             | 4            | 0           | 80        | 71%          | 12.2   | 14%    | 11.6  | Very hard  |
| 234 | trade-chick-and-elephant    | 6     | 2     | 2             | 9            | 4              | 3            | 0           | 60        | 46%          | 11.4   | 0%     | 11.7  | Very hard  |
| 235 | two-dogs-cow                | 7     | 2     | 2             | 9            | 2              | 2            | 0           | 60        | 59%          | 12.8   | 11%    | 11.9  | Very hard  |
| 236 | elephant-cats-cheeses       | 7     | 2     | 2             | 11           | 8              | 4            | 0           | 52        | 69%          | 9.1    | 20%    | 12.1  | Very hard  |
| 237 | home-dogs-and-owl           | 6     | 2     | 2             | 9            | 2              | 4            | 0           | 32        | 52%          | 10.9   | 0%     | 12.0  | Very hard  |
| 238 | trade-raccoon-and-dog       | 6     | 1     | 1             | 13           | 2              | 2            | 2           | 54        | 48%          | 9.3    | 46%    | 12.2  | Very hard  |
| 239 | sparrow-cats-cows-lion      | 6     | 2     | 2             | 11           | 1              | 6            | 0           | 26        | 68%          | 7.2    | 45%    | 12.1  | Very hard  |
| 240 | two-hens-two-wolves         | 8     | 2     | 2             | 11           | 274            | 3            | 0           | 120       | 61%          | 10.8   | 9%     | 12.4  | Very hard  |
| 241 | budgie-cats-skunk           | 7     | 2     | 2             | 7            | 2              | 3            | 0           | 56        | 43%          | 13.9   | 0%     | 11.9  | Very hard  |
| 242 | home-cat-and-sparrow        | 6     | 2     | 2             | 9            | 1              | 5            | 0           | 34        | 65%          | 10.6   | 11%    | 12.3  | Very hard  |
| 243 | lion-geese-cows             | 6     | 2     | 2             | 15           | 4              | 6            | 0           | 32        | 60%          | 4.0    | 73%    | 12.5  | Very hard  |
| 244 | donkey-hen-cow-lion         | 6     | 2     | 2             | 11           | 2              | 5            | 0           | 44        | 67%          | 8.8    | 36%    | 12.4  | Very hard  |
| 245 | roosters-three-chicks       | 7     | 2     | 2             | 11           | 4              | 5            | 0           | 32        | 59%          | 8.4    | 27%    | 12.2  | Very hard  |
| 246 | farm-chick-cow              | 8     | 2     | 2             | 11           | 110            | 3            | 0           | 112       | 64%          | 11.4   | 13%    | 12.7  | Very hard  |
| 247 | kangaroo-wolf-and-cat       | 7     | 1     | 1             | 13           | 4              | 0            | 0           | 72        | 33%          | 12.5   | 15%    | 12.8  | Very hard  |
| 248 | lion-cats-cows-owl          | 7     | 3     | 3             | 9            | 2              | 6            | 0           | 34        | 79%          | 11.3   | 11%    | 13.2  | Very hard  |
| 249 | chick-and-mice              | 8     | 2     | 2             | 9            | 12             | 2            | 0           | 112       | 62%          | 14.7   | 11%    | 12.8  | Very hard  |
| 250 | lion-roosters-mouse         | 7     | 3     | 3             | 9            | 8              | 7            | 0           | 38        | 78%          | 9.7    | 11%    | 12.8  | Very hard  |
| 251 | dog-skunk-owl               | 7     | 2     | 2             | 9            | 4              | 2            | 0           | 94        | 64%          | 15.5   | 11%    | 13.3  | Very hard  |
| 252 | roosters-two-sheep          | 7     | 2     | 2             | 11           | 32             | 5            | 0           | 44        | 72%          | 10.9   | 9%     | 13.5  | Very hard  |
| 253 | lion-geese-owl              | 6     | 2     | 2             | 13           | 16             | 8            | 0           | 28        | 75%          | 5.4    | 35%    | 13.2  | Very hard  |
| 254 | roosters-hens-skunk         | 8     | 3     | 3             | 9            | 12             | 6            | 0           | 64        | 74%          | 11.8   | 11%    | 13.4  | Very hard  |
| 255 | trade-geese-and-skunk       | 6     | 2     | 2             | 13           | 1              | 7            | 0           | 29        | 60%          | 5.6    | 77%    | 12.8  | Very hard  |
| 256 | chick-mouse-cow             | 8     | 2     | 2             | 9            | 8              | 1            | 0           | 168       | 53%          | 17.2   | 0%     | 13.6  | Very hard  |
| 257 | roosters-guard-dog          | 7     | 2     | 2             | 11           | 192            | 5            | 0           | 68        | 69%          | 11.3   | 9%     | 13.7  | Very hard  |
| 258 | trade-lion-and-sparrow      | 6     | 2     | 2             | 11           | 4              | 6            | 0           | 38        | 64%          | 11.1   | 14%    | 14.0  | Very hard  |
| 259 | lion-geese-mice             | 7     | 2     | 2             | 13           | 4              | 7            | 0           | 38        | 76%          | 9.2    | 23%    | 14.6  | Very hard  |
| 260 | dog-mouse-cheeses           | 8     | 2     | 2             | 9            | 4              | 2            | 0           | 148       | 61%          | 16.5   | 11%    | 13.8  | Very hard  |
| 261 | lion-cows-chicks            | 7     | 2     | 2             | 13           | 6              | 5            | 0           | 58        | 58%          | 11.5   | 10%    | 14.8  | Very hard  |
| 262 | trade-lion-and-elephant     | 6     | 2     | 2             | 13           | 4              | 6            | 0           | 46        | 53%          | 10.3   | 38%    | 14.6  | Very hard  |
| 263 | home-sheep-and-skunk        | 6     | 2     | 2             | 11           | 1              | 6            | 0           | 38        | 62%          | 12.3   | 18%    | 14.7  | Very hard  |
| 264 | dog-cow-skunk-owl           | 7     | 2     | 2             | 11           | 8              | 3            | 0           | 72        | 61%          | 14.9   | 9%     | 14.5  | Very hard  |
| 265 | lion-guard-dog-skunk        | 7     | 2     | 2             | 13           | 24             | 5            | 0           | 92        | 71%          | 11.5   | 12%    | 14.8  | Very hard  |
| 266 | lion-dogs-hen-cat           | 7     | 2     | 2             | 13           | 32             | 7            | 0           | 58        | 79%          | 9.8    | 23%    | 14.9  | Very hard  |
| 267 | lion-cheeses-cows           | 6     | 2     | 2             | 13           | 1              | 6            | 0           | 30        | 57%          | 12.0   | 23%    | 15.5  | Very hard  |

- **Smallest boat:** the fewest seats that would still solve it. More seats than that make a level easier.
- **Best solutions:** the different ways to solve it in the fewest trips.
- **Brought back:** the fewest items a best solution takes away from the shore they belong on. That is the far shore, but for those who start there: on levels whose name starts with `trade-` the two sides swap. On those with `home-` some are home already, and have to come back to help.
- **Empty trips:** how often the boat must leave empty though someone there wants to cross. Only where some start across the river.
- **Positions:** the different safe positions that can be reached.
- **Losing trips:** the share of all possible trips, from all those positions, that lose the level.
- **Choice:** how many safe trips there are for each good one, added up over a best solution. Twice as many adds a point. Undoing the last trip doesn't count.
- **Forced:** the share of the trips in a best solution where only one is safe, but for undoing the last one.
- **Score:** half of choice + fewest trips + brought back. Under 5 is easy, under 7 medium, under 9 hard.

Items that can swap places without changing the puzzle count as the same.

## Score by level

```mermaid
xychart-beta
  x-axis "Level" 1 --> 267
  y-axis "Score" 0 --> 16
  line [1.0, 1.5, 1.8, 1.9, 2.1, 1.9, 2.2, 1.8, 2.1, 2.0, 2.3, 2.0, 2.5, 2.0, 2.7, 2.3, 2.4, 2.7, 2.5, 2.3, 2.5, 2.0, 2.9, 2.6, 2.5, 2.9, 2.8, 3.1, 2.8, 3.3, 3.1, 2.8, 3.4, 3.1, 3.4, 3.4, 3.0, 3.3, 3.5, 3.3, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.5, 3.6, 3.5, 3.6, 3.7, 4.2, 3.9, 3.9, 3.5, 4.2, 4.2, 4.3, 4.0, 4.2, 4.1, 4.4, 3.8, 4.6, 4.4, 4.6, 4.5, 4.5, 4.5, 4.5, 4.8, 4.6, 4.6, 4.6, 4.5, 5.0, 4.8, 4.6, 4.9, 4.9, 4.9, 5.0, 5.0, 5.0, 5.3, 5.1, 5.0, 5.1, 5.4, 5.8, 5.2, 5.3, 5.4, 5.5, 5.5, 5.5, 5.5, 5.8, 5.5, 5.6, 5.6, 5.9, 5.6, 5.6, 5.6, 5.8, 6.0, 6.1, 5.9, 6.1, 6.5, 5.8, 6.5, 6.1, 6.1, 6.3, 6.3, 6.4, 6.5, 6.1, 6.7, 6.4, 6.2, 6.4, 6.5, 6.5, 6.5, 6.6, 6.8, 6.6, 6.2, 6.4, 6.7, 6.5, 6.6, 6.7, 6.8, 6.6, 6.8, 6.9, 6.9, 6.9, 6.9, 7.1, 6.9, 7.0, 6.9, 7.0, 7.1, 7.0, 7.0, 7.1, 7.1, 7.1, 7.2, 7.3, 7.2, 7.2, 7.2, 7.4, 7.5, 7.5, 7.7, 7.7, 7.9, 7.5, 7.7, 7.7, 7.8, 7.7, 7.7, 7.8, 7.9, 7.9, 8.0, 8.0, 8.4, 8.1, 8.1, 8.1, 8.2, 8.2, 8.2, 8.3, 8.5, 8.4, 8.8, 8.8, 8.7, 8.7, 8.8, 8.4, 8.7, 8.8, 8.9, 8.9, 9.0, 9.0, 9.0, 9.1, 9.2, 9.2, 9.2, 8.9, 9.4, 9.4, 9.5, 9.6, 9.6, 9.7, 9.9, 10.2, 9.9, 10.0, 10.0, 10.2, 10.3, 10.3, 10.4, 10.5, 10.7, 10.8, 10.8, 10.9, 11.1, 11.3, 11.3, 11.4, 11.6, 11.6, 11.6, 11.7, 11.6, 11.7, 11.9, 12.1, 12.0, 12.2, 12.1, 12.4, 11.9, 12.3, 12.5, 12.4, 12.2, 12.7, 12.8, 13.2, 12.8, 12.8, 13.3, 13.5, 13.2, 13.4, 12.8, 13.6, 13.7, 14.0, 14.6, 13.8, 14.8, 14.6, 14.7, 14.5, 14.8, 14.9, 15.5]
```

## Levels

### 1. first-trip

- **Items:** sheep
- **Seats:** 1
- **Pairs:** none
- **Difficulty:** Easy (1.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep

### 2. two-trips

- **Items:** wolf, sheep
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Difficulty:** Easy (1.5)
- **Same puzzle as:** none
- **Same shape as:** 59 (classic)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf

### 3. first-cow

- **Items:** sheep, cow
- **Seats:** 2
- **Pairs:** none
- **Difficulty:** Easy (1.8)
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
- **Difficulty:** Easy (1.9)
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
- **Difficulty:** Easy (2.1)
- **Same puzzle as:** 12 (two-roosters)
- **Same shape as:** 52 (wolves-sheep-cow)

A best solution:

1. Over: cheese
2. Back: nobody
3. Over: mouse, cow

### 6. cat-mouse-cheese

- **Items:** cat, mouse, cheese
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (1.9)
- **Same puzzle as:** none
- **Same shape as:** 53 (second-seat), 119 (double-classic)

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: cat, cheese

### 7. dog-and-sheep

- **Items:** wolf, sheep, dog
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Easy (2.2)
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
- **Difficulty:** Easy (1.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: cat

### 9. two-geese

- **Items:** fox, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Difficulty:** Easy (2.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 goose
2. Back: nobody
3. Over: fox

### 10. two-cats-owl

- **Items:** 2 cat, owl
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Difficulty:** Easy (2.0)
- **Same puzzle as:** none
- **Same shape as:** 100 (hens-cats-owl)

A best solution:

1. Over: owl
2. Back: nobody
3. Over: 2 cat

### 11. hen-and-geese

- **Items:** fox, hen, 2 goose
- **Seats:** 3
- **Pairs:** fox eats hen, fox eats goose (not when another goose is there)
- **Difficulty:** Easy (2.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen
2. Back: nobody
3. Over: fox, 2 goose

### 12. two-roosters

- **Items:** hen, 2 rooster
- **Seats:** 2
- **Pairs:** two roosters quarrel
- **Difficulty:** Easy (2.0)
- **Same puzzle as:** 5 (mouse-cheese-cow)
- **Same shape as:** none

A best solution:

1. Over: rooster
2. Back: nobody
3. Over: hen, rooster

### 13. chain-three-seats

- **Items:** dog, cat, mouse, cheese
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (2.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: dog, mouse

### 14. two-mice-elephant

- **Items:** 2 mouse, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Difficulty:** Easy (2.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant
2. Back: nobody
3. Over: 2 mouse

### 15. lion-and-wolves

- **Items:** 2 wolf, sheep, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never left with another animal:** lion
- **Difficulty:** Easy (2.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, lion
2. Back: lion
3. Over: 2 wolf, lion

### 16. roosters-and-corn

- **Items:** corn, 2 rooster
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Difficulty:** Easy (2.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: rooster
3. Over: corn, rooster

### 17. corn-hens-owl

- **Items:** corn, 2 hen, owl
- **Seats:** 3
- **Pairs:** hen eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Easy (2.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: nobody
3. Over: corn, owl

### 18. elephant-two-mice-cheese

- **Items:** 2 mouse, cheese, elephant
- **Seats:** 3
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Easy (2.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, elephant
2. Back: nobody
3. Over: 2 mouse

### 19. sparrow-cat-cow

- **Items:** cat, cow, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Easy (2.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: cat

### 20. lion-cat-chick

- **Items:** cat, chick, lion
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Easy (2.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, lion
2. Back: lion
3. Over: cat, lion

### 21. two-cats-chick

- **Items:** 2 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (2.5)
- **Same puzzle as:** none
- **Same shape as:** 111 (three-cats-chick)

A best solution:

1. Over: cat, chick
2. Back: cat
3. Over: 2 cat

### 22. trade-classic

- **Items:** wolf, sheep, corn
- **Starts across the river:** sheep
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn
- **Difficulty:** Easy (2.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf
2. Back: sheep
3. Over: corn

### 23. chick-in-a-crowd

- **Items:** 2 wolf, 2 sheep, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (2.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep
2. Back: nobody
3. Over: 2 wolf, chick

### 24. donkeys-and-corn

- **Items:** 3 donkey, corn
- **Seats:** 3
- **Pairs:** donkey eats corn
- **Never without food beside it:** 3 donkey
- **Difficulty:** Easy (2.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: donkey, corn
2. Back: corn
3. Over: 2 donkey, corn

### 25. fox-and-mouse

- **Items:** fox, hen, mouse, cheese
- **Seats:** 3
- **Pairs:** fox eats hen, mouse eats cheese
- **Difficulty:** Easy (2.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cheese
2. Back: nobody
3. Over: fox, mouse

### 26. lion-classic

- **Items:** wolf, sheep, corn, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never left with another animal:** lion
- **Difficulty:** Easy (2.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, lion
2. Back: lion
3. Over: wolf, corn, lion

### 27. first-budgie

- **Items:** wolf, sheep, budgie
- **Seats:** 1
- **Pairs:** wolf eats sheep
- **Flies to the other shore when left with wolf:** budgie
- **Difficulty:** Easy (2.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: wolf

### 28. corn-hen-cat-chick

- **Items:** corn, hen, cat, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.1)
- **Same puzzle as:** none
- **Same shape as:** 96 (hen-and-chicks)

A best solution:

1. Over: hen, chick
2. Back: nobody
3. Over: corn, cat

### 29. lion-wolves-owl

- **Items:** 2 wolf, owl, lion
- **Seats:** 3
- **Pairs:** none
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Easy (2.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: lion
3. Over: 2 wolf, lion

### 30. first-skunk

- **Items:** wolf, sheep, skunk
- **Seats:** 2
- **Pairs:** wolf eats sheep
- **Never with an animal beside it:** skunk
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** 58 (classic-cow), 209 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: wolf

### 31. six-budgies-two-cats

- **Items:** 2 cat, 6 budgie
- **Seats:** 2
- **Pairs:** none
- **Flies to the other shore when left with cat:** 6 budgie
- **Difficulty:** Easy (3.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: nobody
3. Over: 2 cat

### 32. donkey-and-hen

- **Items:** corn, hen, donkey
- **Seats:** 2
- **Pairs:** hen eats corn, donkey eats corn
- **Never without food beside it:** donkey
- **Difficulty:** Easy (2.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, donkey
2. Back: corn
3. Over: corn, hen

### 33. chick-and-dog

- **Items:** wolf, sheep, corn, dog, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, chick
2. Back: nobody
3. Over: wolf, corn, dog

### 34. sparrow-cow-lion

- **Items:** cat, cow, lion, sparrow
- **Seats:** 3
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Easy (3.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cat, cow, sparrow

### 35. dog-cat-chick

- **Items:** wolf, sheep, dog, cat, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cat
2. Back: nobody
3. Over: wolf, dog, chick

### 36. fox-and-hen

- **Items:** fox, hen, corn, sheep
- **Seats:** 2
- **Pairs:** fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Easy (3.4)
- **Same puzzle as:** none
- **Same shape as:** 114 (wolves-and-hen)

A best solution:

1. Over: hen, sheep
2. Back: nobody
3. Over: fox, corn

### 37. lion-chick-skunk

- **Items:** chick, skunk, lion
- **Seats:** 3
- **Pairs:** none
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Easy (3.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: skunk
4. Back: lion
5. Over: chick, lion

### 38. raccoon-and-cow

- **Items:** 2 cheese, cow, raccoon
- **Seats:** 3
- **Pairs:** raccoon eats cheese (not when another animal is there)
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, raccoon
2. Back: nobody
3. Over: 2 cheese

### 39. lion-and-elephant

- **Items:** sheep, elephant, lion
- **Seats:** 2
- **Pairs:** none
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: elephant
4. Back: nobody
5. Over: sheep

### 40. trade-skunk-and-chick

- **Items:** cat, chick, skunk
- **Starts across the river:** chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Easy (3.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: cat, chick
3. Over: cat
4. Back: nobody
5. Over: skunk

### 41. home-hen-and-chick

- **Items:** hen, cow, chick
- **Home already:** hen
- **Seats:** 2
- **Pairs:** none
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow
2. Back: hen
3. Over: hen, chick

### 42. bystander

- **Items:** wolf, goat, cat
- **Seats:** 1
- **Pairs:** wolf eats goat
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat
2. Back: nobody
3. Over: cat
4. Back: nobody
5. Over: wolf

### 43. trade-chain

- **Items:** dog, cat, mouse, cheese
- **Starts across the river:** dog, cheese
- **Seats:** 1
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: cheese
3. Over: nobody
4. Back: dog
5. Over: cat

### 44. lion-two-cows

- **Items:** 2 cow, lion
- **Seats:** 3
- **Pairs:** none
- **Never left with another animal:** lion
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, lion
2. Back: lion
3. Over: cow, lion

### 45. cat-cow-chick

- **Items:** cat, cow, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** 83 (skunk-cat-cow), 162 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: cat
5. Over: cat, chick

### 46. home-corn-and-donkeys

- **Items:** corn, 2 donkey
- **Home already:** corn
- **Seats:** 2
- **Pairs:** donkey eats corn
- **Never without food beside it:** 2 donkey
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: corn
3. Over: corn, donkey
4. Back: corn
5. Over: corn, donkey

### 47. trade-cat-and-chicks

- **Items:** cat, 3 chick
- **Starts across the river:** cat
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 chick
2. Back: cat, chick
3. Over: 2 chick

### 48. mouse-cheese-elephant

- **Items:** mouse, cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Easy (3.6)
- **Same puzzle as:** none
- **Same shape as:** 138 (elephant-two-cheeses)

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: elephant
4. Back: mouse
5. Over: mouse, cheese

### 49. trade-donkey-and-cow

- **Items:** corn, cow, donkey
- **Starts across the river:** corn
- **Seats:** 2
- **Pairs:** donkey eats corn
- **Never without food beside it:** donkey
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow
2. Back: corn
3. Over: corn, donkey
4. Back: corn

### 50. raccoon-hen-lion

- **Items:** cheese, hen, lion, raccoon
- **Seats:** 2
- **Pairs:** raccoon eats cheese (not when another animal is there)
- **Never left with another animal:** lion
- **Difficulty:** Easy (3.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, raccoon
2. Back: nobody
3. Over: cheese, lion

### 51. sparrow-skunk-corn

- **Items:** corn, cow, skunk, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Never with an animal beside it:** skunk
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Easy (3.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: corn, skunk

### 52. wolves-sheep-cow

- **Items:** 2 wolf, sheep, goat, cow
- **Seats:** 3
- **Pairs:** wolf eats sheep, wolf eats goat
- **Difficulty:** Easy (4.2)
- **Same puzzle as:** none
- **Same shape as:** 5 (mouse-cheese-cow)

A best solution:

1. Over: sheep, goat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: 2 wolf

### 53. second-seat

- **Items:** wolf, goat, 2 corn
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats corn
- **Difficulty:** Easy (3.9)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 119 (double-classic)

A best solution:

1. Over: goat
2. Back: nobody
3. Over: wolf, corn
4. Back: goat
5. Over: corn, goat

### 54. kangaroo-mouse-elephant

- **Items:** mouse, cheese, elephant, kangaroo
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Hides one small animal:** kangaroo (mouse)
- **Difficulty:** Easy (3.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant
2. Back: nobody
3. Over: cheese
4. Back: nobody
5. Over: mouse, kangaroo

### 55. wolves-and-owl

- **Items:** 2 wolf, sheep, goat, owl
- **Seats:** 3
- **Pairs:** wolf eats sheep, wolf eats goat
- **Never left with two other animals:** owl
- **Difficulty:** Easy (3.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, goat, owl
2. Back: owl
3. Over: 2 wolf, owl

### 56. lion-mouse-cheese-elephant

- **Items:** mouse, cheese, elephant, lion
- **Seats:** 3
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, elephant
2. Back: mouse
3. Over: mouse, cheese, lion

### 57. dog-cow-chick

- **Items:** wolf, sheep, dog, cow, chick
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, chick
2. Back: nobody
3. Over: wolf, sheep, dog

### 58. classic-cow

- **Items:** wolf, sheep, cabbage, cow
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats cabbage
- **Difficulty:** Easy (4.3)
- **Same puzzle as:** none
- **Same shape as:** 30 (first-skunk), 209 (finale)

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, cabbage

### 59. classic

- **Items:** wolf, goat, cabbage
- **Seats:** 1
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Easy (4.0)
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

### 60. lion-loop

- **Items:** cat, mouse, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats mouse, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: elephant, lion
4. Back: mouse
5. Over: cat, mouse

### 61. kangaroo-and-hens

- **Items:** corn, 3 hen, kangaroo
- **Seats:** 2
- **Pairs:** hen eats corn
- **Hides one small animal:** kangaroo (hen)
- **Difficulty:** Easy (4.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: nobody
3. Over: hen
4. Back: nobody
5. Over: corn, kangaroo

### 62. sheep-and-hens

- **Items:** sheep, goat, corn, 2 hen
- **Seats:** 3
- **Pairs:** sheep eats corn, goat eats corn, hen eats corn
- **Difficulty:** Easy (4.4)
- **Same puzzle as:** none
- **Same shape as:** 142 (six-mice-cat)

A best solution:

1. Over: sheep, goat, corn
2. Back: corn
3. Over: 2 hen, corn

### 63. home-cat-and-budgies

- **Items:** cat, 3 budgie
- **Home already:** cat
- **Seats:** 1
- **Pairs:** none
- **Flies to the other shore when left with cat:** 3 budgie
- **Difficulty:** Easy (3.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: cat
3. Over: nobody
4. Back: nobody
5. Over: cat

### 64. hens-corn-chick

- **Items:** corn, 2 hen, chick
- **Seats:** 2
- **Pairs:** hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 hen
2. Back: hen
3. Over: hen, chick
4. Back: nobody
5. Over: corn

### 65. donkeys-and-roosters

- **Items:** corn, 2 rooster, 2 donkey
- **Seats:** 3
- **Pairs:** rooster eats corn, donkey eats corn, two roosters quarrel
- **Never without food beside it:** 2 donkey
- **Difficulty:** Easy (4.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster, donkey
2. Back: corn
3. Over: corn, rooster, donkey

### 66. trade-budgie-and-hens

- **Items:** corn, 2 hen, cat, budgie
- **Starts across the river:** corn, cat
- **Seats:** 1
- **Pairs:** hen eats corn, budgie eats corn
- **Flies to the other shore when left with cat:** budgie
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: cat
3. Over: hen
4. Back: corn
5. Over: hen

### 67. lion-guard-dog

- **Items:** wolf, sheep, dog, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion
2. Back: nobody
3. Over: sheep, dog
4. Back: lion
5. Over: wolf, lion

### 68. skunk-and-chick

- **Items:** cat, mouse, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Easy (4.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: cat

### 69. trade-dog-and-cat

- **Items:** wolf, goat, dog, cat
- **Starts across the river:** wolf, goat, dog
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), dog chases cat
- **Difficulty:** Easy (4.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: goat
3. Over: cat
4. Back: dog
5. Over: nobody
6. Back: wolf

### 70. lion-cat-chicks

- **Items:** cat, 2 chick, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 chick
2. Back: nobody
3. Over: elephant, lion
4. Back: nobody
5. Over: cat

### 71. sparrow-elephant-corn

- **Items:** 2 corn, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, sparrow
2. Back: nobody
3. Over: lion
4. Back: nobody
5. Over: 2 corn

### 72. trade-six-mice

- **Items:** 2 cat, 6 mouse
- **Starts across the river:** 6 mouse
- **Seats:** 3
- **Pairs:** cat eats mouse
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: 3 mouse
3. Over: 2 cat
4. Back: 3 mouse

### 73. home-corn-and-budgies

- **Items:** wolf, 2 corn, 4 budgie
- **Home already:** 2 corn
- **Seats:** 3
- **Pairs:** budgie eats corn
- **Flies to the other shore when left with wolf:** 4 budgie
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: 2 corn
3. Over: wolf, 2 corn

### 74. lion-and-roosters

- **Items:** 2 corn, 2 rooster, lion
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: rooster
3. Over: 2 corn, lion
4. Back: rooster
5. Over: 2 rooster

### 75. geese-one-seat

- **Items:** fox, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Difficulty:** Easy (4.5)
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

### 76. trade-raccoon-and-elephant

- **Items:** corn, mouse, elephant, raccoon
- **Starts across the river:** mouse
- **Seats:** 2
- **Pairs:** mouse chases elephant, raccoon eats corn (not when another animal is there)
- **Difficulty:** Medium (5.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, raccoon
2. Back: nobody
3. Over: elephant
4. Back: mouse

### 77. home-mice-and-elephant

- **Items:** 2 mouse, chick, elephant
- **Home already:** 2 mouse
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: mouse
3. Over: mouse, chick
4. Back: nobody
5. Over: elephant

### 78. lion-cat-cow-chick

- **Items:** cat, cow, chick, lion
- **Seats:** 3
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Easy (4.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, lion
2. Back: lion
3. Over: cow, lion
4. Back: lion
5. Over: cat, lion

### 79. cat-in-the-middle

- **Items:** hen, cat, mouse, cheese, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, chick
2. Back: nobody
3. Over: hen
4. Back: nobody
5. Over: cat, cheese

### 80. budgie-dog-two-corn

- **Items:** 2 corn, dog, budgie
- **Seats:** 2
- **Pairs:** budgie eats corn
- **Flies to the other shore when left with dog:** budgie
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 corn
2. Back: budgie
3. Over: dog, budgie

### 81. sparrow-elephant-lion

- **Items:** cat, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Easy (4.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: elephant, sparrow
4. Back: nobody
5. Over: cat

### 82. skunk-cheese-cow

- **Items:** mouse, cheese, cow, skunk
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, skunk
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: mouse

### 83. skunk-cat-cow

- **Items:** cat, cow, chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (5.0)
- **Same puzzle as:** none
- **Same shape as:** 45 (cat-cow-chick), 162 (skunk-three-cats)

A best solution:

1. Over: cat
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: skunk
6. Back: cat
7. Over: cat, chick

### 84. kangaroo-fox-hen-skunk

- **Items:** corn, fox, hen, skunk, kangaroo
- **Seats:** 3
- **Pairs:** fox eats hen, hen eats corn
- **Never with an animal beside it:** skunk
- **Hides one small animal:** kangaroo (hen)
- **Difficulty:** Medium (5.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: fox, hen, kangaroo
2. Back: nobody
3. Over: corn, skunk

### 85. budgie-and-corn

- **Items:** wolf, corn, budgie
- **Seats:** 1
- **Pairs:** budgie eats corn
- **Flies to the other shore when left with wolf:** budgie
- **Difficulty:** Medium (5.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: budgie
3. Over: wolf
4. Back: nobody
5. Over: budgie

### 86. hen-and-roosters

- **Items:** corn, hen, 2 rooster
- **Seats:** 2
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, rooster
2. Back: rooster
3. Over: hen, rooster
4. Back: corn
5. Over: corn, rooster

### 87. kangaroo-cat-two-mice

- **Items:** cat, 2 mouse, kangaroo
- **Seats:** 1
- **Pairs:** cat eats mouse
- **Hides one small animal:** kangaroo (mouse)
- **Difficulty:** Medium (5.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: nobody
3. Over: mouse
4. Back: nobody
5. Over: kangaroo
6. Back: nobody
7. Over: cat

### 88. donkey-fox-geese

- **Items:** corn, fox, 2 goose, donkey
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, donkey eats corn
- **Never without food beside it:** donkey
- **Difficulty:** Medium (5.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, donkey
2. Back: corn
3. Over: 2 goose
4. Back: nobody
5. Over: corn, fox

### 89. trade-budgie-and-wolf

- **Items:** wolf, corn, cat, mouse, budgie
- **Starts across the river:** wolf
- **Seats:** 1
- **Pairs:** budgie eats corn, cat eats mouse
- **Flies to the other shore when left with wolf, cat:** budgie
- **Difficulty:** Medium (5.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse
2. Back: wolf
3. Over: corn
4. Back: budgie
5. Over: cat

### 90. trade-lion-cats-chick

- **Items:** corn, 2 cat, chick, lion
- **Starts across the river:** lion
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Medium (5.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, chick
2. Back: cat, lion
3. Over: corn, lion
4. Back: lion
5. Over: 2 cat

### 91. sparrow-lion-two-seats

- **Items:** cat, cow, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Medium (5.2)
- **Same puzzle as:** none
- **Same shape as:** 239 (sparrow-cats-cows-lion)

A best solution:

1. Over: lion, sparrow
2. Back: sparrow
3. Over: cow, sparrow
4. Back: lion
5. Over: cat, lion

### 92. dog-cat-elephant

- **Items:** dog, cat, mouse, elephant
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant
- **Difficulty:** Medium (5.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: elephant
4. Back: nobody
5. Over: dog, mouse

### 93. dog-and-cheese

- **Items:** wolf, sheep, dog, mouse
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Difficulty:** Medium (5.4)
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

### 94. chicks-and-cows

- **Items:** wolf, sheep, 2 cow, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Medium (5.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, chick
2. Back: nobody
3. Over: cow, chick
4. Back: nobody
5. Over: wolf, cow

### 95. trade-owl-and-geese

- **Items:** fox, 2 goose, owl
- **Starts across the river:** fox, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Difficulty:** Medium (5.5)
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

### 96. hen-and-chicks

- **Items:** corn, hen, cat, 2 chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Medium (5.5)
- **Same puzzle as:** none
- **Same shape as:** 28 (corn-hen-cat-chick)

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: 2 chick
4. Back: cat
5. Over: corn, cat

### 97. lion-wolf-elephant-owl

- **Items:** wolf, elephant, owl, lion
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl, lion
2. Back: owl
3. Over: elephant
4. Back: nobody
5. Over: wolf, owl

### 98. classic-dog

- **Items:** wolf, goat, cabbage, dog
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), goat eats cabbage
- **Difficulty:** Medium (5.8)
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

### 99. trade-raccoon-and-food

- **Items:** 3 corn, 2 cheese, raccoon
- **Starts across the river:** 3 corn, 2 cheese
- **Seats:** 2
- **Pairs:** raccoon eats corn (not when another animal is there), raccoon eats cheese (not when another animal is there)
- **Difficulty:** Medium (5.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: nobody
2. Back: 2 corn
3. Over: raccoon
4. Back: corn, raccoon
5. Over: raccoon
6. Back: 2 cheese

### 100. hens-cats-owl

- **Items:** 2 hen, 2 cat, owl
- **Seats:** 2
- **Pairs:** none
- **Never left with two other animals:** owl
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** 10 (two-cats-owl)

A best solution:

1. Over: hen, owl
2. Back: nobody
3. Over: hen, cat
4. Back: owl
5. Over: cat, owl

### 101. trade-guard-dog

- **Items:** wolf, sheep, 2 corn, dog
- **Starts across the river:** 2 corn
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf
2. Back: nobody
3. Over: dog
4. Back: corn
5. Over: sheep
6. Back: corn

### 102. hen-and-cheeses

- **Items:** hen, cat, mouse, 2 cheese
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (5.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: 2 cheese
4. Back: nobody
5. Over: hen, mouse

### 103. sparrow-two-cats

- **Items:** 2 cat, 2 cow, sparrow
- **Seats:** 3
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cow, sparrow
2. Back: sparrow
3. Over: cat, cow, sparrow

### 104. lion-two-mice-elephant

- **Items:** 2 mouse, elephant, lion
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.6)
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

### 105. wolf-mouse-chick

- **Items:** wolf, sheep, mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (5.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, cheese
2. Back: nobody
3. Over: mouse, chick
4. Back: cheese
5. Over: wolf, cheese

### 106. kangaroo-dogs-cats-chick

- **Items:** 2 dog, 2 cat, chick, kangaroo
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Hides one small animal:** kangaroo (chick)
- **Difficulty:** Medium (5.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat
2. Back: nobody
3. Over: chick, kangaroo
4. Back: nobody
5. Over: 2 dog

### 107. raccoon-and-hens

- **Items:** corn, cheese, 2 hen, raccoon
- **Seats:** 2
- **Pairs:** hen eats corn, raccoon eats corn (not when another animal is there), raccoon eats cheese (not when another animal is there)
- **Difficulty:** Medium (6.0)
- **Same puzzle as:** none
- **Same shape as:** 186 (raccoon-and-mouse)

A best solution:

1. Over: corn, raccoon
2. Back: corn
3. Over: 2 hen
4. Back: nobody
5. Over: corn, cheese

### 108. lion-sheep-hens

- **Items:** 2 sheep, corn, 2 hen, lion
- **Seats:** 3
- **Pairs:** sheep eats corn, hen eats corn
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: nobody
3. Over: 2 sheep, hen
4. Back: corn, lion
5. Over: hen, corn, lion

### 109. lion-and-geese

- **Items:** fox, 2 goose, elephant, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (5.9)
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

### 110. skunk-fox-dog-cats

- **Items:** fox, dog, 2 cat, skunk
- **Seats:** 2
- **Pairs:** dog chases cat
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 cat
2. Back: nobody
3. Over: skunk
4. Back: nobody
5. Over: fox, dog

### 111. three-cats-chick

- **Items:** 3 cat, chick
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (6.5)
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

### 112. trade-wolf-and-dogs

- **Items:** wolf, 2 dog, cat, 4 budgie
- **Starts across the river:** wolf
- **Seats:** 1
- **Pairs:** dog chases cat
- **Flies to the other shore when left with wolf, dog, cat:** 4 budgie
- **Difficulty:** Medium (5.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: wolf
3. Over: dog
4. Back: cat
5. Over: dog
6. Back: nobody
7. Over: cat

### 113. sparrow-elephant-chick

- **Items:** corn, mouse, chick, elephant, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, mouse chases elephant
- **Never without an animal beside it:** chick
- **Takes no seat beside an elephant:** sparrow
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, sparrow
2. Back: nobody
3. Over: mouse, chick
4. Back: mouse
5. Over: corn, mouse

### 114. wolves-and-hen

- **Items:** 2 wolf, sheep, corn, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** 36 (fox-and-hen)

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: 2 wolf
4. Back: sheep
5. Over: sheep, corn

### 115. classic-cat-owl

- **Items:** wolf, goat, cabbage, cat, owl
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Never left with two other animals:** owl
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, owl
2. Back: nobody
3. Over: cabbage, cat
4. Back: goat
5. Over: wolf, goat

### 116. four-raccoons

- **Items:** corn, 4 raccoon
- **Seats:** 1
- **Pairs:** raccoon eats corn (not when another animal is there)
- **Difficulty:** Medium (6.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: raccoon
2. Back: nobody
3. Over: raccoon
4. Back: nobody
5. Over: corn
6. Back: nobody
7. Over: raccoon
8. Back: nobody
9. Over: raccoon

### 117. lion-geese-corn

- **Items:** corn, fox, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.3)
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

### 118. chain-cow

- **Items:** dog, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.4)
- **Same puzzle as:** none
- **Same shape as:** 235 (two-dogs-cow)

A best solution:

1. Over: cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 119. double-classic

- **Items:** 2 wolf, 2 goat, 2 cabbage
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** 6 (cat-mouse-cheese), 53 (second-seat)

A best solution:

1. Over: 2 goat
2. Back: nobody
3. Over: 2 wolf
4. Back: 2 goat
5. Over: 2 cabbage
6. Back: nobody
7. Over: 2 goat

### 120. skunk-wolves-corn

- **Items:** 2 wolf, sheep, 2 cabbage, skunk
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats cabbage
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: 2 cabbage, skunk
4. Back: sheep
5. Over: 2 wolf, sheep

### 121. sparrow-elephant-mice

- **Items:** corn, 2 mouse, elephant, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, mouse chases elephant
- **Takes no seat beside an elephant:** sparrow
- **Difficulty:** Medium (6.7)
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

### 122. lion-dog-elephant

- **Items:** wolf, sheep, dog, elephant, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there)
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Medium (6.4)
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

### 123. hen-cat-mouse-chick

- **Items:** corn, hen, cat, mouse, chick
- **Seats:** 2
- **Pairs:** hen eats corn, cat eats mouse, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, cat
2. Back: nobody
3. Over: mouse, chick
4. Back: cat
5. Over: corn, cat

### 124. corn-hens-owl-two-seats

- **Items:** 2 corn, 2 hen, owl
- **Seats:** 2
- **Pairs:** hen eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Medium (6.4)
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

### 125. dog-and-cat

- **Items:** wolf, sheep, dog, cat
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Difficulty:** Medium (6.5)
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

### 126. fox-hen-skunk-owl

- **Items:** corn, fox, hen, skunk, owl
- **Seats:** 2
- **Pairs:** fox eats hen, hen eats corn
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, owl
2. Back: nobody
3. Over: corn, skunk
4. Back: hen
5. Over: fox, hen

### 127. trade-four-roosters

- **Items:** hen, dog, 4 rooster
- **Starts across the river:** hen, dog
- **Seats:** 3
- **Pairs:** two roosters quarrel
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 3 rooster
2. Back: hen, 2 rooster
3. Over: 2 rooster
4. Back: dog, 2 rooster
5. Over: 3 rooster

### 128. lion-sheep-owl

- **Items:** 2 sheep, 2 corn, owl, lion
- **Seats:** 3
- **Pairs:** sheep eats corn
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, lion
2. Back: lion
3. Over: 2 corn, lion
4. Back: 2 sheep
5. Over: 2 sheep, owl

### 129. skunk-farm-geese

- **Items:** sheep, corn, fox, skunk, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), sheep eats corn, goose eats corn
- **Never with an animal beside it:** skunk
- **Difficulty:** Medium (6.8)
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

### 130. lion-dog-chain

- **Items:** wolf, sheep, dog, cat, mouse, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, lion
2. Back: cat
3. Over: sheep, dog, mouse
4. Back: lion
5. Over: wolf, cat, lion

### 131. trade-roosters-and-corn

- **Items:** corn, skunk, 2 rooster, owl
- **Starts across the river:** corn
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Medium (6.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: rooster, owl
2. Back: corn
3. Over: corn, skunk
4. Back: corn, owl
5. Over: rooster, owl

### 132. home-dog-and-cats

- **Items:** dog, 2 cat, mouse, cheese
- **Home already:** dog
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, cheese
2. Back: mouse
3. Over: 2 cat
4. Back: dog
5. Over: dog, mouse

### 133. trade-donkey-lion-owl

- **Items:** corn, cow, owl, lion, donkey
- **Starts across the river:** cow, donkey
- **Seats:** 2
- **Pairs:** donkey eats corn
- **Never without food beside it:** donkey
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: owl
2. Back: cow
3. Over: lion
4. Back: owl, lion
5. Over: corn, lion
6. Back: corn, donkey
7. Over: corn, owl

### 134. trade-budgie-and-donkey

- **Items:** 2 corn, 2 dog, donkey, budgie
- **Starts across the river:** 2 dog
- **Seats:** 2
- **Pairs:** budgie eats corn, donkey eats corn
- **Never without food beside it:** donkey
- **Flies to the other shore when left with dog:** budgie
- **Difficulty:** Medium (6.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 corn
2. Back: 2 dog
3. Over: nobody
4. Back: corn, budgie
5. Over: corn, donkey

### 135. trade-kangaroo-and-roosters

- **Items:** mouse, 2 rooster, elephant, kangaroo
- **Starts across the river:** mouse, elephant, kangaroo
- **Seats:** 2
- **Pairs:** two roosters quarrel, mouse chases elephant
- **Hides one small animal:** kangaroo (mouse)
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: rooster
2. Back: elephant
3. Over: nobody
4. Back: mouse, kangaroo
5. Over: rooster

### 136. two-chains-cow

- **Items:** wolf, goat, cabbage, cat, mouse, cheese, cow
- **Seats:** 3
- **Pairs:** wolf eats goat, goat eats cabbage, cat eats mouse, mouse eats cheese
- **Difficulty:** Medium (6.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: goat, cat, cheese
2. Back: nobody
3. Over: cow
4. Back: nobody
5. Over: wolf, cabbage, mouse

### 137. home-budgie-and-corn

- **Items:** 2 corn, dog, budgie
- **Home already:** budgie
- **Seats:** 1
- **Pairs:** budgie eats corn
- **Flies to the other shore when left with dog:** budgie
- **Difficulty:** Medium (6.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: budgie
3. Over: corn
4. Back: budgie
5. Over: dog
6. Back: nobody
7. Over: budgie

### 138. elephant-two-cheeses

- **Items:** 2 mouse, 2 cheese, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Difficulty:** Medium (6.6)
- **Same puzzle as:** none
- **Same shape as:** 48 (mouse-cheese-elephant)

A best solution:

1. Over: 2 mouse
2. Back: nobody
3. Over: elephant
4. Back: 2 mouse
5. Over: 2 cheese
6. Back: nobody
7. Over: 2 mouse

### 139. two-wolves-dog

- **Items:** 2 wolf, sheep, goat, dog
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), wolf eats goat (not when a dog is there)
- **Difficulty:** Medium (6.8)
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

### 140. sparrow-and-chicks

- **Items:** corn, 2 cow, 2 chick, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn
- **Never without an animal beside it:** 2 chick
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Medium (6.9)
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

### 141. lion-skunk-corn

- **Items:** goat, 2 cabbage, skunk, lion
- **Seats:** 2
- **Pairs:** goat eats cabbage
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Medium (6.9)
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

### 142. six-mice-cat

- **Items:** cat, 6 mouse
- **Seats:** 3
- **Pairs:** cat eats mouse
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** 62 (sheep-and-hens)

A best solution:

1. Over: cat, 2 mouse
2. Back: cat
3. Over: cat, 2 mouse
4. Back: cat
5. Over: cat, 2 mouse

### 143. cats-and-hen

- **Items:** corn, hen, 3 cat, 2 chick
- **Seats:** 3
- **Pairs:** hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: hen, 2 chick
2. Back: nobody
3. Over: 3 cat
4. Back: 2 chick
5. Over: corn, 2 chick

### 144. trade-sparrow-elephant

- **Items:** corn, mouse, elephant, lion, sparrow
- **Starts across the river:** sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, mouse chases elephant
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, lion
2. Back: mouse, sparrow
3. Over: elephant, sparrow
4. Back: sparrow
5. Over: corn, mouse

### 145. two-chicks-farm

- **Items:** wolf, 2 sheep, 2 corn, hen, 2 chick
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Medium (6.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 sheep, hen
2. Back: nobody
3. Over: 2 chick
4. Back: nobody
5. Over: wolf, 2 corn

### 146. lion-and-owl

- **Items:** sheep, corn, elephant, owl, lion
- **Seats:** 2
- **Pairs:** sheep eats corn
- **Never left with two other animals:** owl
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.0)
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

### 147. hen-dog-three-chicks

- **Items:** hen, dog, cat, 3 chick
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Medium (6.9)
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

### 148. trade-raccoon-and-fox

- **Items:** 2 corn, fox, mouse, raccoon
- **Starts across the river:** fox, mouse
- **Seats:** 1
- **Pairs:** raccoon eats corn (not when another animal is there)
- **Difficulty:** Hard (7.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: raccoon
2. Back: fox
3. Over: corn
4. Back: raccoon
5. Over: corn
6. Back: mouse
7. Over: raccoon

### 149. lion-three-sheep

- **Items:** wolf, 3 sheep, owl, lion
- **Seats:** 3
- **Pairs:** wolf eats sheep
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf, owl, lion
2. Back: lion
3. Over: 3 sheep
4. Back: wolf, owl
5. Over: wolf, owl, lion

### 150. trade-cat-and-mouse

- **Items:** cat, mouse, 2 cheese, elephant
- **Starts across the river:** cat
- **Seats:** 2
- **Pairs:** cat eats mouse, mouse chases elephant, mouse eats cheese
- **Difficulty:** Hard (7.0)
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

### 151. geese-and-owl

- **Items:** fox, 2 goose, owl
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Difficulty:** Hard (7.0)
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

### 152. roosters-dog-cow

- **Items:** corn, dog, cat, cow, 2 rooster
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel, dog chases cat
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, 2 rooster
2. Back: rooster
3. Over: cow, rooster
4. Back: rooster
5. Over: corn, dog, rooster

### 153. lion-corn-mice

- **Items:** sheep, cabbage, 2 mouse, elephant, lion
- **Seats:** 3
- **Pairs:** sheep eats cabbage, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cabbage, 2 mouse
2. Back: nobody
3. Over: elephant, lion
4. Back: 2 mouse
5. Over: sheep, 2 mouse

### 154. trade-lion-and-owl

- **Items:** 2 sheep, corn, hen, owl, lion
- **Starts across the river:** lion
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, owl
2. Back: lion
3. Over: sheep, lion
4. Back: corn, lion
5. Over: sheep, hen
6. Back: owl
7. Over: corn, owl

### 155. raccoon-cows-sparrow

- **Items:** corn, 2 cow, sparrow, raccoon
- **Seats:** 2
- **Pairs:** sparrow eats corn, raccoon eats corn (not when another animal is there)
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: corn, raccoon
4. Back: sparrow
5. Over: cow, sparrow

### 156. cat-chicks-elephant

- **Items:** cat, mouse, 2 chick, elephant
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse chases elephant
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Hard (7.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse
3. Over: elephant
4. Back: nobody
5. Over: 2 chick
6. Back: cat
7. Over: cat, mouse

### 157. farm

- **Items:** wolf, sheep, corn, fox, hen
- **Seats:** 2
- **Pairs:** wolf eats sheep, fox eats hen, sheep eats corn, hen eats corn
- **Difficulty:** Hard (7.2)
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

### 158. kangaroo-and-sparrow

- **Items:** 2 corn, cat, cow, sparrow, kangaroo
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Hides one small animal:** kangaroo (sparrow)
- **Difficulty:** Hard (7.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cow, sparrow
2. Back: nobody
3. Over: corn, kangaroo
4. Back: nobody
5. Over: corn, cat

### 159. hens-and-elephant

- **Items:** fox, 2 hen, mouse, elephant
- **Seats:** 2
- **Pairs:** fox eats hen, mouse chases elephant
- **Difficulty:** Hard (7.2)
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

### 160. trade-roosters-and-skunk

- **Items:** 2 corn, cow, skunk, 2 rooster
- **Starts across the river:** cow, skunk
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: 2 rooster
2. Back: cow, rooster
3. Over: 2 corn
4. Back: 2 corn, skunk
5. Over: 2 corn, rooster

### 161. lion-dog-mice-cheese

- **Items:** dog, cat, 2 mouse, cheese, lion
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, cheese, lion
2. Back: lion
3. Over: dog, 2 mouse
4. Back: cat, cheese
5. Over: cat, cheese, lion

### 162. skunk-three-cats

- **Items:** 3 cat, 2 chick, skunk
- **Seats:** 2
- **Pairs:** cat eats chick
- **Never without an animal beside it:** 2 chick
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.5)
- **Same puzzle as:** none
- **Same shape as:** 45 (cat-cow-chick), 83 (skunk-cat-cow)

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

### 163. lion-dog-cat

- **Items:** wolf, sheep, dog, cat, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.7)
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

### 164. lion-cheeses-chick

- **Items:** mouse, 3 cheese, chick, lion
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, lion
2. Back: lion
3. Over: cheese, lion
4. Back: mouse
5. Over: 2 cheese
6. Back: nobody
7. Over: mouse, chick

### 165. budgie-wolf-two-corn

- **Items:** wolf, sheep, 2 corn, budgie
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, budgie eats corn
- **Flies to the other shore when left with wolf:** budgie
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, corn
2. Back: sheep, budgie
3. Over: wolf, corn
4. Back: nobody
5. Over: sheep, budgie

### 166. lion-cow-skunk-owl

- **Items:** cow, skunk, owl, lion
- **Seats:** 2
- **Pairs:** none
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Hard (7.5)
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

### 167. home-dog-and-budgies

- **Items:** dog, mouse, cow, elephant, 2 budgie
- **Home already:** dog
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Flies to the other shore when left with dog:** 2 budgie
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant
2. Back: dog
3. Over: cow
4. Back: nobody
5. Over: dog, mouse

### 168. trade-kangaroo-and-dog

- **Items:** dog, cat, mouse, cheese, kangaroo
- **Starts across the river:** mouse, cheese, kangaroo
- **Seats:** 1
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Hides one small animal:** kangaroo (mouse)
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat
2. Back: mouse
3. Over: nobody
4. Back: kangaroo
5. Over: nobody
6. Back: cheese
7. Over: dog

### 169. farm-dog-chick

- **Items:** wolf, sheep, corn, hen, dog, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (7.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: dog, chick
4. Back: nobody
5. Over: wolf, corn

### 170. home-owl-and-lions

- **Items:** owl, 2 elephant, 4 lion
- **Home already:** owl
- **Seats:** 3
- **Pairs:** none
- **Never left with two other animals:** owl
- **Never left with another animal:** 4 lion (unless 2 elephant is there)
- **Difficulty:** Hard (7.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: elephant, lion
2. Back: owl
3. Over: 3 lion
4. Back: nobody
5. Over: owl, elephant

### 171. dog-chain

- **Items:** wolf, sheep, dog, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (7.7)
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

### 172. skunk-three-corn

- **Items:** sheep, 3 corn, hen, skunk
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never with an animal beside it:** skunk
- **Difficulty:** Hard (7.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, hen
2. Back: nobody
3. Over: corn, skunk
4. Back: sheep, hen
5. Over: 2 corn
6. Back: nobody
7. Over: sheep, hen

### 173. two-hens-chick-cow

- **Items:** sheep, corn, 2 hen, cow, chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (7.9)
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

### 174. donkey-dog-and-cats

- **Items:** corn, dog, 2 cat, donkey
- **Seats:** 2
- **Pairs:** donkey eats corn, dog chases cat
- **Never without food beside it:** donkey
- **Difficulty:** Hard (7.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, dog
2. Back: nobody
3. Over: 2 cat
4. Back: corn, dog
5. Over: corn, donkey
6. Back: corn
7. Over: corn, dog

### 175. geese-two-foxes

- **Items:** corn, 2 fox, hen, 2 goose
- **Seats:** 2
- **Pairs:** fox eats hen, fox eats goose (not when another goose is there), hen eats corn, goose eats corn
- **Difficulty:** Hard (8.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, hen
2. Back: hen
3. Over: 2 fox
4. Back: nobody
5. Over: 2 goose
6. Back: corn
7. Over: corn, hen

### 176. dog-three-cats

- **Items:** dog, 3 cat, cheese, chick
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.0)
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

### 177. trade-wolves-and-roosters

- **Items:** 2 wolf, sheep, corn, 2 rooster
- **Starts across the river:** corn
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Hard (8.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, rooster
2. Back: corn
3. Over: wolf, rooster
4. Back: sheep, rooster
5. Over: wolf, corn
6. Back: corn
7. Over: sheep, rooster

### 178. lion-cats-cheese-elephant

- **Items:** 2 cat, mouse, cheese, elephant, lion
- **Seats:** 3
- **Pairs:** cat eats mouse, mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (8.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, cheese, lion
2. Back: mouse
3. Over: mouse, elephant
4. Back: mouse
5. Over: 2 cat, mouse

### 179. double-chick

- **Items:** 2 wolf, 2 sheep, corn, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.1)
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

### 180. lion-mice-chick

- **Items:** 2 mouse, chick, elephant, lion
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Hard (8.1)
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

### 181. dog-and-mouse

- **Items:** wolf, sheep, dog, mouse, cheese
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), mouse eats cheese
- **Difficulty:** Hard (8.2)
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

### 182. two-chains

- **Items:** wolf, goat, cabbage, cat, mouse, cheese
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.2)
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

### 183. fox-cats-geese

- **Items:** fox, 2 cat, mouse, 2 cheese, 2 goose
- **Seats:** 3
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: mouse, 2 goose
2. Back: nobody
3. Over: 2 cat, cheese
4. Back: mouse
5. Over: fox, cheese, mouse

### 184. trade-lion-sheep-chick

- **Items:** 2 sheep, cabbage, cat, chick, lion
- **Starts across the river:** lion
- **Seats:** 2
- **Pairs:** sheep eats cabbage, cat eats chick
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Hard (8.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cabbage, cat
2. Back: lion
3. Over: sheep, lion
4. Back: cabbage, lion
5. Over: sheep, chick
6. Back: cat
7. Over: cabbage, cat

### 185. fox-cat-cow

- **Items:** fox, hen, cat, mouse, cheese, cow
- **Seats:** 2
- **Pairs:** fox eats hen, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.5)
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

### 186. raccoon-and-mouse

- **Items:** corn, mouse, 3 cheese, raccoon
- **Seats:** 2
- **Pairs:** mouse eats cheese, raccoon eats corn (not when another animal is there), raccoon eats cheese (not when another animal is there)
- **Difficulty:** Hard (8.4)
- **Same puzzle as:** none
- **Same shape as:** 107 (raccoon-and-hens)

A best solution:

1. Over: mouse, raccoon
2. Back: nobody
3. Over: 2 cheese
4. Back: mouse, raccoon
5. Over: corn, cheese
6. Back: nobody
7. Over: mouse, raccoon

### 187. dog-cat-chick-cow

- **Items:** wolf, sheep, dog, cat, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.8)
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

### 188. budgie-mice-elephant

- **Items:** corn, cat, 2 mouse, elephant, budgie
- **Seats:** 3
- **Pairs:** budgie eats corn, cat eats mouse, mouse chases elephant
- **Flies to the other shore when left with cat:** budgie
- **Difficulty:** Hard (8.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, 2 mouse
2. Back: budgie
3. Over: cat, elephant
4. Back: 2 mouse
5. Over: 2 mouse, budgie

### 189. trade-hen-and-owl

- **Items:** 3 sheep, corn, hen, owl
- **Starts across the river:** hen
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn
- **Never left with two other animals:** owl
- **Difficulty:** Hard (8.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, owl
2. Back: hen
3. Over: sheep, hen
4. Back: corn, owl
5. Over: 2 sheep
6. Back: hen
7. Over: corn, owl

### 190. trade-donkey-and-sheep

- **Items:** corn, sheep, mouse, lion, donkey
- **Starts across the river:** sheep
- **Seats:** 2
- **Pairs:** sheep eats corn, donkey eats corn
- **Never without food beside it:** donkey
- **Never left with another animal:** lion
- **Difficulty:** Hard (8.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: sheep
3. Over: sheep, mouse
4. Back: corn, lion
5. Over: corn, donkey
6. Back: corn, sheep
7. Over: corn, lion

### 191. dog-two-mice

- **Items:** hen, dog, cat, 2 mouse, cheese
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Hard (8.8)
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

### 192. wolf-cats-chick

- **Items:** wolf, 2 sheep, 2 cat, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf, chick
2. Back: nobody
3. Over: 2 cat
4. Back: wolf, chick
5. Over: 2 sheep
6. Back: nobody
7. Over: wolf, chick

### 193. home-cat-and-cow

- **Items:** sheep, corn, cat, cow, 4 budgie
- **Home already:** cat
- **Seats:** 2
- **Pairs:** sheep eats corn, budgie eats corn
- **Flies to the other shore when left with cat:** 4 budgie
- **Difficulty:** Hard (8.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep, corn
2. Back: corn, cat
3. Over: cow
4. Back: nobody
5. Over: corn, cat

### 194. roosters-and-elephant

- **Items:** corn, hen, mouse, 2 rooster, elephant
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel, mouse chases elephant
- **Difficulty:** Hard (8.8)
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

### 195. home-mouse-and-wolves

- **Items:** 2 wolf, sheep, corn, mouse, elephant
- **Home already:** mouse
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, mouse chases elephant
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: wolf, sheep
2. Back: sheep
3. Over: wolf, corn
4. Back: nobody
5. Over: elephant
6. Back: mouse
7. Over: sheep, mouse

### 196. trade-lion-hen-cat

- **Items:** hen, cat, cow, skunk, lion
- **Starts across the river:** cow, skunk
- **Seats:** 2
- **Pairs:** none
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Hard (8.9)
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

### 197. fox-cat-geese

- **Items:** fox, cat, mouse, 2 goose
- **Seats:** 1
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse
- **Difficulty:** Very hard (9.0)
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

### 198. trade-raccoon-donkey-lion

- **Items:** corn, wolf, lion, donkey, raccoon
- **Starts across the river:** raccoon
- **Seats:** 2
- **Pairs:** donkey eats corn, raccoon eats corn (not when another animal is there)
- **Never without food beside it:** donkey
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: raccoon
3. Over: wolf, raccoon
4. Back: corn, lion
5. Over: corn, donkey
6. Back: corn, raccoon
7. Over: corn, lion

### 199. sparrow-corn-lion

- **Items:** corn, cat, cow, lion, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.0)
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

### 200. trade-wolf

- **Items:** wolf, sheep, 2 corn, dog
- **Starts across the river:** wolf
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn
- **Difficulty:** Very hard (9.1)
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

### 201. dog-cat-mouse

- **Items:** wolf, goat, dog, cat, mouse
- **Seats:** 1
- **Pairs:** wolf eats goat (not when a dog is there), dog chases cat, cat eats mouse
- **Difficulty:** Very hard (9.2)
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

### 202. dogs-and-cats

- **Items:** wolf, sheep, 2 dog, 2 cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Difficulty:** Very hard (9.2)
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

### 203. farm-dog

- **Items:** wolf, sheep, corn, hen, dog, cat
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, hen eats corn, dog chases cat
- **Difficulty:** Very hard (9.2)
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

### 204. trade-chick-and-mice

- **Items:** cat, 3 mouse, cow, chick
- **Starts across the river:** chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Hard (8.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, mouse
2. Back: mouse, chick
3. Over: cow
4. Back: nobody
5. Over: 2 mouse
6. Back: cat
7. Over: cat, mouse

### 205. lion-big-loop

- **Items:** 2 dog, cat, 2 mouse, elephant, lion
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (9.4)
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

### 206. geese-corn-cow

- **Items:** corn, fox, mouse, cheese, cow, 2 goose
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), goose eats corn, mouse eats cheese
- **Difficulty:** Very hard (9.4)
- **Same puzzle as:** none
- **Same shape as:** none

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

### 207. hens-cats-chicks

- **Items:** corn, 2 hen, 2 cat, mouse, 2 chick
- **Seats:** 3
- **Pairs:** hen eats corn, cat eats mouse, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (9.5)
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

### 208. geese-and-hens

- **Items:** 2 corn, fox, 2 hen, cat, 2 goose
- **Seats:** 3
- **Pairs:** fox eats hen, fox eats goose (not when another goose is there), hen eats corn, goose eats corn
- **Difficulty:** Very hard (9.6)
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

### 209. finale

- **Items:** 2 wolf, 2 goat, cabbage, 2 cow
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats cabbage
- **Difficulty:** Very hard (9.6)
- **Same puzzle as:** none
- **Same shape as:** 30 (first-skunk), 58 (classic-cow)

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

### 210. home-mouse-and-lion

- **Items:** mouse, 2 cheese, cow, chick, lion
- **Home already:** mouse
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion
- **Difficulty:** Very hard (9.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: chick, lion
2. Back: lion
3. Over: cow
4. Back: nobody
5. Over: 2 cheese
6. Back: mouse
7. Over: mouse, lion

### 211. skunk-two-chains

- **Items:** dog, 2 cat, 2 mouse, 2 cheese, skunk
- **Seats:** 3
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (9.9)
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

### 212. trade-budgie-and-dogs

- **Items:** sheep, corn, hen, 2 dog, budgie
- **Starts across the river:** sheep, 2 dog
- **Seats:** 1
- **Pairs:** sheep eats corn, hen eats corn, budgie eats corn
- **Flies to the other shore when left with dog:** budgie
- **Difficulty:** Very hard (10.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn
2. Back: sheep
3. Over: nobody
4. Back: dog
5. Over: hen
6. Back: corn
7. Over: sheep
8. Back: dog
9. Over: nobody
10. Back: sheep
11. Over: corn

### 213. sparrow-elephant-skunk

- **Items:** 2 mouse, skunk, elephant, lion, sparrow
- **Seats:** 2
- **Pairs:** mouse chases elephant
- **Never with an animal beside it:** skunk
- **Takes no seat beside an elephant:** sparrow
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (9.9)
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

### 214. hens-dog-mice

- **Items:** corn, 2 hen, dog, cat, 2 mouse, cheese
- **Seats:** 3
- **Pairs:** hen eats corn, dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.0)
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

### 215. mice-chicks-cow

- **Items:** cat, 2 mouse, cheese, cow, 2 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (10.0)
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

### 216. trade-kangaroo-and-wolf

- **Items:** wolf, sheep, corn, 2 hen, kangaroo
- **Starts across the river:** wolf, 2 hen
- **Seats:** 1
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Hides one small animal:** kangaroo (hen)
- **Difficulty:** Very hard (10.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: wolf
3. Over: nobody
4. Back: hen
5. Over: wolf
6. Back: sheep
7. Over: corn
8. Back: hen
9. Over: kangaroo
10. Back: wolf
11. Over: sheep

### 217. farm-two-dogs

- **Items:** wolf, goat, corn, hen, 2 dog, 2 cat
- **Seats:** 3
- **Pairs:** wolf eats goat (not when a dog is there), goat eats corn, hen eats corn, dog chases cat
- **Difficulty:** Very hard (10.3)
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

### 218. dog-two-cats-mice

- **Items:** wolf, sheep, dog, 2 cat, 2 mouse, cheese
- **Seats:** 3
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (10.3)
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

### 219. elephant-cow-skunk

- **Items:** 2 mouse, cheese, cow, skunk, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (10.4)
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

### 220. donkeys-wolves-sheep

- **Items:** corn, 2 wolf, sheep, 2 donkey
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, donkey eats corn
- **Never without food beside it:** 2 donkey
- **Difficulty:** Very hard (10.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, sheep
2. Back: sheep
3. Over: 2 wolf
4. Back: corn
5. Over: corn, donkey
6. Back: corn
7. Over: corn, donkey
8. Back: corn
9. Over: corn, sheep

### 221. chicks-and-cheese

- **Items:** cat, mouse, 2 cheese, 3 chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Very hard (10.7)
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

### 222. cats-skunk-owl

- **Items:** dog, 2 cat, cow, skunk, owl
- **Seats:** 2
- **Pairs:** dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (10.8)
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

### 223. sparrow-two-mice

- **Items:** cat, 2 mouse, cheese, 2 cow, sparrow
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats sparrow, mouse eats cheese
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Very hard (10.8)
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

### 224. farm-chicks-cheese

- **Items:** sheep, corn, hen, cat, 2 cheese, 2 chick
- **Seats:** 2
- **Pairs:** sheep eats corn, hen eats corn, cat eats chick
- **Never without an animal beside it:** 2 chick
- **Difficulty:** Very hard (10.9)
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

### 225. home-owl-and-wolves

- **Items:** 2 wolf, sheep, 2 dog, cat, owl
- **Home already:** owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (11.1)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: dog, cat
2. Back: cat
3. Over: sheep, dog
4. Back: owl
5. Over: 2 wolf
6. Back: nobody
7. Over: cat, owl

### 226. roosters-cats-chick

- **Items:** 2 corn, 2 cat, cheese, chick, 2 rooster
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel, cat eats chick
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.3)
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

### 227. roosters-and-owl

- **Items:** corn, hen, cat, cow, 2 rooster, owl
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (11.3)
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

### 228. two-cats-cow

- **Items:** hen, 2 cat, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** cat eats mouse, cat eats chick, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.4)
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

### 229. roosters-wolves-cow

- **Items:** 2 wolf, sheep, 2 corn, cow, 2 rooster
- **Seats:** 3
- **Pairs:** wolf eats sheep, sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (11.6)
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

### 230. roosters-hens-cow

- **Items:** 2 corn, 2 hen, cow, chick, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (11.6)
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

### 231. home-budgie-and-skunk

- **Items:** sheep, corn, 2 cat, cow, skunk, budgie
- **Home already:** budgie
- **Seats:** 2
- **Pairs:** sheep eats corn, budgie eats corn
- **Never with an animal beside it:** skunk
- **Flies to the other shore when left with cat:** budgie
- **Difficulty:** Very hard (11.6)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, skunk
2. Back: budgie
3. Over: 2 cat
4. Back: nobody
5. Over: cow
6. Back: nobody
7. Over: sheep, budgie

### 232. sparrow-wolf-skunk

- **Items:** wolf, corn, cat, 2 cow, skunk, sparrow
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Never with an animal beside it:** skunk
- **Takes no seat beside a cow:** sparrow
- **Difficulty:** Very hard (11.7)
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

### 233. roosters-farm

- **Items:** corn, hen, dog, mouse, 2 cheese, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel, mouse eats cheese
- **Difficulty:** Very hard (11.6)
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

### 234. trade-chick-and-elephant

- **Items:** mouse, cheese, cow, chick, elephant, lion
- **Starts across the river:** chick, elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never without an animal beside it:** chick
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (11.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cheese, lion
2. Back: chick, lion
3. Over: lion
4. Back: elephant
5. Over: mouse
6. Back: cheese, lion
7. Over: cow
8. Back: nobody
9. Over: cheese, lion

### 235. two-dogs-cow

- **Items:** 2 dog, cat, mouse, 2 cheese, cow
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (11.9)
- **Same puzzle as:** none
- **Same shape as:** 118 (chain-cow)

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

### 236. elephant-cats-cheeses

- **Items:** dog, 2 cat, mouse, 2 cheese, elephant
- **Seats:** 2
- **Pairs:** dog chases cat, cat eats mouse, mouse chases elephant, mouse eats cheese
- **Difficulty:** Very hard (12.1)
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

### 237. home-dogs-and-owl

- **Items:** 2 dog, cat, 2 cow, owl
- **Home already:** 2 dog
- **Seats:** 2
- **Pairs:** dog chases cat
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (12.0)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, owl
2. Back: 2 dog
3. Over: cow
4. Back: owl
5. Over: 2 dog
6. Back: cat
7. Over: cow
8. Back: nobody
9. Over: cat, owl

### 238. trade-raccoon-and-dog

- **Items:** wolf, sheep, 2 corn, dog, raccoon
- **Starts across the river:** wolf, raccoon
- **Seats:** 1
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, raccoon eats corn (not when another animal is there)
- **Difficulty:** Very hard (12.2)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: wolf
3. Over: nobody
4. Back: raccoon
5. Over: corn
6. Back: sheep
7. Over: corn
8. Back: nobody
9. Over: wolf
10. Back: nobody
11. Over: dog
12. Back: wolf
13. Over: sheep

### 239. sparrow-cats-cows-lion

- **Items:** 2 cat, 2 cow, lion, sparrow
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.1)
- **Same puzzle as:** none
- **Same shape as:** 91 (sparrow-lion-two-seats)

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

### 240. two-hens-two-wolves

- **Items:** 2 wolf, sheep, corn, 2 hen, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.4)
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

### 241. budgie-cats-skunk

- **Items:** 2 corn, 2 cat, mouse, skunk, budgie
- **Seats:** 2
- **Pairs:** budgie eats corn, cat eats mouse
- **Never with an animal beside it:** skunk
- **Flies to the other shore when left with cat:** budgie
- **Difficulty:** Very hard (11.9)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, mouse
2. Back: budgie
3. Over: corn, skunk
4. Back: budgie
5. Over: 2 cat
6. Back: mouse
7. Over: mouse, budgie

### 242. home-cat-and-sparrow

- **Items:** corn, cat, 2 cow, lion, sparrow
- **Home already:** cat
- **Seats:** 2
- **Pairs:** sparrow eats corn, cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.3)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: cat
3. Over: cow, sparrow
4. Back: lion, sparrow
5. Over: cat, lion
6. Back: lion
7. Over: cow, sparrow
8. Back: sparrow
9. Over: lion, sparrow

### 243. lion-geese-cows

- **Items:** fox, 2 cow, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.5)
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

### 244. donkey-hen-cow-lion

- **Items:** corn, wolf, hen, cow, lion, donkey
- **Seats:** 2
- **Pairs:** hen eats corn, donkey eats corn
- **Never without food beside it:** donkey
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.4)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: nobody
3. Over: cow
4. Back: lion
5. Over: wolf, lion
6. Back: lion
7. Over: hen, lion
8. Back: corn, lion
9. Over: corn, donkey
10. Back: corn
11. Over: corn, lion

### 245. roosters-three-chicks

- **Items:** 2 corn, 3 chick, 2 rooster
- **Seats:** 2
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never without an animal beside it:** 3 chick
- **Difficulty:** Very hard (12.2)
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

### 246. farm-chick-cow

- **Items:** 2 wolf, sheep, 2 corn, hen, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats corn, hen eats corn
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.7)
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

### 247. kangaroo-wolf-and-cat

- **Items:** wolf, sheep, cat, mouse, 2 cheese, kangaroo
- **Seats:** 1
- **Pairs:** wolf eats sheep, cat eats mouse, mouse eats cheese
- **Hides one small animal:** kangaroo (mouse)
- **Difficulty:** Very hard (12.8)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: sheep
2. Back: nobody
3. Over: mouse
4. Back: nobody
5. Over: kangaroo
6. Back: nobody
7. Over: cat
8. Back: nobody
9. Over: cheese
10. Back: nobody
11. Over: cheese
12. Back: nobody
13. Over: wolf

### 248. lion-cats-cows-owl

- **Items:** dog, 2 cat, 2 cow, owl, lion
- **Seats:** 3
- **Pairs:** dog chases cat
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (13.2)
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

### 249. chick-and-mice

- **Items:** 2 wolf, goat, corn, 2 mouse, cheese, chick
- **Seats:** 2
- **Pairs:** wolf eats goat, goat eats corn, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (12.8)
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

### 250. lion-roosters-mouse

- **Items:** 2 corn, mouse, cow, 2 rooster, lion
- **Seats:** 3
- **Pairs:** rooster eats corn, two roosters quarrel
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.8)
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

### 251. dog-skunk-owl

- **Items:** wolf, sheep, hen, dog, cat, skunk, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (13.3)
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

### 252. roosters-two-sheep

- **Items:** wolf, 2 sheep, corn, dog, 2 rooster
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (13.5)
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

### 253. lion-geese-owl

- **Items:** fox, cat, 2 goose, owl, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never left with two other animals:** owl
- **Never left with another animal:** lion
- **Difficulty:** Very hard (13.2)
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

### 254. roosters-hens-skunk

- **Items:** 2 corn, 2 hen, cow, skunk, 2 rooster
- **Seats:** 3
- **Pairs:** hen eats corn, rooster eats corn, two roosters quarrel
- **Never with an animal beside it:** skunk
- **Difficulty:** Very hard (13.4)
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

### 255. trade-geese-and-skunk

- **Items:** fox, cow, skunk, 2 goose, lion
- **Starts across the river:** fox, cow, skunk
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there)
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (12.8)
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

### 256. chick-mouse-cow

- **Items:** 2 wolf, sheep, cabbage, mouse, cheese, cow, chick
- **Seats:** 2
- **Pairs:** wolf eats sheep, sheep eats cabbage, mouse eats cheese
- **Never without an animal beside it:** chick
- **Difficulty:** Very hard (13.6)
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

### 257. roosters-guard-dog

- **Items:** wolf, sheep, corn, dog, mouse, 2 rooster
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), sheep eats corn, rooster eats corn, two roosters quarrel
- **Difficulty:** Very hard (13.7)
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

### 258. trade-lion-and-sparrow

- **Items:** sheep, cat, 2 cow, lion, sparrow
- **Starts across the river:** sheep, cat
- **Seats:** 2
- **Pairs:** cat eats sparrow
- **Takes no seat beside a cow:** sparrow
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.0)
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

### 259. lion-geese-mice

- **Items:** fox, cat, 2 mouse, 2 goose, lion
- **Seats:** 2
- **Pairs:** fox eats goose (not when another goose is there), cat eats mouse
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.6)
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

### 260. dog-mouse-cheeses

- **Items:** wolf, sheep, hen, dog, cat, mouse, 2 cheese
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat, cat eats mouse, mouse eats cheese
- **Difficulty:** Very hard (13.8)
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

### 261. lion-cows-chicks

- **Items:** mouse, cheese, 2 cow, 2 chick, lion
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never without an animal beside it:** 2 chick
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.8)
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

### 262. trade-lion-and-elephant

- **Items:** mouse, 2 cheese, cow, elephant, lion
- **Starts across the river:** elephant
- **Seats:** 2
- **Pairs:** mouse chases elephant, mouse eats cheese
- **Never left with another animal:** lion (unless elephant is there)
- **Difficulty:** Very hard (14.6)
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

### 263. home-sheep-and-skunk

- **Items:** sheep, 2 corn, cow, skunk, lion
- **Home already:** sheep
- **Seats:** 2
- **Pairs:** sheep eats corn
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.7)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: corn, lion
2. Back: sheep
3. Over: corn, skunk
4. Back: corn, lion
5. Over: sheep, lion
6. Back: corn, lion
7. Over: cow
8. Back: nobody
9. Over: 2 corn
10. Back: sheep
11. Over: sheep, lion

### 264. dog-cow-skunk-owl

- **Items:** wolf, sheep, dog, cat, cow, skunk, owl
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never with an animal beside it:** skunk
- **Never left with two other animals:** owl
- **Difficulty:** Very hard (14.5)
- **Same puzzle as:** none
- **Same shape as:** none

A best solution:

1. Over: cat, owl
2. Back: nobody
3. Over: cow
4. Back: owl
5. Over: sheep, owl
6. Back: owl
7. Over: wolf, dog
8. Back: cat
9. Over: skunk
10. Back: nobody
11. Over: cat, owl

### 265. lion-guard-dog-skunk

- **Items:** wolf, goat, cabbage, dog, cow, skunk, lion
- **Seats:** 2
- **Pairs:** wolf eats goat (not when a dog is there), goat eats cabbage
- **Never with an animal beside it:** skunk
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.8)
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

### 266. lion-dogs-hen-cat

- **Items:** wolf, sheep, hen, 2 dog, cat, lion
- **Seats:** 2
- **Pairs:** wolf eats sheep (not when a dog is there), dog chases cat
- **Never left with another animal:** lion
- **Difficulty:** Very hard (14.9)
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

### 267. lion-cheeses-cows

- **Items:** mouse, 2 cheese, 2 cow, lion
- **Seats:** 2
- **Pairs:** mouse eats cheese
- **Never left with another animal:** lion
- **Difficulty:** Very hard (15.5)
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
