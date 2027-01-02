---
applyTo: "**/*.test.ts,**/*.test.tsx,src/vitest.setup.ts"
---

# Testing instructions

A test earns its place when a real bug turns it red and a harmless refactor doesn't. For every test, name the product change that would fail it. "None" means it's tautological; "renaming or restructuring internals" means it's too structure-sensitive. Rewrite or delete either kind.

**Mutation check:** after writing a test, break the code it guards (flip a default, drop a branch, swap a constant) and confirm the test goes red. If it stays green, it doesn't test that code.

`*.test.ts` and `*.test.tsx` are Vitest. Browser tests (`e2e/**/*.spec.ts`) follow this file too, and have rules of their own in [e2e.instructions.md](e2e.instructions.md).

## Which kind of test

Take the first row that fits. The further down, the slower the test and the more often it fails without a bug.

| What could break                                                    | Test                                                      |
| ------------------------------------------------------------------- | --------------------------------------------------------- |
| Rules, levels, scores, the machine, who moves where and when        | Vitest on the function, hook or machine, with fake timers |
| What a page shows or says after a tap, translations, saved progress | Vitest with Testing Library                               |
| Layout, computed styles, real touches, a reload, the service worker | Playwright                                                |
| How a picture, an animation or a sound comes across                 | None: look or listen, on a debug page                     |

## Debug pages need few tests

Only developers see the pages in `src/debug/`, and a broken one is noticed when it's used. So don't write a unit test for a new debug page or a change to one by default: look at it in the browser instead. Test only logic that could be wrong without anyone seeing it, or that other tests build on, such as `riverLosses.ts`.

## Tautologies: tests that can't fail

- Don't assert what the implementation's shape already guarantees, e.g. that a picker returns a member of the very array it indexes.
- Don't recompute the expected value with the code's own formula and constants. Assert a contract a plausible bug would break instead: an ordering, a relationship between two outputs, or a hand-computed example.
- A purity test ("same input → same output") is only worth it when it guards a stated rule, such as "no `Math.random()`, so re-renders stay pure". Say so in the test name.

## Structure-sensitive: tests that fail on harmless changes

- Test behaviour through the public surface: events sent in, `context` fields the UI reads, and emitted events out. Persistence tests are the exception, because there the saved shape is the contract.
- Derive limits from config (a game's `LEVELS[level]`) instead of repeating its numbers. Pin a literal only where it _is_ the spec under test.
- Query by role and accessible name. Never use CSS classes or DOM structure.

## Fixtures and mocks must match reality

- Send only inputs the real app can produce. If the UI is what blocks a move, a machine test that sends it anyway exercises a state no player can reach.
- Hand-write storage JSON only for corrupt saves and older formats the app still loads. Produce current-format data through the store's own actions so the fixture can't drift from the code.
- `src/vitest.setup.ts` stubs `ResizeObserver` and `IntersectionObserver` as no-ops that never fire, and makes `fetch` reject. In Vitest, nothing driven by layout or the network actually runs. Cover that behaviour in e2e, or stub it per test with callbacks that fire the way the browser does.
- Keep comments that describe fixtures true. A wrong one misleads the next author more than none would.

## No flaky tests

No test is better than a flaky one. A test that fails now and then is fixed the same day, or deleted.

- Nothing is retried, on GitHub either: a retry hides the problem. One failure without a change to the code is enough to call a test flaky.
- Wait for what the player sees (`findBy…`), never for a guessed time. The limits are generous, as only a failing test waits them out: never lower one to make a test "fast".
- Time that is the subject under test runs on fake timers.

## Isolation

- Zustand stores are module singletons, and `persist` writes to jsdom `localStorage`, which survives between tests in a file. Reset both in `beforeEach` so each test starts as a new player and test order doesn't matter:

  ```ts
  beforeEach(() => {
    localStorage.clear();
    useProgress.setState(useProgress.getInitialState(), true);
  });
  ```

- Assert new-player defaults on a fresh store, never after another test has rehydrated it.

## Levels are proven by a solver

Every level a player can meet must be winnable. A game's `logic.test.ts` plays its levels with a solver, through the same rules the player gets, instead of trusting hand-written solutions.
