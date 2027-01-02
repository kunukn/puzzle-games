---
applyTo: "e2e/**/*.ts,playwright.config.ts,playwright.pages.config.ts"
---

# Browser test instructions

Playwright specs in `e2e/` play the real app in Chromium. `pnpm e2e` runs them, and so does CI on every push: one that fails for no reason stops the mirror's deploy. What makes any test worth having, the mutation check and the rule against flaky tests are in [testing.instructions.md](testing.instructions.md), and hold here too.

## When to write one

Only for what Vitest can't run: layout and sizes, computed styles, real touches, a reload, several pages in a row, lazy chunks, the service worker. The table in [testing.instructions.md](testing.instructions.md) says where the rest goes. If a unit test could fail for the same bug, write that instead.

**Not for an animation.** Whether it looks right is for the eye: give it a debug page to play it on, such as `/_debug/river-crossing/animations`. What can be wrong in it is a decision, such as who moves, which way and when, and that belongs in a function or a hook with a unit test (`movement.ts`, `usePouchJumps.ts`).

## Time

A browser test doesn't own the clock. The same step takes ten times as long on a busy machine, so a test that needs something to happen within or after some milliseconds fails one day without a bug.

- **Wait for a state, never for a time.** No `page.waitForTimeout`. Wait for what the player would: a name, an attribute, a button that works again (`expect(locator)`, `expect.poll`).
- **Wait for the state the next step needs, not one that looks like it.** To Playwright an element with `opacity: 0` is visible, so the sail button is "visible" all through a trip. `toBeEnabled()` waits for the landing, and for the game to be saved.
- **Don't assert how long something takes**, or catch a moment in the middle of a movement. Assert where it ends. An order of events is fine when the page writes it down itself and the test reads it afterwards.
- **Leave out the motion when it isn't the subject:** `reducedMotion: "reduce"`, as in `river-crossing-losses.spec.ts`. Then there is nothing to wait for.
- **"Nothing happened" needs proof that it had its chance.** Wait for something that comes later, then assert. Right after a page opens, everything has not happened yet.
- **When a tap should start an animation at once,** tap and look in the same `evaluate`, so that no time passes in between (`river-crossing-refused.spec.ts`).
- **`page.clock` stops timers, not CSS.** Transitions and keyframes go on in real time, so the two drift apart.
- **Playwright's `click` waits for the target to hold still**, which a pulsing button never does. Use `dispatchEvent("click")` there.

If a test can't be written without a guess about time, leave it out: move the logic to a unit test, or go without. Some older specs (`river-crossing-hop.spec.ts` and `river-crossing-run.spec.ts`) still depend on time. Don't copy them.

## What to look for on the page

- Query by role and accessible name, or a `data-testid` where there is no role. Never by CSS class or DOM structure.
- `count()`, `all()` and `evaluateAll()` read the page as it is, without waiting. Wait for something first, and check that the list isn't empty, or a loop over nothing passes.
- Don't compare against literal token values (`oklch(…)`). Compare against a reference measured in the same run: before with after, dark with light.
- The config pins the browser to `en-US`, so English text is safe to assert.
- New levels move a level's number. Keep the number in one constant at the top, with who is on the level.

## Before committing one

- Run it a few times: `pnpm exec playwright test <name> --repeat-each=5`.
- One that fails on GitHub leaves a recording: download `playwright-report` from the run and open it with `pnpm exec playwright show-report <folder>`.
- Each test starts with empty storage, and they all run at the same time. Make a saved game by playing, not by writing storage by hand.
