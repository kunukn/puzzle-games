# Project memory

What a new chat session needs to know: the goal, how things are built, and the
to-do list. Update it at the end of every work session, and keep "Next up"
current. Lessons and failed attempts that nothing else records go in `docs/log.md`
(rule in `AGENTS.md`); it isn't loaded by itself.

## Goal

A platform of turn-based mini puzzle games: a landing page that presents each
game, with each game as its own page. Every game shares one layout: the
level picker at the top, a responsive board in the middle and the controls
below it (0014).

- **Main focus: River Crossing** (`/river-crossing`, decided 2026-12-25). All
  other games are secondary and for later, both the two already built and new
  ones: don't suggest or start work on them unless asked.
- **Game ideas:** `docs/game-ideas.md`. Six ideas, in build order:
  Treasure Dig (first), Liar's Code, Safecracker, Swap Lock, Lineup,
  Chain of Locks. Oracle was dropped (its questions need reading). Find 5
  Mistakes was added later and built second, River Crossing third.
- **Audience: everyone**, including kids who can't read yet. Every game must be
  playable without reading (`docs/product/decisions/0001-play-without-reading.md`).

## Decisions

Design rules, with the options rejected, live in `docs/product/decisions/`
(cited as 0001, 0002, …). This section covers how things are built.

- **Treasure Dig** (`src/features/treasure-dig/`, `/treasure-dig`, 0013): `logic.ts` (rules,
  3 levels), `machine.ts` (XState: playing → won | lost), `progress.ts` (saved progress).
  Distance is king moves (Chebyshev), so rings are squares. A careful
  player needs at most 3 / 4 / 4 digs; `logic.test.ts` runs a solver to
  keep `SPARE_DIGS` (3, which earn the star) on every level. The map is `dir="ltr"` (never
  mirrors). A larger map is hardly harder, so more levels need new ideas (0013).

  | Level | Grid | Digs | Clue                          | Fading help |
  | ----- | ---- | ---- | ----------------------------- | ----------- |
  | 1     | 5×5  | 6    | arrow to the treasure         | yes         |
  | 2     | 6×6  | 7    | distance; last dig's ring lit | no          |
  | 3     | 7×7  | 7    | distance as dice dots only    | no          |

- **Find 5 Mistakes** (`src/features/find-mistakes/`, `/find-mistakes`, 0012):
  two screens that differ in five squares; tap them on either screen.
  `logic.ts` (rules, 10 levels), `machine.ts` (playing → won | gaveUp),
  `progress.ts` (saved progress), `figures.ts` (colours and shapes). No time limit;
  a wrong tap never loses, it only costs the star.
  - A level is a recipe in `RECIPES`; its `score` is worked out from it
    (`scoreOf`), and the test wants every level to score higher than the last. Never
    rename an id.
  - A figure is a string, `"red circle"`; `Tile.tsx` draws any shape in any colour. It
    takes 75% of a large square and up to all of a small one.
  - Grids stay small enough for the screen: 100×100 would be under 4px per
    square on a phone. Board width is capped by `svh` (`Screens.tsx`), so
    the whole page fits from 360×640 up (`e2e/find-mistakes-fit.spec.ts`). `--page-rest`
    there is the height of everything but the grids: change it with the layout.
  - Lone odd squares appear on both screens as decoys.
  - The clock runs from the start, not from the first tap (0003).
  - No sound, no hint, and a reload starts the level over.

- **Numbered levels** (`src/features/game-shell/`, 0014), shared by all games: `LevelPicker` and
  `LevelMap` (given a game's levels, marks and times), `LevelResult` (the dock at the end),
  `createProgressStore` (the best win per level id), `chapters.ts`, `difficulty.ts`,
  `isLevelUnlocked` and `savedOpenLevel` in `levels.ts`, `playTime.ts` and
  `usePauseWhenHidden.ts`. Their texts are under `levels.` in the locale files.
  - A game with one star per level (Find 5 Mistakes, Treasure Dig) uses `OneStarLevelPicker` and
    `OneStarResult`, and only says what earns the star (`markOf` in its `progress.ts`). Its
    machine keeps the time with `clock.ts`. River Crossing has three stars and its own versions.

- **River Crossing** (`src/features/river-crossing/`, `/river-crossing`):
  ferry everyone over; a shore the boat leaves is checked for eating pairs.
  `logic.ts` (rules, 160 levels), `machine.ts` (playing → sailing → playing |
  won, or playing → lost), `progress.ts` (saved progress).
  - 160 fixed levels, all open from the start (0005). `logic.test.ts`
    solves every level, so `minTrips` and `minBroughtBack` (so the stars) are
    exact: 3 stars for the fewest trips with no needless ferrying (0003), 2 for
    up to two more trips, else 1. No high-score list.
  - A win's time (0003): the machine keeps `playedMs` and `runningSince`, never a ticking value
    (`playedMsOf`); `usePauseWhenHidden.ts` stops it while the page is hidden. `playedMs` is
    null for a game saved before time was kept, so it gets none. `formatPlayTime` writes it
    with `Intl`, so it needs no translation.
  - Progress is the best win (trips, items brought back and time) per level **id**
    (`puzzle:river-crossing`); open levels and stars are derived.
    Levels can be reordered, but never rename an id.
  - "Open all levels" in Settings (`areAllLevelsOpen`, 0014) is on by default and shared by all
    games; off brings the locks. Only a game that passes `hasLevelLocks` to `GameLayout`
    shows the switch, so not the landing page.
    `isUnlocked` is about wins only; `LevelPicker`'s `isOpen` adds the setting
    and the level in play.
  - The Animations switch in Settings (0007) works the same way: `hasAnimationsSwitch` on
    `GameLayout` shows it and makes it count (`useAnimationsSwitch.ts`). Other pages
    follow only the device.
  - "Delete progress" in Settings (0001) shows where a page passes
    `onDeleteProgress`: in a game only its own (`deleteProgress` in `progress.ts`),
    on the landing page every game's (`deleteAllProgress.ts`, every `puzzle:` key
    but settings and language, so a new game is included by itself).
  - The game in play survives a reload (0009): `savedGame.ts` keeps one game
    (`puzzle:river-crossing-game`, by level id), saved while `playing`, dropped on a
    win or loss, and given to the machine as `input.game`. A new context field that
    should survive goes in `GameInProgress` (`machine.ts`).
  - The level map (`LevelMap.tsx`) shows one chapter of ten (0014); the tabs
    are native radios. Chapters are derived from the level numbers
    (`chapters.ts`), so a new level needs no change.
    A perfect chapter's tab shows the gold `Crown` (`isChapterPerfect` in `progress.ts`).
  - Which levels, in what order and with whom: 0005. `analysis.test.ts` and
    `logic.test.ts` check most of its rules. A level has at most as many of a kind
    as there are markings (`markingCountOf`).
  - The level's `score` (0005) is under its name in `LevelPicker`, after a word for it
    (`levels.howHard`, from `difficultyOf`), and in the "?"
    help beside the word "Difficulty". It is stored in `LEVELS` and checked by `analysis.test.ts`.
  - The recommended age (0005) follows from the score (`minAgeOf` in `logic.ts`) and is
    only in the "?" help. 5+ and 8+ come from similar puzzles, 10+ and 12+ are a guess.
  - Difficulty (0005): `analysis.ts` measures a level, `levelsDoc.ts` writes
    `docs/river-crossing/levels.md`; the maths is in `theory.md` beside it.
    After changing a level: `pnpm test:run analysis -u`. Neither file is in
    the app's bundle.
  - The animals' own rules (0005) in code: `guard` on a pair in `EATING_PAIRS` (the
    dog for the sheep, a goose for another goose), `isChase` (the cat, one of
    two roosters, and the elephant, scared by a mouse, run out of the scene on a loss), `isQuarrel` (a pair of one kind
    takes two of it), and `needsCompany` (chick; only animals are company,
    `isCompany`) and `shunsCompany` (skunk, which sails with food only), which make `whyStuck` grey out the sail
    button.
  - A loss is a `Loss` (`findLoss` in `logic.ts`): a pair (`findEaten`), or a crowd that wakes
    the owl (`fearsCrowds`). Check a shore with `findLoss`, never with `findEaten` alone. The
    owl sleeps until it flies off (0002).
  - With two seats and no food a cow plays like a skunk, so `analysis.ts` treats whoever fills
    the boat as sailing alone. Without corn, two roosters play like a mouse and
    its cheese, which the fingerprint doesn't see.
  - `mazeOf` (`analysis.ts`) does: it compares the positions and safe trips of two puzzles,
    whatever their rules, and `analysis.test.ts` allows no two levels the same maze but 5 and 13.
  - A new level moves the ones after it: `e2e/river-crossing-one-row.spec.ts` has
    two level numbers to update, `river-crossing-run.spec.ts` one.
  - An animal drawn from the side needs an entry in `LOOKS_TOWARDS` (`ItemPicture.tsx`), so
    that it turns to run forwards on a loss (0002).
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
    boat, not in the dock. It pulses once the boat is full, and after a tap on someone on the
    far shore (`isBoatCalled`). It is hidden, not
    removed, while sailing, so it keeps keyboard focus. Its picture is the scene's
    own boat in one colour (0002, `BoatIcon.tsx`).
  - A tap that isn't allowed is kept as `refusedItem` in the machine (not saved) until the
    next move; a second one on the same item shakes it (0001, `shake` in `Scene.tsx`).
  - Overlapping taps on the items (0001) get their click from `useOverlappingTaps`
    (`src/utils/`), as browsers only click for a lone finger. It needs the items'
    `touch-pan-x touch-pan-y`: with pinch-zoom allowed, the browser cancels drifting fingers.
    The sail button doesn't have it.
    The "?" help says so where `canTwoSail` (`logic.ts`) and the device has a touchscreen (CSS only).
  - The hint (0008): `hint.ts` works out the best next trip from any position,
    and `pointersFor` what to tap for it. The machine only keeps whether a hint
    is offered and shown. Its orange ring is a fixed `amber-600`, not `warning`,
    which is yellow in dark mode while the scene keeps its colours.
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
  - Small creatures that cross the goal's shore share `ShoreWalker`, and what floats by shares
    `Drifters` (`VisitorPicture.tsx`). A look's `landmark` (the snowman) is drawn at most once
    per scene. `WaterLilies.tsx` has fixed places, clear of the boat and the sail button.
  - The duck dives for the boat (0007): `duckDive.ts` works out when, from the clock of its CSS
    animation, so its numbers must match `swim-past` in `index.css`.
  - A loss plays out in stages (0007, `useLossStage.ts`): waiting for the boat, the warning
    sign on the eater (`AlertSign.tsx`), the strike. Only the scene knows them: the machine
    is in `lost` at once, so nothing waits. Move things on a loss by `strike`, not `loss`.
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
    `GameLayout`'s `catalog` slot, shown once any level is won.
    Its cards follow from `EATING_PAIRS` (`pairsOf`), so a new pair or animal
    shows up by itself.
  - Two of a kind differ in markings, and a little in colour (0002). `drawCoats`
    (`scenery.ts`) draws both as numbers per item: `coats.ts` turns the shade
    into `--coat`, which the drawings use with the usual colour as fallback, and
    `ItemPicture` counts the marking around the kind's `markings`.
  - In snow the elephant has a winter look (0007): the scene passes the captain's `outfit`, and `ItemPicture`
    picks from `ELEPHANT_WINTER_LOOKS` by the same `marking` as the ear, so nothing more is saved.
    Keep their number without a common factor with its seven markings, or some pairs never come.
    The same goes for the cow's `COW_BEANIES` and its two markings. In rain the cow has a hat
    (`COW_RAIN_HATS`) and the cat is grumpy (`GRUMPY_EYES`).
  - An animal here is never one that has only a face (0002): `ITEM_SEATS` and `ANIMALS` share no
    key (tested).

- **Sound** (0006): `sound.ts` (Web Audio player, clips in `public/sounds/`)
  and `settings.ts` (`puzzle:settings`) in `src/features/game-shell/`.
  A game's machine emits events and one hook plays them:
  `useRiverCrossingSounds.ts` is the example to copy. Clips load only on a
  game that has sound, and only while the switch is on. Only River Crossing
  has sound so far. `playClip` returns what takes a delayed clip back: a restart must
  cancel all of a loss (`lossSounds`), which waits for the warning sign (0007, `ALERT_DELAY_MS`).
  - Off, Simple or Animals: a game that passes `hasAnimalSounds` to `GameLayout` gets the
    choice of three instead of the switch. Stored as `isSoundEnabled` (shared) and
    `areAnimalSoundsEnabled`; Animals is the default.
  - The volume (`soundVolume`, one for all games) is applied in `playClip`, so no game has to.
  - Variants (0011) take turns with `nextClip`. A new animal needs an entry in `VOICE_CLIPS`,
    or the typecheck fails. `/_debug/river-crossing/sounds` plays every clip.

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
  No `[param]` pages yet; `toRoutePath` would need them added.

- **Game page layout** (`GameLayout`), top to bottom: one row with the game
  name and all its buttons (settings last, 0004; `Layout.tsx` is only the
  page's column), level
  picker, board, sticky dock (the game's controls, then its
  result). The app's logo and name are only on the landing
  page (`Landing.tsx`), so every dock needs a `HomeButton`, also once a game
  ends (0004).
- **UI components** (0004): shadcn/ui for overlays and settings, `GameButton`
  for round dock buttons (`asChild` for links).
- **Levels** are numbers with marks and locks. In code a level is a 0-based number; the
  game maps it to its own settings.
- **No high scores** since 2026-12-29 (0003), and nobody says who played. The code is in Git.
- **Art style** (0002): flat SVG, no emoji, contrast ≥ 3:1. Animal faces live
  in `src/features/game-shell/components/AnimalFace.tsx` (64×64). Only the panda is in use, on the crash
  page. No test checks contrast.

- Stack: React 19, TypeScript 7, Vite 8, Tailwind 4, shadcn/ui
  (radix-nova) on Radix, lucide-react, i18next, XState + Zustand, React
  Router 8, Vitest + Testing Library, Playwright, oxfmt + oxlint, husky +
  lint-staged.
- Git hooks: pre-commit runs `lint-staged` (oxfmt, then oxlint, on staged
  files); pre-push runs `pnpm check`
  (tsc app + node, oxlint on the whole repo, whether the committed
  license list is up to date, and the tests that solve every River Crossing level,
  as Vercel deploys without waiting for CI). The other unit tests run only in CI.
  A push of only Markdown and `docs/` pictures skips them (`.husky/pre-push`).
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
- **Publishing**: https://www.puslo.app/ (Vercel, the main address; `puslo.app`
  redirects to it). Every push to `main` deploys, without waiting for CI. The
  Vercel project is `puzzle-games` in the owner's private account
  (`kunuk-nykjaers-projects`), not the work account the CLI may be logged in to.
- **Mirror**: https://kunukn.github.io/puzzle-games/ (GitHub Pages). A push
  to `main` deploys once every job in `.github/workflows/ci.yml` passes. Pages
  takes the build from the workflow, so there is no `gh-pages` branch.
  - Pages can't answer `/river-crossing` after a reload, so `pnpm build:pages`
    uses hash routing (`/#/river-crossing`, `VITE_USE_HISTORY_ROUTING=0`). Dev
    and Vercel keep normal addresses.
  - Saved progress belongs to the address, so the mirror and `www.puslo.app`
    each keep their own.
- **Logo** (0002): the captain in the boat, `public/favicon.svg`, which the landing page shows too.
  After changing it: `pnpm icons` and `pnpm social-preview`.
- App name: **Puslo** on the landing page, the same in every language and script,
  as it matches the address. The repo and the Vercel project are still `puzzle-games`.
- **Offline** (0010): `vite-plugin-pwa` in `vite.config.ts` caches the whole build (about
  1.5 MB, 0.5 MB of it sounds); `main.tsx` registers it and checks for updates. `pnpm dev` has no service worker:
  test with `pnpm build && pnpm preview`, or `e2e/pages/offline.spec.ts`.
  - A new file type in `public/` must be added to `globPatterns`.
  - Never just remove the plugin: ship `selfDestroying: true` first, as Vercel answers a
    missing `sw.js` with `index.html` and players would be stuck on their version.
  - `react` and `vendor` are chunks of their own, so an update downloads little.
  - `#status-bar-fill` (`index.html`, `index.css`) keeps iOS from blurring the top of the
    installed app.
  - `pnpm icons` redraws the home-screen icons from `public/favicon.svg` (ImageMagick 7).
- **Search and link previews**: crawlers get one English text per address, from
  `src/app/seo.ts` (not in the app's bundle). The `seo` plugin in `vite.config.ts`
  fills in `index.html`, writes a file per game in `GAME_PAGES` and the sitemap.
  - A listed game needs an entry in `GAME_PAGES` and a rewrite in `vercel.json` once it
    is out of alpha (`seo.test.ts` checks both). So Treasure Dig and Find 5
    Mistakes have neither yet.
  - The tab says "Puslo — Puzzle games", translated, and "River Crossing —
    Puslo" on a game's page (`useDocumentTitle.ts`). Search engines run the app, so the
    English titles must match those in `seo.ts` (tested).
  - The mirror is `noindex` (`VITE_ROBOTS_NOINDEX`), so it doesn't compete.
  - Google Search Console has `puslo.app` as a domain, with the sitemap submitted
    (2026-12-27). Keep its TXT record in Vercel's DNS, or Google drops the ownership.
  - The README's screenshots (`docs/river-crossing/images/`) are taken by hand. A new animal
    or rule needs a line in the README's list, and a new `everyone.png`.
  - `pnpm social-preview` redraws the shared link's picture from the real game: run it
    after a visible change to the scene, the animals or the logo.
- **Colours** follow the device, or the Appearance choice in Settings (0004), using the
  `light-dark()` tokens in `src/index.css`. The choice is `theme` in `puzzle:settings`;
  `useTheme.ts` puts it on `<html data-theme>`, and a script in `index.html` does so before
  the first paint. Tailwind's `dark:` follows it too. Set `color-scheme` only in a
  stylesheet: the build replaces `light-dark()`, so an inline style works only in dev
  (`e2e/pages/theme.spec.ts` checks the built app).
  `/_debug/colors` shows every token, read from the stylesheet's text, in light and dark.
- Landing page: picture-first cards (big picture, game name, play button;
  no description). A game is listed only once its page exists, so a child
  never taps a dead card. Catalogue: `src/features/landing/games.ts`.
  All three games are listed (`isListed`); an unlisted one opens only by address.
- **Stage** (`stage: "alpha" | "beta"` in the same catalogue): a tag on the
  game's card and beside its name on its page (`GameStageTag`). A finished
  game has none, like River Crossing. The other two are in alpha.
- i18n: 14 languages (`src/i18n/`), English bundled, the rest
  lazy chunks. Picked in Settings (gear in the header, shadcn Sheet with
  the language, and a switch for sound (in River Crossing a choice of three), the volume, and light or dark, plus switches for animations and opening all levels in River Crossing and deleting progress there and on the landing page), saved as `puzzle:language`. Arabic is RTL via
  `<html dir>` + Radix `Direction.Provider`; maps stay `dir="ltr"`. Simple
  words for kids; game names are translated. `locales.test.ts`
  checks keys, plural forms, placeholders and digits per language.
- **Crashes** show `ErrorPage` (`src/components/layout/`, 0001), the `errorElement` of
  the root route: for a page that throws, and for one whose code is gone after a deploy.
- **Browser translation** (Google Translate) moves text nodes, and React crashes when it
  later removes one (`NotFoundError: … 'removeChild' on 'Node'`). `index.html` opts out
  of it, but extensions and some browsers may not listen. So text that comes
  and goes needs its own element, or to be one string: never `{isX && t(…)}`
  beside other children.
- `scrollbar-gutter: stable` is dropped while Radix locks scrolling
  (`body[data-scroll-locked]`), or a sheet stops short of the screen edge
  on desktops with classic scrollbars.

## Next up

### River Crossing (main focus)

- [ ] The lion, step two. It is built, with its sounds (three grunts for boarding and five roars,
      `ROAR_CLIPS`, for a loss), and it stays, the owner decided. It is on 30 levels, all with an
      id that starts with `lion-`: 19, 22, 25, 29, 33, 37, 40, 43, 47, 51, 55, 60, 64, 68, 71, 74,
      78, 88, 92, 95, 97, 100, 103, 106, 110, 114, 120, 124, 129 and 133. The owner plays them, more
      than once, and the dull ones go. Played and fun: 19, 29, 37 and 47. Then: 0002, `theory.md`, the
      README's list and `everyone.png`, and the level numbers in the rest of this file and in
      0005, which are from before the lion.
- [ ] Check the recommended ages (0005): note each child's age and the first level they
      can't solve alone. 10+ and 12+ need it most.
- [ ] Look at River Crossing on a real phone: the pictures, every weather, the rule and trip
      popovers, the catalog, the level map. Mostly only seen in Chromium.
- [ ] Watch children use the hint: do they notice the light bulb, and are three
      losses the right moment?
- [ ] Watch children meet the chick, now on level 4: is the heart on the empty
      seat enough? Note where they get stuck and compare it with the
      "Difficulty" number: the score is a guess until then (0005), and it orders
      the levels.
- [ ] Watch children play the new order: are levels 1–26, all easy, too slow? Does
      the classic work as late as level 52?
- [ ] Watch children play the later levels. The owner has played the 130 before the owl and finds
      them fun (2026-12-26), so what is open is about children: is bringing five
      animals back too much? Do levels 24, 30 and 36 explain the skunk, and 43 that
      food may join it, without words, 10, 11 and 22 the geese, 13 and 17 the roosters, 12
      and 15 the elephant, and 16 and 18 the owl?
- [ ] Play the other nine owl levels (16, 18, 35, 51, 84, 90, 104, 117, 131): they were added after
      measuring only, against 0005. Swap the dull ones. (76 is played, and fun.)
- [ ] The geese chain: 10, 22, 27 and 38 are a fox and two geese, then with a cat, a cow, and
      both, which no rule touches. Watch whether children find them alike; if so, swap 22 or 27.
      Nine more levels are an earlier one plus such a bystander (`docs/log.md`, 2026-12-27).
- [ ] Later, only if children ask for more than 160 levels: today's animals still
      have room, also between 13 and 14 (`docs/river-crossing/theory.md`).
- [ ] Later: new animals with new rules, picked and measured in 0005 ("Picked for later"):
      the sparrow first, then the monkey. One at a time.
- [ ] Watch whether the time on won levels makes children rush (0003). If so, take it off the
      win panel first.
- [ ] Watch whether children, and the adults beside them, tire of the animals' voices, or
      whether the skunk, the wolf or the long rooster sounds wrong. Clips are easy to swap.
- [ ] Watch whether children like the elephant's and the cow's winter looks, or take them for a
      clue. If they like them, the cow could get horn socks and a blanket too (0007).
- [ ] Watch whether children take the grumpy cat in the rain for a clue, or find it angry. If not, 0007
      has more ideas for rain, such as a goose with swimming goggles.
- [ ] Later: a water sound for sailing (0006). Small, and separate from the rest.
- [ ] Watch River Crossing's scene on a real iPhone: smoothness and battery, and the new
      fading waves (2026-12-28, only seen in Chromium). The owl flying off
      (level 16, sail with nobody aboard) looks right in the simulator's Safari.
- [ ] Tap two animals at once on a real iPhone and iPad: do both board, once each? Only
      tested in Chromium; the simulator can't do two fingers.
- [ ] Listen to the sounds on a real iPhone (Safari and installed). With the phone at its
      loudest, is 10% volume quiet enough, and are the animals still heard (0006)? If too
      faint, try a power of 1.75 in `volumeGain` (`sound.ts`).

### The platform

- [ ] A native speaker's look at the texts in every language. Newest: what a level earned
      (`levels.mark`, `levels.won`), the star in the help (`findMistakes.help.star`,
      `treasureDig.help.star`), deleting in every game (`common.deleteProgress.questionAllGames`), the tip about two
      fingers (`riverCrossing.help.twoFingers`), how hard a level is
      (`levels.howHard`, most of all `veryHard`), the sound choice
      (`common.soundOff`, `soundSimple`, `soundAnimals`, `volume`), light or dark (`common.theme*`), the skunk (`riverCrossing.help.skunk` and `skunkFood`), the tab titles (`app.documentTitle`) and the error page (`error.*`).
- [ ] Try the installed app on a real iPhone and iPad: airplane mode, sound, the "?" help
      and the level list opening below their buttons, the top of the screen. An installed
      iPad app can report too short a window, so that a popover flips above its button and
      is cut off. Not seen here yet; if it happens, `collisionPadding={{ top: 10_000 }}`
      and a `max-h` in `svh` stop it.
- [ ] On a real iPhone, choose the opposite of the device's light or dark: do the bars
      follow? They do in the simulator (iOS 27.2), in Safari and installed, also after a
      restart. Known: Safari's bottom strip keeps the old colour until the settings close.
- [ ] Analytics: later. Notes in `docs/reference/offline-and-launch.md`.

### Later: the other games

- [ ] Treasure Dig: more levels. Each needs a new idea, not a larger map (0013). Measure and play the
      two-treasure twist first.
- [ ] Treasure Dig polish ideas: sounds, a dig animation, arrow-key
      movement on the map (now Tab through squares). In a landscape phone window the map doesn't fit.
- [ ] Find 5 Mistakes: play the 10 levels (0012). Is the climb right, and is 9, with three colours,
      harder than 8? Then more levels, larger grids among them.
- [ ] Find 5 Mistakes: less plain figures (0012). One set per ten levels, starting with the animal
      faces in `AnimalFace.tsx`, then lookalikes.
- [ ] Find 5 Mistakes polish ideas: sounds, a hint button, a daily puzzle,
      arrow keys on the grid (now up to 108 Tab stops before the dock), a
      check on a real phone.
- [ ] Polish Treasure Dig, then take it out of alpha.
- [ ] Polish Find 5 Mistakes, then take it out of alpha.
- [ ] Next game: Safecracker or Lineup (see `docs/game-ideas.md`).
- [ ] Sounds for Treasure Dig and Find 5 Mistakes (0006), like River Crossing's.
