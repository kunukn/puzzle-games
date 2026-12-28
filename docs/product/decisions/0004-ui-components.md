# 0004 — shadcn/ui for overlays and settings, our own game controls

- **Updated:** 2026-12-29

## Context

A UI library offers behaviour (focus, keyboard, positioning, right-to-left) and looks. The games need the behaviour for a few overlays, but their looks have to suit small fingers and players who can't read (0001).

## Decision

Use a native HTML element when it does the job, then shadcn/ui on Radix. Game controls and boards are our own.

- **shadcn/ui** (`src/components/ui/`) is for overlays and settings. Add a component only when something needs it.
- **`GameButton`** is for the round picture buttons under a board: `main` (green) for the one thing to do next, `secondary` (grey) for the rest.
- **Every game has the same page and level picker** (0014).
- **Every game's dock has a home button** (`HomeButton`), while playing and once a game ends. The app's logo and name are only on the landing page: a game's page leads with its own name.
- **The dock's buttons come in the same order in every game:** the game's own (hint, give up), home, then start over. Home and start over are then always in the same place.
- **One row on top of a game's page:** the name first, then all buttons that aren't part of playing (weather, catalog, help, settings), as `TitleButton`s. Four fit beside the name at 360px; a long name takes two lines without a taller row. A row of its own for the settings cost the board 48px.
- **Light or dark is a choice of three in Settings, on every page:** Device (the default), Light and Dark. River Crossing's scene keeps its own colours in all of them.
- **What is selected is light green in light mode** (`--selected`), as grey looks disabled. It is much paler than the `main` button, which stays the one thing to do next. Dark mode keeps its lighter grey.
- **Boards, pieces and animals** are custom; no library covers them.

## Alternatives considered

- **Mantine, MUI or Chakra.** They bring their own look and theming alongside our Tailwind tokens, and are aimed at forms and dashboards.
- **HeroUI.** More playful and built on Tailwind, but overlaps with what we have.
- **daisyUI.** Cheerful and light, but only CSS, so Radix would still be needed.
- **React Aria or Base UI.** Good, but they would replace Radix for little visible gain.
- **A plain switch for dark mode.** Once touched, it could never follow the device again.
- **shadcn's `Button` for game controls.** Its sizes (24–48px) and look are made for ordinary apps.

## Consequences

- A more playful look comes from the tokens in `src/index.css`, not from a new library.
- `GameButton` requires a `label`, so a picture-only button can't ship without a name.
- Component sources are copied into the repo, so we maintain them ourselves.
