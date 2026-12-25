import type { RandomInt } from "./random";

/* For tests: repeatable random numbers (mulberry32), so a failure can be replayed. */
export function seededRandomInt(seed: number): RandomInt {
  let state = seed;

  return (max) => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

    return ((mixed ^ (mixed >>> 14)) >>> 0) % max;
  };
}
