# 0010 — Puslo works offline and updates silently

- **Updated:** 2026-12-31

## Context

Everything happens on the device: the levels, the rules, the stars. The network is only needed to fetch the app. Children play in cars, planes and waiting rooms, where there often is none.

## Decision

One visit online is enough to play everything offline: every level, sound and language. The app can be installed on the home screen, and new versions arrive by themselves.

- **Nothing is asked or said.** No install button of our own, no "ready offline", no "new version" (0001).
- **An update applies at once.** The app checks when it opens, every hour, and when it comes back into view. A new version installs in the background, and then the page reloads itself. A game in progress carries on (0009).
- **Settings show the version** at the bottom, small and grey: when it was built and its commit. It tells a grown-up whether a device has the latest one, which nothing else says.

## Alternatives considered

- **Update at a calm moment**, such as on the landing page. No reload while playing, but the old version must then stay active until that moment, which takes more code and tests, and players stay on old versions longer.
- **An "Update" button.** Text to read, and a question a child can't answer.
- **Our own service worker.** Workbox already does the caching, versions and cleaning up.
- **Only installable.** A home-screen icon that opens an error page without a connection.

## Consequences

- The version makes every build different, so every deploy is an update, also one that changes nothing a player sees.
- An update can reload the page while a win is shown: the stars are kept, but the level starts over. A game without a saved game (0009) loses the one being played.
- A new file type in `public/` must be added to `globPatterns` in `vite.config.ts`, or it is missing offline. `e2e/pages/offline.spec.ts` plays without a connection.
- On iPhones, the installed app and Safari keep their own progress, so stars don't follow from one to the other.
- Taking this out again needs a last version with `selfDestroying: true`: without it, players stay on the version they have.
