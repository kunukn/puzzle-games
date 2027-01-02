# <img src="public/favicon.svg" width="32" height="32" align="absmiddle" alt="" /> Puslo

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Live](https://img.shields.io/badge/live-puslo.app-blue)](https://www.puslo.app/)

**Turn-based puzzle games, playable without reading.**

## Try it

**[www.puslo.app](https://www.puslo.app/)** · [kunukn.github.io/puzzle-games](https://kunukn.github.io/puzzle-games/)

<img src="docs/qr-live-site.png" alt="QR code that opens www.puslo.app" width="198" />

The two sites have the same games, but each keeps its own progress.

## River Crossing

Help the captain take everyone across the river. The boat is small, and some
passengers can't be left alone together.

**200+ levels**, from very easy to very hard. No time limit, 14 languages, and it
works offline after the first visit.

<p>
  <img src="docs/river-crossing/images/playing.png" width="200" alt="The goat sits in the boat with the captain, while the wolf and the cabbage wait on the shore" />
  <img src="docs/river-crossing/images/lost.png" width="200" alt="The boat has sailed with the cabbage, and a warning sign shows that the wolf eats the goat" />
  <img src="docs/river-crossing/images/double.png" width="200" alt="The first puzzle twice over: two wolves, two goats and two cabbages wait on the shore beside an empty boat" />
  <img src="docs/river-crossing/images/snow.png" width="200" alt="A harder level in the snow: a cow in a boat with a roof, and six more waiting on the shore" />
</p>

Play it: [www.puslo.app/river-crossing](https://www.puslo.app/river-crossing) ·
[GitHub Pages](https://kunukn.github.io/puzzle-games/#/river-crossing)

### How to play

1. Tap who goes in the boat.
2. Tap the sail button on the water. The captain can also sail alone.
3. When the boat sails away, watch the shore it leaves: if one animal eats or
   chases another there, you lose and play the level again.
4. Get everyone to the other side to win. On some levels the two sides trade
   places: a faded picture shows who goes the other way. On others someone is
   on the other side already, and has to come back to help.

### Who can't be left together

<img src="docs/river-crossing/images/everyone.png" width="390" alt="Everyone in the game: captain, corn, cabbage, cheese, mouse, sparrow, budgie, chick, owl, hen, rooster, skunk, cat, goose, fox, raccoon, dog, goat, kangaroo, sheep, wolf, donkey, lion, cow and elephant" />

| Who     | Does what     | To whom         |
| ------- | ------------- | --------------- |
| Wolf    | eats          | sheep           |
| Wolf    | eats          | goat            |
| Fox     | eats          | hen             |
| Fox     | eats          | goose           |
| Sheep   | eats          | corn            |
| Sheep   | eats          | cabbage         |
| Goat    | eats          | corn            |
| Goat    | eats          | cabbage         |
| Hen     | eats          | corn            |
| Goose   | eats          | corn            |
| Rooster | eats          | corn            |
| Sparrow | eats          | corn            |
| Budgie  | eats          | corn            |
| Donkey  | eats          | corn            |
| Raccoon | steals        | corn            |
| Raccoon | steals        | cheese          |
| Rooster | quarrels with | another rooster |
| Dog     | chases        | cat             |
| Cat     | eats          | mouse           |
| Cat     | eats          | chick           |
| Cat     | eats          | sparrow         |
| Mouse   | scares        | elephant        |
| Mouse   | eats          | cheese          |
| Lion    | scares        | other animals   |

Some have a rule of their own:

- **Dog:** on the same shore, it keeps the wolf away from the sheep and the goat.
- **Goose:** two geese together keep the fox away.
- **Cow:** safe with everyone, but needs two seats in the boat.
- **Elephant:** needs two seats too. On the same shore, it keeps the lion calm.
- **Chick:** never sails without another animal. Food is no company.
- **Skunk:** never sails with another animal. Food may join it.
- **Donkey:** never sails without corn. No animal makes up for it.
- **Raccoon:** steals nothing while another animal is there too. Food sees nothing.
- **Kangaroo:** hides one small animal in its pouch on a shore: a chick, a mouse, a hen or a sparrow. Nobody gets it there, and it eats nothing.
- **Budgie:** flies to the other shore when it is left with a cat, a dog or a wolf.
- **Owl:** flies off when it is left with two or more other animals. Food doesn't wake it.
- **Lion:** scares nobody when an elephant is there too. Food isn't scared of it.
- **Sparrow:** rides on the cow or the elephant in the boat, and then needs no seat.

### Levels and stars

There are 200+ levels, with one to three seats in the boat. All are open from the
start; a switch in Settings makes each win open the next level instead. Your
progress is saved in the browser.

| Stars | Trips                                                                      |
| ----- | -------------------------------------------------------------------------- |
| ★★★   | the fewest possible, with nobody in the boat who didn't have to be         |
| ★★    | the fewest, or up to two more with at most one more taken back than needed |
| ★     | any other win                                                              |

A won level also shows the time of your best win. It doesn't count for the stars.

Stuck, or curious? [All levels with solutions](docs/river-crossing/levels.md)
(spoilers) and [the maths behind them](docs/river-crossing/theory.md).

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:5190 (DEV_PORT in .env.local changes it)
pnpm test       # Vitest watch
pnpm check      # typecheck, lint and the level solver
pnpm format     # oxfmt, whole repo
pnpm build
```

Built with React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui and XState.
