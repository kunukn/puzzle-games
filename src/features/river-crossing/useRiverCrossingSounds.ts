import { isMotionReduced, useSettings } from "@/features/game-shell/settings";
import {
  CLACK_CLIP,
  loadSounds,
  LOSE_CLIP,
  pickTapSound,
  playClip,
  THUD_CLIP,
  WIN_CLIP,
} from "@/features/game-shell/sound";
import { useEffect } from "react";
import type { ActorRefFrom } from "xstate";
import { STRIKE_DELAY_MS, type riverCrossingMachine } from "./machine";

/* Between the boat's sound and the tune after it, so they don't blur. */
const JINGLE_GAP_MS = 150;

/* With reduced motion the eater strikes at once, so the tune doesn't wait. */
function loseDelay(): number {
  return isMotionReduced() ? JINGLE_GAP_MS : STRIKE_DELAY_MS;
}

/* Plays the game's sounds while Sound is on in Settings (0006). */
export function useRiverCrossingSounds(
  actor: ActorRefFrom<typeof riverCrossingMachine>,
): void {
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);

  useEffect(() => {
    if (!isSoundEnabled) return;

    loadSounds();
    let cancelTune: (() => void) | undefined;
    const subscriptions = [
      actor.on("toggled", ({ item, isAboard }) => {
        const { clip, playbackRate, gain } = pickTapSound(item);
        // Getting out is the same tap, lower and softer.
        playClip(
          isAboard
            ? { clip, playbackRate, gain }
            : { clip, playbackRate: playbackRate * 0.8, gain: gain * 0.6 },
        );
      }),
      actor.on("departed", () => playClip({ clip: CLACK_CLIP, gain: 0.7 })),
      actor.on("landed", () => playClip({ clip: THUD_CLIP, gain: 0.9 })),
      actor.on("won", () =>
        playClip({ clip: WIN_CLIP, gain: 0.8, delayMs: JINGLE_GAP_MS }),
      ),
      actor.on("lost", () => {
        cancelTune = playClip({
          clip: LOSE_CLIP,
          gain: 0.8,
          delayMs: loseDelay(),
        });
      }),
      // Whoever starts over before the eater strikes doesn't see it either.
      actor.on("restarted", () => cancelTune?.()),
    ];

    return () => {
      cancelTune?.();
      for (const subscription of subscriptions) subscription.unsubscribe();
    };
  }, [actor, isSoundEnabled]);
}
