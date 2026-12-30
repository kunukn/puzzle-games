# Project memory

What a new chat session needs to know: the goal, what the games share, how the
app is built, and the to-do list. Each game has a `MEMORY.md` of its own. Update
them at the end of every work session, and keep "Next up" current. Lessons and
failed attempts that nothing else records go in `docs/log.md` (rule in
`AGENTS.md`); it isn't loaded by itself.

## Goal

A platform of turn-based mini puzzle games: a landing page that presents each
game, with each game as its own page. Every game shares one layout: the
level picker at the top, a responsive board in the middle and the controls
below it (0014).

- **Fun, never tedious.** A puzzle should feel like play, not like work: harder means more to think
  about, not more of the same steps. How River Crossing's levels are picked for it: 0005.
- **Main focus: River Crossing** (`/river-crossing`, decided 2026-12-25). All
  other games are secondary and for later, both the two already built and new
  ones: don't suggest or start work on them unless asked.
- **Game ideas:** `docs/game-ideas.md`. Six ideas, in build order:
  Treasure Dig (first), Liar's Code, Safecracker, Swap Lock, Lineup,
  Chain of Locks. Oracle was dropped (its questions need reading). Find 5
  Mistakes was added later and built second, River Crossing third.
- **Audience: everyone**, including kids who can't read yet. Every game must be
  playable without reading (`docs/product/decisions/0001-play-without-reading.md`).

## The games

Read a game's `MEMORY.md` before working on it: how it is built, and its own "Next up".

| Game            | Address           | Its memory                              | Records          | Levels | Stage    |
| --------------- | ----------------- | --------------------------------------- | ---------------- | ------ | -------- |
| River Crossing  | `/river-crossing` | `src/features/river-crossing/MEMORY.md` | 0005, 0007, 0008 | 200    | finished |
| Find 5 Mistakes | `/find-mistakes`  | `src/features/find-mistakes/MEMORY.md`  | 0012             | 10     | alpha    |
| Treasure Dig    | `/treasure-dig`   | `src/features/treasure-dig/MEMORY.md`   | 0013             | 7      | alpha    |

## Decisions

Design rules, with the options rejected, live in `docs/product/decisions/`
(cited as 0001, 0002, …). The rest of this file covers how things are built.

## What the games share

In `src/features/game-shell/`, unless another place is named.

- **Game page layout** (`GameLayout`), top to bottom: one row with the game
  name and all its buttons (settings last, 0004; `Layout.tsx` is only the
  page's column), level
  picker, board, sticky dock (the game's controls, then its
  result). The app's logo and name are only on the landing
  page (`Landing.tsx`), so every dock needs a `HomeButton`, also once a game
  ends (0004).
- **Numbered levels** (0014): `LevelPicker` and `LevelMap` (given a game's levels, marks and
  times), `LevelResult` (the dock at the end), `chapters.ts`, `difficulty.ts`, and
  `isLevelUnlocked` and `savedOpenLevel` in `levels.ts`. Their texts are under `levels.` in the
  locale files.
  - In code a level is a 0-based number; the game maps it to its own settings. Players see
    `levelNumberOf`, as a last level may have a `number` of its own, with open places before it.
  - A game with one star per level (Find 5 Mistakes, Treasure Dig) uses `OneStarLevelPicker` and
    `OneStarResult`, and only says what earns the star (`markOf` in its `progress.ts`).
    River Crossing has three stars and its own versions.
  - The level map shows one chapter of ten; the tabs are native radios. Chapters are derived
    from the level numbers, so a new level needs no change. The tab of a chapter with every
    level won shows a `Crown`: bronze, silver or gold (`crowns.ts`).
  - A level's `score` is under its name in `LevelPicker`, after a word for it
    (`levels.howHard`, from `difficultyOf`), and in the "?" help beside the word "Difficulty".
- **Saved progress**: `createProgressStore` keeps the best win per level **id**
  (`puzzle:<game>`); open levels and stars are derived. Levels can be reordered, but never
  rename an id.
- **A win's time** (0003): a machine keeps `playedMs` and `runningSince`, never a ticking value
  (`clock.ts`; River Crossing has its own, as its clock starts with the first move).
  `usePauseWhenHidden.ts` stops it while the page is hidden. `formatPlayTime` writes it with
  `Intl`, so it needs no translation.
- **Changing level mid-game** starts the new level at once (no dialog:
  games are short and a dialog needs reading). Each game's last level is
  remembered (`src/features/game-shell/levels.ts`).
- **No high scores** since 2026-12-29 (0003), and nobody says who played. The code is in Git.
- **Settings** (`SettingsSheet.tsx` in `src/components/layout/`, saved by `settings.ts` in `puzzle:settings`) has the
  language, sound, volume, and light or dark on every page. A game's page turns on the rest with
  props of `GameLayout`:
  - `hasLevelLocks`: "Open all levels" (`areAllLevelsOpen`, 0014), on by default and shared by all
    games; off brings the locks. `isUnlocked` is about wins only; `LevelPicker`'s `isOpen` adds
    the setting and the level in play.
  - `onDeleteProgress`: "Delete progress" (0001), in a game only its own (`deleteProgress` in
    `progress.ts`). On the landing page it is every game's (`deleteAllProgress.ts`, every
    `puzzle:` key but settings and language, so a new game is included by itself).
  - `hasAnimationsSwitch`: the Animations switch (0007, `useAnimationsSwitch.ts`), only in River
    Crossing. Other pages follow only the device.
  - `hasHints`: a choice of three for hints, Off, Stuck (the default) or Always (`hintMode`, 0008),
    only in River Crossing.
  - `hasAnimalSounds`: a choice of three for sound, Off, Simple or Animals, instead of the switch.
    Stored as `isSoundEnabled` (shared) and `areAnimalSoundsEnabled`; Animals is the default.
  - On localhost only, every page also links to `/_debug` (`src/app/isLocalhost.ts`).
- **Sound** (0006): `sound.ts` (Web Audio player, clips in `public/sounds/`). A game's machine
  emits events and one hook plays them: `useRiverCrossingSounds.ts` is the example to copy.
  Only River Crossing has sound so far. Clips load only on a game that has sound, and only while
  the switch is on.
  - The volume (`soundVolume`, one for all games) is applied in `playClip`, so no game has to.
  - `playClip` returns what takes a delayed clip back. Variants (0011) take turns with `nextClip`.
- **Help**: a "?" beside each game's name (`HelpButton`, a Radix popover; `GameLayout` requires a
  `help`). Pictures first.

## Look and language

- **UI components** (0004): shadcn/ui for overlays and settings, `GameButton`
  for round dock buttons (`asChild` for links).
- **Art style** (0002): flat SVG, no emoji, contrast ≥ 3:1. Animal faces live
  in `src/features/game-shell/components/AnimalFace.tsx` (64×64). Only the panda is in use, on the crash
  page. No test checks contrast.
- **Colours** follow the device, or the Appearance choice in Settings (0004), using the
  `light-dark()` tokens in `src/index.css`. The choice is `theme` in `puzzle:settings`;
  `useTheme.ts` puts it on `<html data-theme>`, and a script in `index.html` does so before
  the first paint. Tailwind's `dark:` follows it too. Set `color-scheme` only in a
  stylesheet: the build replaces `light-dark()`, so an inline style works only in dev
  (`e2e/pages/theme.spec.ts` checks the built app).
  `/_debug/colors` shows every token, read from the stylesheet's text, in light and dark.
- **Logo** (0002): the captain in the boat, `public/favicon.svg`, which the landing page shows too.
  After changing it: `pnpm icons` and `pnpm social-preview`.
- App name: **Puslo** on the landing page, the same in every language and script,
  as it matches the address. The repo and the Vercel project are still `puzzle-games`.
- **Languages**: 14 (`src/i18n/`), English bundled, the rest
  lazy chunks. Picked in Settings, saved as `puzzle:language`. Arabic is RTL via
  `<html dir>` + Radix `Direction.Provider`; maps stay `dir="ltr"`. Simple
  words for kids; game names are translated. `locales.test.ts`
  checks keys, plural forms, placeholders and digits per language.

## The app

- **Landing page**: picture-first cards (big picture, game name, play button;
  no description). A game is listed only once its page exists, so a child
  never taps a dead card. Catalogue: `src/features/landing/games.ts`.
  An alpha game has a card only on localhost (`getListedGames`, since 2026-12-30);
  elsewhere it opens only by address.
- **Stage** (`stage: "alpha" | "beta"` in the same catalogue): a tag on the
  game's card and beside its name on its page (`GameStageTag`). A finished
  game has none, like River Crossing. The other two are in alpha.
  An alpha game's card is toned down (`GameCard`): a pale grey picture and a play button that
  isn't green.
- **File-based routing** (2026-12-24): a file in `src/pages/` is a page at
  the same address (`treasure-dig.tsx` → `/treasure-dig`, `[...path].tsx` →
  unknown addresses). It re-exports the feature's page as `Component`;
  `src/app/router.tsx` collects the files with `import.meta.glob`. Every page
  but the landing page is its own chunk. A new page also needs an entry in
  `src/app/paths.ts` (`router.test.ts` checks that they match). Chosen over
  React Router's framework mode and TanStack Router: no new packages.
  Debug pages about one game go in `_debug/<game>/`; shared ones stay in
  `_debug/`. Each starts with `DebugPageHeader` (`src/debug/`), the way back to `/_debug`.
  No `[param]` pages yet; `toRoutePath` would need them added.
- **Crashes** show `ErrorPage` (`src/components/layout/`, 0001), the `errorElement` of
  the root route: for a page that throws, and for one whose code is gone after a deploy.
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
  - A game needs an entry in `GAME_PAGES` and a rewrite in `vercel.json` once it
    is out of alpha (`seo.test.ts` checks both). So Treasure Dig and Find 5
    Mistakes have neither yet.
  - The tab says "Puslo — Puzzle games", translated, and "River Crossing —
    Puslo" on a game's page (`useDocumentTitle.ts`). Search engines run the app, so the
    English titles must match those in `seo.ts` (tested).
  - The mirror is `noindex` (`VITE_ROBOTS_NOINDEX`), so it doesn't compete.
  - Google Search Console has `puslo.app` as a domain, with the sitemap submitted
    (2026-12-27). Keep its TXT record in Vercel's DNS, or Google drops the ownership.
  - Each page has its own link preview picture (`image` in `seo.ts`, its scene in
    `scripts/generate-social-preview.ts`). `pnpm social-preview` redraws them all from the real
    game: run it after a visible change to the scene, the animals or the logo.
- **Browser translation** (Google Translate) moves text nodes, and React crashes when it
  later removes one (`NotFoundError: … 'removeChild' on 'Node'`). `index.html` opts out
  of it, but extensions and some browsers may not listen. So text that comes
  and goes needs its own element, or to be one string: never `{isX && t(…)}`
  beside other children.
- `scrollbar-gutter: stable` is dropped while Radix locks scrolling
  (`body[data-scroll-locked]`), or a sheet stops short of the screen edge
  on desktops with classic scrollbars.

## Tools and publishing

- Stack: React 19, TypeScript 7, Vite 8, Tailwind 4, shadcn/ui
  (radix-nova) on Radix, lucide-react, i18next, XState + Zustand, React
  Router 8, Vitest + Testing Library, Playwright, oxfmt + oxlint, husky +
  lint-staged.
- Dev server port: **5190**, the `DEV_PORT` in `.env`. A git worktree sets its own in
  `.env.local`, which Vite and Playwright both read. 5191 (`e2e:pages`) and 5199
  (`social-preview`, `everyone-picture`, `readme-screenshots`) are taken.
- Git hooks: pre-commit runs `lint-staged` (oxfmt, then oxlint, on staged
  files); pre-push runs `pnpm check`
  (tsc app + node, oxlint on the whole repo, whether the committed
  license list is up to date, and the tests that solve every River Crossing level,
  as Vercel deploys without waiting for CI). The other unit tests run only in CI.
  A push of only Markdown and `docs/` pictures skips them (`.husky/pre-push`).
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
- Supply chain: `minimumReleaseAge` 1 day and the
  `node-pty: "-"` override in `pnpm-workspace.yaml` (keeps code-inspector's
  terminal bridge off; `scripts/node-pty-absent.sh` checks the lockfile).
- `package.json` pins pnpm with `packageManager`, **not** `devEngines`
  (which `pnpm init` writes): npm 11 enforces `devEngines`, so `npx
  lint-staged` in the pre-commit hook failed with `EBADDEVENGINES`.
- Debug flags: `.env` holds the committed defaults (off, never secrets),
  `.env.local` your own. `VITE_RAINBOW_DEBUG=1`, or `?debug_rainbow=1` on any
  build, loads `public/rainbow.js`: Alt+Shift+R outlines every element.

## Next up

Each game's own list is in its `MEMORY.md`. River Crossing's comes first.

- [ ] A native speaker's look at the texts in every language. Newest: what a level earned
      (`levels.mark`, `levels.won`), the crowns (`levels.crown`), the star in the help (`findMistakes.help.star`,
      `starFirstTry` and `palm` in `treasureDig.help`, `treasureDig.help.star`), deleting in every game (`common.deleteProgress.questionAllGames`), the tip about two
      fingers (`riverCrossing.help.twoFingers`), how hard a level is
      (`levels.howHard`, most of all `veryHard`), the sound choice
      (`common.soundOff`, `soundSimple`, `soundAnimals`, `volume`), light or dark (`common.theme*`), the choice of hints (`common.hints*`), the cabbage (`riverCrossing.items.cabbage`, `riverCrossing.eats.sheepCabbage`), the goat (`riverCrossing.items.goat`, `riverCrossing.eats.wolfGoat`, `goatCorn` and `goatCabbage`), the guard dog (`riverCrossing.guards.dog`), the Chinese sheep, now 绵羊 beside the goat's 山羊, the skunk (`riverCrossing.help.skunk` and `skunkFood`), the sparrow (`riverCrossing.rides`, `riverCrossing.help.sparrowSeat`), trading places (`riverCrossing.help.trade`,
      `help.fadedPicture` and `place.home`), the tab titles (`app.documentTitle`) and the error page (`error.*`).
- [ ] Try the installed app on a real iPhone and iPad: airplane mode, sound, the "?" help
      and the level list opening below their buttons, the top of the screen. An installed
      iPad app can report too short a window, so that a popover flips above its button and
      is cut off. Not seen here yet; if it happens, `collisionPadding={{ top: 10_000 }}`
      and a `max-h` in `svh` stop it.
- [ ] On a real iPhone, choose the opposite of the device's light or dark: do the bars
      follow? They do in the simulator (iOS 27.2), in Safari and installed, also after a
      restart. Known: Safari's bottom strip keeps the old colour until the settings close.
- [ ] Analytics: later. Notes in `docs/reference/offline-and-launch.md`.
- [ ] Next game: Safecracker or Lineup (see `docs/game-ideas.md`).
