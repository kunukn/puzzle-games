---
name: browse-app
version: 1.0.0
description: Browse and interact with the running Puzzle Games app using any available browser MCP tools (Playwright MCP, Chrome DevTools MCP, or similar). Use when the user wants to open the app, inspect a page, play or test a game, or visually debug the UI.
allowed-tools:
  - Read
  - Bash
  - Grep
  - Glob
  - mcp__playwright__browser_navigate
  - mcp__playwright__browser_snapshot
  - mcp__playwright__browser_take_screenshot
  - mcp__playwright__browser_click
  - mcp__playwright__browser_type
  - mcp__playwright__browser_press_key
  - mcp__playwright__browser_resize
  - mcp__playwright__browser_handle_dialog
  - mcp__playwright__browser_evaluate
  - mcp__chrome-devtools__navigate_page
  - mcp__chrome-devtools__take_snapshot
  - mcp__chrome-devtools__take_screenshot
  - mcp__chrome-devtools__click
  - mcp__chrome-devtools__fill
  - mcp__chrome-devtools__press_key
  - mcp__chrome-devtools__resize_page
  - mcp__chrome-devtools__handle_dialog
  - mcp__chrome-devtools__evaluate_script
---

# Browse App

Browse and play the running app with whichever browser MCP tools are connected.

## URLs

The port is `DEV_PORT`: 5190, unless `.env.local` sets another, as git worktrees do.
Use the one this prints in place of 5190 below:

```bash
cat .env .env.local 2>/dev/null | grep '^DEV_PORT=' | tail -1
```

| Page              | Local dev (`pnpm dev`)                    |
| ----------------- | ----------------------------------------- |
| Landing page      | `http://localhost:5190/`                  |
| Treasure Dig      | `http://localhost:5190/treasure-dig`      |
| Find 5 Mistakes   | `http://localhost:5190/find-mistakes`     |
| River Crossing    | `http://localhost:5190/river-crossing`    |
| Debug pages       | `http://localhost:5190/_debug`            |
| Icons             | `http://localhost:5190/_debug/icons`      |
| Shared game parts | `http://localhost:5190/_debug/game-shell` |

`src/app/paths.ts` has the full list. Unknown addresses go to the landing page.

Live: `https://www.puslo.app/` (Vercel). Mirror:
`https://kunukn.github.io/puzzle-games/` (GitHub Pages, hash addresses like
`/#/river-crossing`).

## Instructions

### 1. Make sure the dev server is running

Check with `curl -sf http://localhost:<port>/ > /dev/null`. If it isn't running,
start `pnpm dev` from the repo root as a **background** command with output to
`.temp/dev.log`, and wait for the `Local:` line. Stop it at the end only if
this skill started it.

### 2. Load the page

Navigate, take an accessibility snapshot (best for interaction) and a
screenshot, then describe the page.

### 3. Play

- Read the game's rules in `src/features/<game>/logic.ts` first (River Crossing's
  are in its `engine/`), and
  `MEMORY.md` beside it for its levels.
- Play from what the page shows. Don't read the treasure or the mistakes from
  app internals.
- For many moves, one Playwright code run is far faster than one tool call per
  tap. River Crossing's solutions are in `docs/river-crossing/levels.md`.
- Changing level starts a new game at once, with no dialog.
- A reload starts a new game: only the items below are saved.

### 4. Saved data

`localStorage` keys. All but the language are Zustand `persist` stores: the data is
under `state`, beside a `version`.

- `puzzle:river-crossing`, `puzzle:find-mistakes`, `puzzle:treasure-dig`: the best win per level id
- `puzzle:levels`: each game's last level
- `puzzle:language`: the language, as a JSON string

Only clear or change them if the user asks.

### 5. Check the layout

Resize to **360×780** and take a full-page screenshot; nothing may scroll
sideways. Also look at dark mode, Arabic (right-to-left) and a short window
(375×553), where the dock can cover the board.

## Scratch files

Screenshots, logs and scripts go in the gitignored `.temp/`, never the repo
root. Pass an explicit filename, e.g. `.temp/browse-<slug>.png`.

## Tips

- Check the console after interacting. A clean run has only the React DevTools
  line, plus click-to-source hints when `VITE_CODE_INSPECTOR=1` is set.
- Hover styles can linger in screenshots; check before calling it a bug.
- Log real, out-of-scope bugs in `BUGS.md`, as described in `AGENTS.md`.
