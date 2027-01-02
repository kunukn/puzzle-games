import { isMotionReduced } from "@/features/game-shell/settings";
import type { SceneModel } from "@/features/river-crossing/engine/sceneModel";
import { useEffect, useState } from "react";

/* Into the kangaroo's pouch, or out of it. */
export type PouchJump = "in" | "out";

/* Shorter than a trip (`SAIL_MS`), or the boat would land before the jump did. */
export const POUCH_JUMP_MS = 550;
/* The kangaroo gives a little as it catches them: `catches` in index.css. */
const SETTLED_MS = POUCH_JUMP_MS + 200;

/*
 * Who jumps just now, by index in the level. Only on a change, so nobody jumps
 * as the page opens. Only for the eye: the game never waits for it.
 */
export function usePouchJumps({
  items,
}: SceneModel): readonly (PouchJump | null)[] {
  const pouched = items.map(
    ({ carrier, seat }) => carrier !== null && seat === null,
  );
  const [shown, setShown] = useState({
    pouched,
    jumps: pouched.map((): PouchJump | null => null),
  });
  const { jumps } = shown;

  // While rendering, so that the jump starts together with the move.
  if (pouched.some((isPouched, item) => isPouched !== shown.pouched[item])) {
    setShown({
      pouched,
      jumps: pouched.map((isPouched, item) => {
        if (isPouched === shown.pouched[item]) return jumps[item];

        return isPouched ? "in" : "out";
      }),
    });
  }

  useEffect(() => {
    if (jumps.every((jump) => jump === null)) return;

    const timer = setTimeout(
      () =>
        setShown((current) => ({
          ...current,
          jumps: current.jumps.map(() => null),
        })),
      SETTLED_MS,
    );

    return () => clearTimeout(timer);
  }, [jumps]);

  return isMotionReduced() ? jumps.map(() => null) : jumps;
}
