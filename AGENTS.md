# Project guidelines

Puzzle Games: a landing page plus several turn-based mini puzzle games.

**Read `MEMORY.md` first** — it holds the goal, decisions and the to-do
list. Update it at the end of each work session.

**Each game has its own `src/features/<game>/MEMORY.md`.** Read it before working
on that game, also when the work starts elsewhere, such as in `e2e/` or `docs/`.
It may load by itself (the `AGENTS.md` beside it), but don't count on it. A fact
goes in one file only: what one game needs in that game's, what several share in
the root one. A new game gets both files.

`docs/log.md` is for what the commit message, `MEMORY.md` and the decision
records don't say: a lesson, a failed attempt, a measurement. Add it under today's
date at the top, in a line or two; most sessions need no entry. Read the log only
when you need the history.

**Never give the user assignments.** "Next up" in a `MEMORY.md` is for work on the
app, and gets a new entry only when the user asks for one. A check that needs a
person (playing levels, watching children, listening, a real phone) goes in no
file: mention it once in the end-of-turn summary, if it matters.

@MEMORY.md

## Design decisions

`docs/product/decisions/` records why the games look and play the way they
do. Check its `README.md` before changing a design rule; when a rule is made
or changed, update its record in the same commit. When the user asks for
something that goes against a record, overwrite the record: the aim is to keep
the app simple, so the simpler rule wins.

## Conventions

- **TypeScript:** strict; `type`, never `interface`. Named exports only
  (config files excepted), `for…of` instead of `forEach`.
- **Names:** functions are verbs, booleans start with `is`/`has`/`should`, no
  abbreviations (`index`, not `idx`).
- **Imports:** `@/…` when not in the same folder; `react-router`, never
  `react-router-dom`.
- **State:** XState for game flow, Zustand for saved data. No third pattern.
- **UI:** native HTML first, then shadcn/ui (0004). After
  `pnpm dlx shadcn@latest add <name>`, change `import { cn } from "cn"` to
  `"@/utils/cn"` and run `pnpm remove cn`.
- **Text:** everything a player sees or hears goes through `t()`, with the key
  in every file in `src/i18n/locales/`; tone rules in
  `.github/instructions/translation.instructions.md`. Pages in `src/debug/`
  may use plain English. Give `Intl` the locale from `getIntlLocale()`.
- **Right-to-left:** use logical utilities (`ms-*`, `pe-*`, `start-*`,
  `text-end`), except on scenes and maps that are always `dir="ltr"`.
- **Comments:** only for what the code can't say. `/* */` when longer than one
  line; give each `useMemo` / `useCallback` its reason.
- **Blank line** after a single-line `return`.
- **Screens:** 360px wide is the minimum; design and check for that. Narrower
  is a bonus, never a goal: don't test it, or change a design, a text or code
  for it.
- **Scratch files** (screenshots, one-off scripts) go in `.temp/`.

Before writing tests, read `.github/instructions/testing.instructions.md`: it says
which kind to write. For a browser test also `e2e.instructions.md` beside it. Animations
get a debug page and unit tests, not a browser test.
Before building a daily puzzle, a code-guessing game or offline play,
look in `docs/reference/`: tested code and notes to start from.

## Bugs

`BUGS.md` lists the open bugs found while working on something else. Bugs in
what you were asked to do, or inside the change you're making, are fixed as
normal.

- **Log it, don't fix it,** when the fix would touch a file outside what was
  asked for. Fix it only when the user asks.
- **Only log a bug with a concrete cost:** something a player sees or loses, a
  latent hazard with a named trigger, dead code, or tooling friction every
  developer pays. Smaller things (accessibility polish, cosmetics,
  speculation) get one line in the end-of-turn summary instead.
- **Mention every new entry** in the end-of-turn summary.
- **Delete the entry in the commit that fixes it.** Git keeps the history.
- Planned work and ideas don't go here, but in "Next up" in a `MEMORY.md`, when
  the user asks for it.

Append entries at the bottom, newest last, each in its own `text` code block:

```text
<YYYY-MM-DD>
Component: <file path or component name>
Expected: <what should happen>
Actual: <what currently happens>
Repro: <one-line steps to reproduce>
Workaround: <none, or a short note>
```

## Commands

- `pnpm dev` — Vite dev server on port 5190, or on `DEV_PORT` in `.env.local`:
  give each git worktree its own, 5195 to 5198
- `pnpm build` — `tsc -b`, then Vite build
- `pnpm build:pages` — the GitHub Pages build (subfolder, hash routing);
  `pnpm e2e:pages` then tests what's in `dist/`
- `pnpm format` — oxfmt (run after every edit)
- `pnpm check` — typecheck, oxlint, the license list and the tests that solve
  every River Crossing level (also the pre-push hook); run as the final step
- `pnpm test` / `pnpm test:run` — Vitest; `pnpm e2e` — Playwright
- `pnpm licenses:update` — rewrite `THIRD-PARTY-LICENSES.md`; run after
  changing dependencies, and commit it (`pnpm check` and CI fail if it's stale)
- `pnpm everyone-picture` — retake the README's picture of everyone in River
  Crossing; run after a new animal or a visible change to one, look at the
  picture, and commit it
- `pnpm readme-screenshots` — retake the README's four screenshots of River
  Crossing; run after a visible change to the game's page or to the levels in
  them, look at the pictures, and commit them
- `pnpm simulate-players` — play every River Crossing level with simulated players,
  to test the levels' order; tables in `.temp/simulation/`
- `pnpm analyze` — bundle sizes, plus a treemap in `.temp/`

## Git

Solo repo: commit directly to `main`, Conventional Commits
(`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`).
Push only when asked, never force-push.

## Agent skills

For the `mattpocock-skills` plugin. The rules above win over a skill's own.

### Issue tracker

Specs and tickets are Markdown files in `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default names, on a ticket's `Status:` line. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` at the root, decisions in `docs/product/decisions/`. See `docs/agents/domain.md`.
