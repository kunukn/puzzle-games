# Project memory

Running log and to-do list, so a new chat session can pick up where the last
one stopped. Update it at the end of every work session: tick what got done,
add what was decided, and keep "Next up" current. Newest log entry at the top.

## Goal

A platform of turn-based mini puzzle games: a landing page that presents each
game, with each game as its own page. Every game shares one layout: the
difficulty picker at the top, a responsive board in the middle and a
high-score board.

- **Main focus: River Crossing** (`/river-crossing`, decided 2026-12-25). All
  other games are secondary and for later, both the two already built and new
  ones: don't suggest or start work on them unless asked.
- **Game ideas:** `docs/game-ideas.md`. Six ideas, in build order:
  Treasure Dig (first), Liar's Code, Safecracker, Swap Lock, Lineup,
  Chain of Locks. Oracle was dropped (its questions need reading). Find 5
  Mistakes was added later and built second, River Crossing third.
- **Audience: kids**, including those who can't read yet. Every game must be
  playable without reading (`docs/product/decisions/0001-play-without-reading.md`).

## Decisions

Design rules, with the options rejected, live in `docs/product/decisions/`
(cited as 0001, 0002, …). This section covers how things are built.

- **Treasure Dig** (`src/features/treasure-dig/`): `logic.ts` (rules),
  `machine.ts` (XState: playing → won | lost), `pages/TreasureDig.tsx`.
  Distance is king moves (Chebyshev), so rings are squares. A careful
  player needs at most 3 / 4 / 4 digs; `logic.test.ts` runs a solver to
  keep 3 spare on every level. The map is `dir="ltr"` (never mirrors).

  | Level | Grid | Digs | Clue                          | Fading help |
  | ----- | ---- | ---- | ----------------------------- | ----------- |
  | ★     | 5×5  | 6    | arrow to the treasure         | yes         |
  | ★★    | 6×6  | 7    | distance; last dig's ring lit | no          |
  | ★★★   | 7×7  | 7    | distance as dice dots only    | no          |

- **Find 5 Mistakes** (`src/features/find-mistakes/`, `/find-mistakes`):
  two screens that differ in five squares; tap them on either screen.
  `logic.ts` (rules), `machine.ts` (playing → won | gaveUp). No time limit;
  a wrong tap counts as a step but never loses, so a perfect game is 5.

  | Level | Grid  | Tap must be   | Min. gap |
  | ----- | ----- | ------------- | -------- |
  | ★     | 8×6   | on the square | 2        |
  | ★★    | 12×9  | on the square | 3        |
  | ★★★   | 16×12 | within 1      | 3        |
  | ★★★★  | 20×15 | within 1      | 4        |
  - The same six icons on every level, no digits. An icon takes 75% of a
    large square and up to all of a small one (`Tile.tsx`).
  - Near taps only where squares are small: on 8×6, five 3×3 areas would
    cover most of the board.
  - Grids stay small enough for the screen: 100×100 would be under 4px per
    square on a phone. Board width is capped by `svh` (`Screens.tsx`), so
    both screens and the dock fit in one view.
  - Lone odd squares appear on both screens as decoys.

- **River Crossing** (`src/features/river-crossing/`, `/river-crossing`):
  ferry everyone over; a shore the boat leaves is checked for eating pairs.
  `logic.ts` (rules, 100 levels), `machine.ts` (playing → sailing → playing |
  won, or playing → lost), `progress.ts` (saved progress).
  - 100 fixed levels, each opened by winning the one before. `logic.test.ts`
    solves every level, so `minTrips` and `minBroughtBack` (so the stars) are
    exact: 3 stars for the fewest trips with no needless ferrying (0003), 2 for
    up to two more trips, else 1. No high-score list.
  - Progress is the best win (trips and items brought back) per level **id**
    (`puzzle-games:river-crossing`, version 2); open levels and stars are derived.
    Levels can be reordered, but never rename an id.
  - "Open all levels" in Settings (`areAllLevelsOpen`, 0005) skips the locks.
    `isUnlocked` is about wins only; `LevelPicker`'s `isOpen` adds the setting
    and the level in play. A new game with locks should honour it too.
  - The level map (`LevelMap.tsx`) shows one chapter of ten (0005); the tabs
    are native radios. Chapters are derived from the level numbers
    (`chapterOf`, `levelsOf` in `logic.ts`), so a new level needs no change.
  - The levels climb steadily, with small dips; chapters are only pages of ten
    (0005). A new level goes where its score fits, and has at most four signs in
    the rule strip, the chick's and the skunk's included.
  - The "?" help shows "Difficulty" and the level's `score` (0005) at the
    bottom. It is stored in `LEVELS` and checked by `analysis.test.ts`.
  - A level has at most as many of a kind as there are markings (0002): one fox;
    two geese, hens, wolves, sheep, dogs, corn and cheeses.
  - Difficulty (0005): `analysis.ts` measures a level, `levelsDoc.ts` writes
    `docs/river-crossing/levels.md`; the maths is in `theory.md` beside it.
    After changing a level: `pnpm test:run analysis -u`. Neither file is in
    the app's bundle.
  - The dog guards the sheep from the wolf (`guard` on the pair in
    `EATING_PAIRS`). It has its own picture, a border collie (0002), not the
    players' dog. Keep fox, hen and dog off one level: a dog that guards hens
    too is a possible later rule (0005).
  - The chick never sails as the only passenger (`needsCompany`, `whyStuck`):
    the machine ignores the sail button, which is grey, and the empty seat
    shows a heart (0002). The cat eats it ashore. Keep the fox off chick
    levels (0005).
  - The skunk only sails as the only passenger (`sailsAlone`, `whyStuck`), the
    chick turned around: its company is crossed out (`BarredSeat.tsx`, 0002).
    At most one per level, never with one seat (0005). With two seats a cow plays
    the same, so `analysis.ts` treats whoever fills the boat as sailing alone.
  - The fox takes a goose only when it is alone: the pair's `guard` is the goose
    itself, and `findEaten` never counts the prey as its own guard. At least two
    geese per level, with a fox and without the dog (0005).
  - A new level moves the ones after it: `e2e/river-crossing-one-row.spec.ts` has
    two level numbers to update.
  - The dog chases the cat (`isChase` on the pair): the cat runs out of the
    scene on a loss (0002). The rules and the rule strip treat it like eating.
  - Who eats whom is the same on every level. A shore is two rows
    of five, or in a landscape window one row of up to nine (0005, `ONE_ROW_QUERY` in
    `Scene.tsx`). A short upright phone has six columns (`SHORT_PHONE_QUERY`).
  - The line-up is drawn at every start (`drawLineUp`, 0005), one kind side by
    side. The machine keeps only the order; `placeLineUp` makes rows of it for
    the window. Items keep their index in the level.
  - Sizes in the scene are in cells (`cells()`, `--cell`), never in bare `cqw`:
    the scene's width in cells follows from the window (`sceneColumns`). The
    boat and the items stand in a centred box of `columns` cells, so only the
    scenery stretches.
  - Everyone gets off by themselves on landing. A loss restarts the level:
    no undo (decided 2026-12-24).
  - The captain is a person (0002). The help says "the boat sails away", which
    needs no gendered word for the captain in any language. The three outfits
    are in `OUTFITS` (`ItemPicture.tsx`); the look's `fall` picks one (0007).
  - The sail button (0001, `SailButton.tsx`) is on the water ahead of the
    boat, not in the dock. It pulses once the boat is full. It is hidden, not
    removed, while sailing, so it keeps keyboard focus.
  - The hint (0008): `hint.ts` works out the best next trip from any position,
    and `pointersFor` what to tap for it. The machine only keeps whether a hint
    is offered and shown.
  - The dock isn't sticky while playing (`isDockSticky`): it covered the sail
    button on 12 levels at 375×553. It sticks once a level ends.
  - Items are one button each, moved by CSS transitions, so they keep
    keyboard focus. The boat and its passengers must share one duration.
  - A cell's size is capped by window height (`--cell` in `Scene.tsx`), so the whole
    page fits from 360×640 up; gaps tighten below 688px (`short:`). It counts on
    the rule strip taking one line: the signs shrink on crowded levels
    (`RuleStrip.tsx`). `e2e/river-crossing-fit.spec.ts` checks every level.
  - The scene is alive (0007). `scenery.ts` draws a look per level (kept on a
    restart, in the machine's context; `SHUFFLE_SCENERY` draws another); `Landscape.tsx`, `Decorations.tsx`,
    `VisitorPicture.tsx` and `Weather.tsx` show it. Keyframes are in
    `src/index.css`.
  - The boat's roof (`Roof.tsx`) shows when the look has a `fall`. It shares one
    rocking element with the hull; the sail button comes after both.
  - One transform per element: the button moves between shore and boat, the
    span inside rocks (`afloat`), the picture hops, `data-part` groups in the
    drawing tilt and blink (only inside `alive`).
  - Seats, passengers and hull rock as one because they start together. Items
    ashore run the same animation at zero strength for that reason.
  - Move whole elements, not shapes inside an SVG: Safari left white marks
    beside the flag. The faces are the exception, checked on iOS.
  - A sign in the rule strip opens its explanation (`RuleExplanation.tsx`,
    0001). The strip inside the "?" help is only a picture, so that no popover
    opens from another.
  - The trip dots in the dock open `TripsExplanation` in the same way: what a
    dot is, and the two things that turn one orange. The "?" help has one row.
  - The catalog (`CharacterCatalog.tsx`, 0001): a book beside the name, in
    `GameLayout`'s `catalog` slot, shown once any level is won or all are open.
    Its cards follow from `EATING_PAIRS` (`pairsOf`), so a new pair or animal
    shows up by itself.
  - Two of a kind differ in markings, and a little in colour (0002). `drawCoats`
    (`scenery.ts`) draws both as numbers per item: `coats.ts` turns the shade
    into `--coat`, which the drawings use with the usual colour as fallback, and
    `ItemPicture` counts the marking around the kind's `markings`.
  - Item pictures (`ItemPicture.tsx`) stay out of `ANIMALS`, or they would
    show up in "Who are you?".

- **Sound** (0006): `sound.ts` (Web Audio player, clips in `public/sounds/`)
  and `settings.ts` (`puzzle-games:settings`) in `src/features/game-shell/`.
  A game's machine emits events and one hook plays them:
  `useRiverCrossingSounds.ts` is the example to copy. Clips load only on a
  game that has sound, and only while the switch is on. Only River Crossing
  has sound so far.

- **Help**: a "?" beside each game's name (`HelpButton`, a Radix popover;
  `GameLayout` requires a `help`). Pictures first:
  Treasure Dig shows a 5×5 example map for the current level's clue,
  drawn with the game's own `possibleSquares` / `ringSquares`.
- **Changing level mid-game** starts the new level at once (no dialog:
  games are short and a dialog needs reading). Each game's last level is
  remembered (`src/features/game-shell/levels.ts`).
- **File-based routing** (2026-12-24): a file in `src/pages/` is a page at
  the same address (`treasure-dig.tsx` → `/treasure-dig`, `[...path].tsx` →
  unknown addresses). It re-exports the feature's page as `Component`;
  `src/app/router.tsx` collects the files with `import.meta.glob`. Every page
  but the landing page is its own chunk. A new page also needs an entry in
  `src/app/paths.ts` (`router.test.ts` checks that they match). Chosen over
  React Router's framework mode and TanStack Router: no new packages.
  Debug pages about one game go in `_debug/<game>/`; shared ones stay in
  `_debug/`.
  No `[param]` pages yet; `toRoutePath` would need
  them added.

- **Game page layout** (`GameLayout`), top to bottom: one row with the game
  name and all its buttons (settings last, 0004; `Layout.tsx` is only the
  page's column), level
  picker, board, sticky dock (the game's controls, then `ResultPanel`),
  high scores for the chosen level (left out by River Crossing). No
  separate high-score page. The app's logo and name are only on the landing
  page (`Landing.tsx`), so every dock needs a `HomeButton`, also once a game
  ends (0004).
- **UI components** (0004): shadcn/ui for overlays and settings, `GameButton`
  for round dock buttons (`asChild` for links).
- **Levels** are stars (1, 2, 3, ...); each game sets how many. A level is
  a 0-based number; the game maps it to its own settings. River Crossing
  has too many for stars: numbers, with earned stars and locks.
- **High scores** (0003): `useHighScores` (localStorage
  `puzzle-games:highscores`, keys like `treasureDig:0`). Steps show as dots.
- **Who played**: an animal face picked after a win, one tap saves; the
  last animal is offered first with a ring. No typing.
- **Art style** (0002): flat SVG, no emoji, contrast ≥ 3:1. Animal faces live
  in `src/features/game-shell/components/AnimalFace.tsx` (64×64), podium
  medals in `Medal.tsx`. Contrast checker: `.temp/animal-contrast-v3.mjs`.

- Stack: React 19, TypeScript 7, Vite 8, Tailwind 4, shadcn/ui
  (radix-nova) on Radix, lucide-react, i18next, XState + Zustand, React
  Router 8, Vitest + Testing Library, Playwright, oxfmt + oxlint, husky +
  lint-staged.
- Git hooks: pre-commit runs `lint-staged` (oxfmt, then oxlint, on staged
  files); pre-push runs `pnpm check`
  (tsc app + node, oxlint on the whole repo, and whether the committed
  license list is up to date).
- Supply chain: `minimumReleaseAge` 1 day and the
  `node-pty: "-"` override in `pnpm-workspace.yaml` (keeps code-inspector's
  terminal bridge off; `scripts/node-pty-absent.sh` checks the lockfile).
- Dev server port: **5190**.
- Debug flags: `.env` holds the committed defaults (off, never secrets),
  `.env.local` your own. `VITE_RAINBOW_DEBUG=1`, or `?debug_rainbow=1` on any
  build, loads `public/rainbow.js`: Alt+Shift+R outlines every element.
- `package.json` pins pnpm with `packageManager`, **not** `devEngines`
  (which `pnpm init` writes): npm 11 enforces `devEngines`, so `npx
  lint-staged` in the pre-commit hook failed with `EBADDEVENGINES`.
- Commit straight to `main`. Push only when asked.
- **Publishing**: https://kunukn.github.io/puzzle-games/ (GitHub Pages). A push
  to `main` deploys once every job in `.github/workflows/ci.yml` passes. Pages
  takes the build from the workflow, so there is no `gh-pages` branch.
  - Pages can't answer `/river-crossing` after a reload, so `pnpm build:pages`
    uses hash routing (`/#/river-crossing`, `VITE_USE_HISTORY_ROUTING=0`). Dev
    and Vercel keep normal addresses.
  - Saved progress belongs to the address: a move to another domain leaves
    it behind.
- Platform name: **Puzzle Games** (title and tab).
- Colours follow the device (`color-scheme: light dark`), using the
  `light-dark()` tokens in `src/index.css`. No in-app switch yet.
- Landing page: picture-first cards (big picture, game name, play button;
  no description). A game is listed only once its page exists, so a child
  never taps a dead card. Catalogue: `src/features/landing/games.ts`.
  Only River Crossing is listed (`isListed`); the other two aren't polished
  enough to share yet and open only by address.
- **Stage** (`stage: "alpha" | "beta"` in the same catalogue): a tag on the
  game's card and beside its name on its page (`GameStageTag`). A finished
  game has none, like River Crossing. The other two are in alpha.
- i18n: 14 languages (`src/i18n/`), English bundled, the rest
  lazy chunks. Picked in Settings (gear in the header, shadcn Sheet with
  the language, and switches for sound, animations and opening all levels), saved as `puzzle-games:language`. Arabic is RTL via
  `<html dir>` + Radix `Direction.Provider`; maps stay `dir="ltr"`. Simple
  words for kids; app and game names are translated. `locales.test.ts`
  checks keys, plural forms, placeholders and digits per language.
- `scrollbar-gutter: stable` is dropped while Radix locks scrolling
  (`body[data-scroll-locked]`), or a sheet stops short of the screen edge
  on desktops with classic scrollbars.

## Next up

### River Crossing (main focus)

- [ ] River Crossing polish ideas: a check on a real phone, a native speaker's
      look at the new texts.
- [ ] Watch children use the hint: do they notice the light bulb, and are three
      losses the right moment?
- [ ] Watch children meet the chick, now on level 4: is the heart on the empty
      seat enough? Note where they get stuck and compare it with the
      "Difficulty" number: the score is a guess until then (0005), and it orders
      the levels.
- [ ] Watch children play the new order: are levels 3–12, ten easy ones in a
      row, too slow? Does the classic work as late as level 40?
- [ ] Play the 42 newest levels (70, 80, 90 and 100 levels, see the log): no
      person has yet. Are the last ten, all very hard, any fun? Do levels 18, 24
      and 29 explain the skunk without words, and levels 10, 11 and 16 the geese?
- [ ] Later, only if children ask for more than 100 levels: quarrelling roosters
      are the best idea left (0005).
      `.temp/count-puzzles.mjs` (local, not in git) can try a new pair, but
      knows nothing of the skunk's limits: one per level, two seats or more.
- [ ] Later: a water sound for sailing (0006). Small, and separate from the rest.
- [ ] Watch River Crossing's scene on a real iPhone: smoothness, battery.
- [ ] Listen to the sounds on a real iPhone (Safari and installed).
- [x] Third game: **River Crossing** (2026-12-24).
- [x] River Crossing: the level picker split into chapters (2026-12-25).
- [x] River Crossing chapter 4: the chick, levels 31–40 (2026-12-25).
- [x] River Crossing: an easier three-seat level after 11 (2026-12-25).
- [x] River Crossing: 60 levels in order of difficulty (2026-12-26).
- [x] River Crossing: a hint for who is stuck (2026-12-25).
- [x] River Crossing: 70 levels, then 80 with the skunk (2026-12-26).
- [x] River Crossing: 90 levels with the geese (2026-12-26).
- [x] River Crossing: 100 levels (2026-12-26).

### The platform

- [ ] Move old log entries out of this file: it is loaded in every session.
- [ ] Own domain or Vercel (`vercel.json` is already in place)? Decide before
      sharing the QR code widely, as saved progress doesn't move along.
- [ ] PWA (`vite-plugin-pwa`, icons), analytics, social preview: later. Notes
      in `docs/reference/offline-and-launch.md`.
- [x] Landing page, routing (`/`, `/treasure-dig`, unknown → `/`),
      layout header, favicon.
- [x] Shared game layout (`src/features/game-shell/`): GameLayout,
      DifficultyPicker, HighScoreBoard, ResultPanel, high-score store. Try
      it at `/_debug/game-shell`.
- [x] Settings sheet with the language picker.
- [x] i18n setup (English only).
- [x] Theme tokens following the device colour scheme.
- [x] 14 languages (2026-12-07).
- [x] Repo-local `/browse-app` skill (`.github/skills/browse-app` +
      `.claude/skills` symlink).
- [x] CI (`.github/workflows/ci.yml`), on pushes to `main` and pull requests.
- [x] Deploy to GitHub Pages (2026-12-25).

### Later: the other games

- [ ] Treasure Dig polish ideas: sounds, a dig animation, arrow-key
      movement on the map (now Tab through squares), the two-treasure twist
      as a 4th level.
- [ ] Find 5 Mistakes polish ideas: sounds, a hint button, a daily puzzle,
      arrow keys on the grid (now up to 300 Tab stops before the dock), a
      check on a real phone.
- [ ] Polish Treasure Dig and Find 5 Mistakes, then set `isListed: true`.
- [ ] Next game: Safecracker or Lineup (see `docs/game-ideas.md`).
- [ ] Sounds for Treasure Dig and Find 5 Mistakes (0006), like River Crossing's.
- [x] First game: **Treasure Dig** (decided 2026-12-07; replaced Oracle).
- [x] Treasure Dig built and playable at `/treasure-dig`.
- [x] Second game: **Find 5 Mistakes** (2026-12-24).

## Open questions

- Daily mode per game from the start, or later? (`docs/reference/daily/`)

## Log

### 2026-12-26 — River Crossing: 100 levels

- Ten very hard levels with today's animals, from 88 (11.8) to 100 (12.9), each
  a shape no level had; six have three seats. The cap is now 13, not 12.5
  (0005). No rule, picture or text changed; levels 1–87 stay.
- The island was dropped again, and roosters kept for later. Three puzzles up to
  13.2 were swapped out: they had more foxes, geese or hens than we have
  drawings of. Check `markingCountOf` when picking levels.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  loss, the level map, dark, Arabic. Not looked at on a real phone, and not
  played by a person yet.

### 2026-12-26 — River Crossing: slower rain in the storm

- It falls as fast as the normal rain now, still slanted (0007). Before, it was
  about 1.7 times as fast. Not looked at on a real phone.

### 2026-12-26 — River Crossing: two slower snowy scenes

- `slowSnow` and `slowSnowyMorning`: the two snowy looks at half the speed,
  with their own fixed stones and grass on the start shore (`startShore`,
  0007). Four looks in ten are now snowy. A look and its slow twin never follow
  each other. Not looked at on a real phone.

### 2026-12-26 — River Crossing: brave geese, and 90 levels

- The fox takes a goose that is alone, never one of two (0005): ten levels, from
  10 (3.5) to 87 (11.7). Seven ideas were measured first. New picture (0002),
  four new texts in 14 languages, not read by native speakers.
- `dog-and-cow` and `cat-mouse-cow-chick` repeated two skunk levels and were
  replaced, so their stars are gone. The repeat check compared descriptions,
  not play: when comparing rules, also compare trips, positions and solutions.
- At most four levels per shape now, not three, as the cow and the skunk count
  as one there.
- Chromium at 360×780: all twelve new levels won with the solver's solutions and
  3 stars, a goose lost to the fox, its rule, the help and its card, dark with
  Arabic. Not looked at on a real phone, and not played by a person yet.

### 2026-12-26 — River Crossing: no red hood on the winter captain

- The jacket's hood looked like a red ring around the head. The white fur stays,
  as skin on the blue disc is under 3:1. In the boat the jacket is now hidden,
  so the captain's colour no longer varies in snow.
- Chromium: a snowy level at 360×780. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the chicks no longer look like Easter eggs

- The dots and the blue band on chicks 2 and 3 are gone. Their white shells now
  differ in how they broke: a tuft of down sticking out, or small and tilted
  (0002). Chick 1 is the same. No text changed.
- A gap in the middle of a tall shell was tried first: it left two horns. The
  tuft needs the purple disc behind it, as yellow hardly shows on white.
- Chromium: the icons page and level 75 at 360×780, light and dark. Not looked
  at on a real phone.

### 2026-12-26 — one row on top of the games' pages, and bigger animals

- Name first, then the book, help, weather and settings (0004); the page moves
  up 48px. The book's sheet now slides in from the end. Debug pages have no
  settings button any more.
- `--around` in `Scene.tsx` went from 22 to 19rem (short: 19 to 16.5), and
  `SHORT_PHONE_QUERY` with it, to 47rem. Change them together when the height
  around the scene changes.
- Measured in Chromium, all 80 levels at 16 window sizes: animals shrink
  nowhere, and grow by up to 9px where the height was the limit. Nothing newly
  cut off. The row is 40px high in all 14 languages at 360px.
- River Crossing's result dock keeps its height at 360px with the home button,
  in every language. German now says "Gewonnen!". Not looked at on a real phone.

### 2026-12-26 — no app logo on the games' pages, a home button in every dock

- Only the settings gear is left in the header there. The home button is new in
  Treasure Dig and in both result docks (0004). No text changed.

### 2026-12-26 — River Crossing: the scene fills the column

- Up to 640px, wider only for a longer row (0005). Same animal sizes and page
  height on all 80 levels at 19 window sizes, up to 3000×1600, in Chromium.
- iPhone 16 simulator: level 21 in Safari. Not looked at on a real phone.

### 2026-12-26 — River Crossing: space beside the row in landscape windows

- The first and the last animal stood 4px from the scene's side; now 16px, as
  much as below them. Same animal sizes, but 2px smaller on the four levels
  with nine seats' worth of items. Upright phones and tablets are the same.
- Phones on their side now follow the same rule: one row and that space. Level 80
  at 667×375: animals 45px instead of 40. In a nearly square window under 768px
  (767×700) they are 3px smaller.
- Measured in Chromium, all 80 levels at 13 window sizes: nothing newly cut off;
  phones on their side still scroll, as before. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a wider scene on short phones

- Asked for on level 70 at 375×667: the scene is now 343px wide instead of 268,
  its animals 57px instead of 53. The other 35 levels with more than five seats'
  worth of items are wider too (0005). No text changed.
- Measured in Chromium, all 80 levels at 17 window sizes against the old
  version: animals shrink nowhere but at 412×790, by 1px. Tall phones, tablets and
  wide windows are the same. Looked at levels 44, 70 and 80, dark, snow, rain.
  iPhone 16 simulator: level 21 in Safari. Not looked at on a real phone.

### 2026-12-26 — River Crossing: one row in wide windows

- Asked for on level 70 on a tablet: its animals went from 69 to 98px at
  1180×820. 36 levels had two rows (0005). No text changed.
- Measured in Chromium, all 80 levels at 11 window sizes against the old
  version: phones and upright tablets are the same. At 1920×1080 levels with
  nine seats' worth of items shrink from 102 to 96px, as the page is 864px wide.
- Looked at levels 4, 70 and 80, a loss, dark, every weather, turning the window
  mid-game. Not looked at on a real tablet.

### 2026-12-26 — River Crossing: the skunk, and 80 levels

- A skunk always sails alone (0005): ten levels, from 15 (4.8) to 74 (11.1). In
  each it costs two trips. Levels 1–14 stay; no other level changed.
- Seven ideas and the island were measured first (0005). When comparing rules,
  give each quarrelling animal its own dot: two that only quarrel are the same
  puzzle as a mouse and its cheese.
- Four new texts in 14 languages, not read by native speakers.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  blocked boat by keyboard, a hint there, dark, Arabic. Not looked at on a real
  phone, and not played by a person yet.

### 2026-12-26 — debug pages: every River Crossing level with its difficulty

- `/_debug/river-crossing/levels`: number, animals, seats, trips and the stored
  `score`. No "Medium" or "Hard": those come from the unrounded score, so 7.0
  can be either.

### 2026-12-26 — River Crossing: 70 levels

- Ten new levels with today's animals, woven in between 22 and 66 (0005): 3
  medium, 4 hard, 3 very hard, each a shape no level had. No rule, text or old
  level changed. Not played by a person yet.
- The island was measured first and dropped for now: 191 of 209 small puzzles
  play the same with it.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  loss on level 61, the level map, dark, Arabic. Not looked at on a real phone.

### 2026-12-26 — River Crossing: no two animals are copies

- Each level draws everyone's markings and a small change of colour (0002,
  0007). Colours alone were tried first: three cats still looked the same. The
  icons debug page shows them all. No text changed.
- Contrast measured, all ≥ 3:1. The cat's and the fox's colours have no room for
  more.
- Chromium: levels 45, 49 and 56 at 360×780. Not looked at on a real phone.

### 2026-12-26 — debug pages: River Crossing's icons on their own page

- `/_debug/river-crossing/icons`; `/_debug/icons` keeps the rest, all Lucide
  icons included. Both use `IconGallery.tsx`.

### 2026-12-26 — River Crossing: rounded beaks for the hen and the chick

- They were plain triangles. Now one soft shape. A beak with a ridge, a
  lower half and a tongue was tried first: too detailed beside the other
  animals (0002). Two nostrils were tried too, and dropped.
- The hen's red wattle is gone, so the beak has white all around it. Moved down
  on its own, it looked like a drop of blood. Contrast still ≥ 3:1. No text
  changed.
- Chromium: the icons page and level 4 at 360×780. Not looked at on a real
  phone.

### 2026-12-26 — River Crossing: a friendlier wolf

- Round eyes and a small smile with two short teeth, instead of slanted yellow
  eyes and fangs (0002). Contrast still ≥ 3:1. No text changed.
- Chromium: level 14 at 360×780, light and dark, a loss, the landing card. Not
  looked at on a real phone.

### 2026-12-26 — River Crossing: the buttons stay in view on phones

- On phones with the browser's bars showing (about 660px high), home and start
  over were cut off on 28 of 60 levels, by up to 51px. The gaps are now tighter
  on short windows, in every game, and the rule signs take one line at 360px. No
  animal got smaller.
- Measured in Chromium on all 60 levels at 13 window sizes, with phone
  emulation: nothing is cut off from 360×640 up. 375×553 (iPhone SE) still
  scrolls, 74px instead of 162px. Looked at dark, Arabic, a win and the other
  games. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the cat eats the chick, and 60 levels

- 20 new levels woven into the climb (0005), kept as suggested. The first 14
  levels now bring at most one new pair each. No old level changed.
- The chick's catalog card shows its pairs too. One new text in 14 languages,
  not read by native speakers.
- Chromium at 360×780: all 20 won with the solver's solutions, level 12 lost to
  the cat, the chick's card, also in Arabic. With two rows of rules the dock is
  slightly cut off on level 59 until you scroll. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the levels climb steadily

- The same 40 levels in a new order (0005). Before, each chapter of ten
  restarted easy. The chick is now on level 4, the classic on 16. No text
  changed.
- Stars are kept. A last played level that is now locked opens the first level
  not yet won, instead of level 1.

### 2026-12-26 — River Crossing: a snowy morning

- An eighth look: white snow, teal water, few and slow flakes (0007). Pink snow
  was tried first and looked like sand. Snow is now
  as likely as rain and storm together. Contrast measured, all over 4:1.
- Chromium: levels 4 (360px) and 40 (1280px), reduced motion. Not looked at on
  a real phone.

### 2026-12-26 — River Crossing: the captain dresses for the weather

- Straw hat, raincoat or winter jacket (0007). The landing card, the help and
  the catalog now show the straw hat. No text changed.
- Chromium: all seven looks at 360×780. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a roof on the boat in rain and snow

- Also in a storm (0007). No text changed.
- Chromium, on the debug page: levels 1, 4, 11 and 40 in all three at 360×780
  and 1280×800, reduced motion, a win, a loss. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a button that shuffles the weather

- Asked for while playing level 40 in a storm. Beside the "?", from the first
  win (0007), in `GameLayout`'s new `titleAction` slot. `TitleButton` replaces
  the classes copied in the help and the catalog buttons.
- One new text in 14 languages, not read by native speakers. Unit tests only;
  not looked at in a browser: check Indonesian and French at 360px, the longest
  names.

### 2026-12-26 — Settings: a switch for animations

- Off is the same as reduced motion on the device, in every game (0007).
  `motion-safe:` and `motion-reduce:` are redefined in `src/index.css` to
  follow both; `App.tsx` puts `data-animations` on `<html>`.
- The cloud's shadow is now left out too, and only passes over the goal's shore:
  it looked odd standing still, and by the waiting boat.
- One new text in 14 languages, not read by native speakers. Unit tests and the
  compiled CSS checked; not looked at in a browser, and no e2e test covers the
  switch.

### 2026-12-26 — River Crossing: the difficulty score, and a roadmap to 100

- The "?" help shows each level's score at the bottom right, for grown-ups
  comparing levels. A gauge icon instead of the word was tried first: it didn't
  say what the number means. One new text in 14 languages, not read by native
  speakers.
- 0005: chapters no longer have to end harder than the last, since nothing with
  eight items scores above 13.3. What is left for new levels is counted in
  `theory.md`. No level changed.
- Chromium: levels 1, 4, 19, 30 and 40, every language at 360×780, 360×640,
  1280×800, dark, Arabic. Not looked at on a real phone.

### 2026-12-26 — River Crossing is out of beta

- Treasure Dig and Find 5 Mistakes are tagged alpha; they stay unlisted.
- `.vscode/launch.json`: F5 opens the app in Chrome with breakpoints working.
  Needs `pnpm dev` running.

### 2026-12-25 — River Crossing: a catalog of everyone in the game

- The captain and all 11 items, each with what it does (0001). No rule changed.
  Three new texts in 14 languages, not read by native speakers.
- `GameLayout`'s side columns are at least 40px, so the page doesn't move when
  the book comes in.
- Chromium, on the production build: every card in every language at 360×780;
  one card each at 360×640, 393×852, 1280×800, dark and Arabic; keyboard. Not
  tapped on a real phone.

### 2026-12-25 — the license list is checked before each push

- A stale `THIRD-PARTY-LICENSES.md` failed in CI only, so six pushes were
  never deployed and nobody noticed. `pnpm licenses:check` is now part of
  `pnpm check`, so the pre-push hook and CI's lint job both run it.

### 2026-12-25 — River Crossing: a hint for who is stuck

- A light bulb in the dock after three losses, or twice the fewest trips; it
  shows one trip per tap and costs no stars (0008). One new text in 14
  languages, not read by native speakers.
- Tests play all 40 levels by their hints, from the start and after random
  trips. Chromium at 360×780: the classic won by hints with 3 stars, reduced
  motion, dark, Arabic; the dock stays 64px high with the bulb, also with 22
  trip dots. A search takes 9–22 ms at 4× CPU slowdown. Not tapped on a real
  phone.

### 2026-12-25 — River Crossing: an easier level 12, and reduced motion

- `wolves-sheep-cow` (5.2) now stands between 3.7 and 6.4. It replaces
  `two-hens-cow`, the third level of its shape; old levels 12–15 are now 13–16.
  Not played by a person yet.
- With reduced motion the boat and items now move at once, and the losing tune
  no longer waits. The 900 ms before landing is unchanged.
- Chromium at 360×780: level 12 won in five trips, lost with reduced motion in
  dark, and an old save that had won `two-hens-cow`: nothing it had open closed.

### 2026-12-25 — the cat, the fox and the wolf, redrawn

- Their ears looked like triangles stuck on. Head and ears are now one outline.
  The cat got stripes and a muzzle, the fox white cheeks and a mouth, the wolf
  shaggy cheeks and an open mouth. Same fur colours; contrast still ≥ 3:1. No
  text changed.

### 2026-12-25 — River Crossing: tap the trip dots to have them explained

- Nothing told players what the dots or the orange ones meant. No rule changed.
  Four new texts in 14 languages, not read by native speakers.
- Chromium: the popover and the help fit in every language at 320 and 360px;
  dark, Arabic, keyboard. The dock is 92px high on all 40 levels, so the scene
  stays put. Not tapped on a real phone.

### 2026-12-25 — River Crossing: tap a rule to have it explained

- Asked for while playing level 33: may the chick be alone on land? It may, and
  its popover now shows so. No rule changed. Three new texts in 14 languages,
  not read by native speakers.
- Chromium: 320 to 1280px wide, dark, Arabic, Russian, keyboard, after a loss.
  The strip measures the same as before on all 40 levels. Not tapped on a real
  phone.

### 2026-12-25 — River Crossing: the guard dog is a border collie

- It looked like a pet. New picture with a shield on the collar (0002); the
  players' dog is unchanged. No text changed.

### 2026-12-25 — River Crossing: one warning sign for every pair

- The triangle replaces the paw for the dog and the cat (0002). The help no
  longer shows that pair on levels without it. No text changed.

### 2026-12-25 — Settings: open all levels

- A switch for players who want to skip the locks, and for testing. It changes
  no saved wins. 14 languages, not read by native speakers.

### 2026-12-25 — River Crossing chapter 4: the chick

- A chick never sails as the only passenger; levels 31–40, from 3.3 to 12.5.
  New picture, a heart sign, texts in 14 languages, not read by native
  speakers.
- A dog that guards hens too was measured first and gave little new (0005).
  When comparing rules, count the puzzles today's animals can't already make,
  not just those no level uses.
- Chromium: all ten won with the solver's solutions, a chick alone by touch and
  keyboard, 320×640 to 1280×800, dark, Arabic. The rule strip fits one line
  where level 30's does. The levels haven't been played by a person yet.

### 2026-12-25 — River Crossing: chapters in the level picker

- A tab per chapter with its level numbers and stars, or a lock; no saved data
  changed. One new text in 14 languages, not read by native speakers.
- Chromium: a new player, level 15 and all won, from 320×640 to 1280×800,
  dark, Arabic, keyboard. With 100 made-up levels the tabs take two rows and
  fit at 320px. A phone sideways (667×375) still has to scroll the map.

### 2026-12-25 — River Crossing: a living scene

- Idle movement, seven looks, plants, visitors and hops (0007), and
  `/_debug/river-crossing/river-scenes`. No text changed. The focus ring and
  the empty seats are a darker blue, and the flag a deeper red, for the darker
  looks.
- Chromium: the boat's parts never differ in tilt or height; at least 7px
  between a full boat and the sail button from 320×640 to 1280×800; 120 fps on
  level 30 in a storm at 4× CPU slowdown; reduced motion, dark, Arabic,
  keyboard.
- iPhone 16 simulator: looks right in Safari. Smoothness and battery on a real
  phone are not checked.

### 2026-12-25 — River Crossing: needless ferrying costs the third star

- Nine levels (7, 8, 11, 12, 14, 17, 19, 21, 27) could be won in the fewest
  trips with animals sailed back for nothing. Rule in 0003; the dot of that
  trip back turns orange. No text changed.
- Saved progress is now version 2; older wins keep their stars.
- Played level 11 in Chromium at 393×852 from an old save: 2 stars with two
  animals brought back, then 3 without.

### 2026-12-25 — the cow's eye, and larger icons on the debug page

- The cow's face patch now surrounds the white eye, which ran into the white
  face.
- `/_debug/icons` shows River Crossing's pictures as large as the game does in
  a large window (94px); a two-seat item gets a card of two columns.

### 2026-12-25 — Settings: delete all progress

- "Delete progress" with a question first (0001). `deleteProgress.ts` removes
  every `puzzle-games:` key but the settings and the language, so a new game's
  progress is included by itself; then the page reloads.
- 14 languages, not read by native speakers.

### 2026-12-25 — River Crossing: a random line-up

- New order of the kinds on page load, level change and restart. The scene is
  remounted per start (`round`), so a restart no longer glides items home.

### 2026-12-25 — River Crossing: a warning triangle instead of the fork and knife

- `WarningSign.tsx`, filled, in the rule strip and the help. The paw stays for
  the dog and the cat (0002). No text changed.
- The help shows the dog and the cat on every level with a rule, so that both
  signs are explained.

### 2026-12-25 — debug pages: an index and every icon

- `/_debug` lists the debug pages (not linked from the app). `/_debug/icons`
  shows the drawn pictures and the Lucide icons in use; a test fails when
  `src/debug/lucideIcons.ts` and the app's imports differ.

### 2026-12-25 — published on GitHub Pages

- The repo is public. CI became CI/CD: three parallel jobs, then the deploy.
- `e2e/pages/` tests the built site under `/puzzle-games/`. It fails with
  history routing left on and with the sounds missing (both tried).

### 2026-12-25 — Settings: the speaker icon beside the sound switch

- It was before the word "Sound"; next to the switch it is found faster. The
  label fills the row, so a tap on the word, the icon or the gap toggles too.

### 2026-12-25 — a Beta tag on River Crossing

- The stage idea comes from the singing app. Labels in 14 languages, not read
  by native speakers.

### 2026-12-25 — only River Crossing on the landing page

- Treasure Dig and Find 5 Mistakes are hidden, not removed: `/treasure-dig` and
  `/find-mistakes` still work.

### 2026-12-25 — ready to go public

- This file no longer has local paths or commit hashes: the public repo starts
  from a single commit, so old hashes would point nowhere.

### 2026-12-25 — a label beside the settings gear

- "App settings" from 744px (iPad mini) up; phones keep only the gear. The
  drawer's title has the same words. 14 languages, not read by native speakers.
- Measured in Chromium in every language: it fits from 744px; at 640px the
  Russian and Swahili texts pushed the logo off-centre.

### 2026-12-25 — River Crossing: more water around the sail button

- The button almost touched the sand. The boat now docks 0.1 cell closer to
  either shore, and the button is centred between the boat and the sand. The
  scene and the button keep their size.
- Measured in Chromium on levels 4 and 12, both ways, in five window sizes:
  equal gaps, 4px on the smallest screens and 7px at 393×852.

### 2026-12-25 — River Crossing: sound, and a switch in Settings

- Moved the player and clips out of `docs/reference/sound/`. New in it: a clip
  asked for by a timer on a hidden page is dropped (the boat lands 900 ms after
  the tap), and a refused audio context no longer throws.
- Settings has a Sound switch (`Switch` from shadcn), 14 languages.
- Checked in Chromium which clips play and when: a win, a loss, off, off
  after reload, on again by keyboard; Settings in Arabic, dark, at 320px.
  Nobody has listened to it on a phone yet.

### 2026-12-25 — River Crossing: the dog chases the cat

- Paw print instead of the fork and knife, and the cat runs off on a loss. No
  text changed: all 14 languages already said "chases".
- The paw is filled: Lucide's outline looked like bubbles at that size.
- Played in Chromium: the cat leaving to the right (level 11) and the left
  (level 30), the wolf still eating the sheep, 393×852 and 360×780, dark,
  reduced motion.

### 2026-12-25 — River Crossing: a human captain, a sail button by the boat

- Both come from watching children play: they thought the bear could eat the
  animals, and they looked for the sail button at the boat.
- Help text changed in 14 languages (not read by native speakers).
- Played in Chromium: levels 1 and 2 won, level 4 lost, level 2 partly by
  keyboard; a full three-seat boat at 393×852, 360×780, 320×640, 375×553 and
  1280×800, dark, Arabic. The button never covers a passenger.
- Then removed the dock's sail button. Measured all 30 levels in nine window
  sizes: the one on the water is in view without scrolling in all but
  667×375 (phone sideways), and at least 44px high (37px sideways).

### 2026-12-25 — conventions and bug log

- `AGENTS.md` now holds the coding conventions itself.
- `BUGS.md` for out-of-scope bugs; the rules are in `AGENTS.md`. Starts
  empty.
- Added test and translation rules (`.github/instructions/`), the
  `/browse-app` skill, CI, `pnpm licenses:update`, `pnpm analyze` and the
  first e2e test. Vitest runs in `vmThreads`.
- `docs/reference/`: sounds (since moved into the app), daily puzzles, code guessing, offline and launch
  notes, for later. Nothing in the app uses it; its tests are not part of
  `pnpm test`.

### 2026-12-25 — River Crossing chapter 3: the guard dog

- Rule, solver support, a shield in the rule strip and the help (14
  languages, not read by native speakers), levels 21–30.
- Played in Chromium: all ten won with the solver's solutions, a loss,
  Arabic, dark. The rule strip takes two lines at 375px and below on levels
  with four pairs and the dog, which pushes the start shore further under
  the dock on short windows.

### 2026-12-25 — River Crossing's first 20 reordered

- `bystander` and `chain-three-seats` replace the repeats `two-wolves` and
  `chain`; the order follows 0005, whose rules are now tests.

### 2026-12-25 — River Crossing levels measured

- `docs/river-crossing/`: every level with its difficulty and a solution
  (generated), and the graph theory behind it. No level changed.
- Today's animals allow 552 different puzzles in 45 shapes (limits in
  `theory.md`), so 100 levels fit, but few of them are easy.
- The solver in `logic.test.ts` stays: it plays by `findEaten`, so it checks
  the analysis independently.

### 2026-12-24 — design decision records

- `docs/product/decisions/`: README with the rules and a template, and four
  records moved out of this file and `docs/game-ideas.md`.

### 2026-12-24 — GameButton

- Replaced the copied button classes in both `Controls`, `LevelResult` and
  `ResultPanel`.
- Measured in Chromium at 393×852 and 320×852: same sizes and colours as
  before, except River Crossing's grey "play again" after a win, now 44px on
  the narrowest screens like the other grey buttons.

### 2026-12-24 — oxlint before each commit, all packages updated

- Every package is at its latest version; majors: TypeScript 7 (no `baseUrl`
  or `ignoreDeprecations` in the tsconfigs), Vitest 5, jest-dom 8. pnpm
  itself stays at 11.
- Clicked through the production build in Chromium at 393×852: the three
  games' help, a Find 5 Mistakes win, Settings, Arabic after reload.

### 2026-12-24 — Find 5 Mistakes: icons on every level

- Digits are gone from ★★ to ★★★★; `tiles` and `valueCount` left the level
  config (`VALUE_COUNT` is shared).
- Looked at all levels in Chromium at 393×852, 375×553 and 1280×800; the
  smallest icon is 14px (★★★★ at 375×553).

### 2026-12-24 — file-based routing

- Routes come from the files in `src/pages/`; `loadPage` is gone from
  `GAMES`.
- Deleted the unused `ComingSoon` page and its texts: a game is listed only
  once it is built.

### 2026-12-24 — River Crossing

- Rules, levels and solver test, progress store, then the page with texts in
  14 languages.
- `GameLayout`'s `highScores` is optional; `AnimalFace.tsx` exports
  `FaceDisc` and `Eyes` for the new pictures; `animate-nudge` in
  `src/index.css`.
- Played in Chromium: all 20 levels won by clicking a solver's solutions, a
  loss, keyboard only, reduced motion, Arabic, dark; 393×852, 393×660,
  1280×800. The dock covers part of the start shore until you scroll on
  short windows (375×553, and 393×660 with two rows of items).

### 2026-12-24 — Find 5 Mistakes

- Random helper shared (`src/features/game-shell/random.ts`), rules,
  machine, page, 14 languages. `GameLayout` got `isWide` for two boards.
- Mark animations are theme utilities in `src/index.css`
  (`animate-draw-ring`, `animate-pop`, `animate-miss-ripple`).
- Played in Chromium at 393×852 and 1280×800, light and dark: win and save,
  near taps on ★★★, miss, give up, new game, quit, level remembered,
  reduced motion, Arabic. Both screens and the dock fit down to 375×553.

### 2026-12-07 — help, SVG art, languages

- Flat SVG animal faces and medals; faces at 3:1 contrast or more.
- "?" help popover beside each game's name; Treasure Dig explains its
  clue with a 5×5 example map.
- 14 languages with the Settings sheet (gear in the header). Checked
  German (remembered after reload) and Arabic (RTL, sheet from the left)
  at 393×852.

### 2026-12-07 — Treasure Dig

- Rules + solver test, machine, playable page.
- Played in Chromium at 393×852, light and dark: 1★ win in 2 digs with
  fading, 2★ ring and a loss with the chest revealed, 3★ dice dots win,
  level remembered after reload.
- `/_debug/game-shell` saves to its own `debug` high-score list.

### 2026-12-07 — shared game layout

- High-score store with tests, layout components + test,
  `/_debug/game-shell` page.
- Clicked through at 393×852, light and dark: win, pick animal, entry
  highlighted, play again, 3-star level offers the last animal first.
- Dev-server gotcha: `pkill -f "vite --port 5190"` misses it; the process
  runs as `.../vite/bin/vite.js --port 5190`. Find it with
  `lsof -t -nP -iTCP:5190 -sTCP:LISTEN`.

### 2026-12-07 — landing page

- Theme tokens, i18n, landing page + routing + favicon.
- Checked in Chromium at 393×852 and 1280×800, light and dark.
- Test: `src/features/landing/pages/Landing.test.tsx` (each card opens its
  game's page; unknown paths go home).

### 2026-12-07 — first game and audience

- Moved the ideas file to `docs/game-ideas.md`.
- Dropped Oracle; Treasure Dig is the first game. Added the kid-friendly,
  no-reading rules to the ideas file.

### 2026-12-07 — project setup

- `pnpm init`; installed the dependencies.
- Tooling: `.npmrc`, `pnpm-workspace.yaml`, `oxfmt.config.mts`,
  `oxlint.config.mts`, tsconfigs, `vitest.config.ts`, `playwright.config.ts`,
  `components.json`, `vercel.json`, `.vscode/`, `.claude/settings.json`,
  husky hooks and the `scripts/` they call.
- Minimal app shell (`index.html`, `src/main.tsx`, `src/app/App.tsx`,
  `src/index.css`) so typecheck, lint and build have inputs. `pnpm check`
  and `pnpm build` pass.
- Note: `pnpm test:run` fails until the first `*.test.ts(x)` exists
  (Vitest reports "no test files").
