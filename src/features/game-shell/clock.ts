/* A game's time played, kept in its machine: never a ticking value (0003). */
export type Clock = {
  /* Time played before `runningSince`. */
  playedMs: number;
  /* Since when the clock runs; null while it stands still. */
  runningSince: number | null;
};

export function startedClock(): Clock {
  return { playedMs: 0, runningSince: performance.now() };
}

/* Safe to call twice, as a page also says it is in view when it opens. */
export function resumedClock({ playedMs, runningSince }: Clock): Clock {
  return { playedMs, runningSince: runningSince ?? performance.now() };
}

export function pausedClock({ playedMs, runningSince }: Clock): Clock {
  return {
    playedMs:
      runningSince === null
        ? playedMs
        : playedMs + performance.now() - runningSince,
    runningSince: null,
  };
}
