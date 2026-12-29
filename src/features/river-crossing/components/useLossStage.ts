import { isMotionReduced } from "@/features/game-shell/settings";
import type { Loss } from "@/features/river-crossing/engine/logic";
import {
  ALERT_DELAY_MS,
  STRIKE_DELAY_MS,
} from "@/features/river-crossing/engine/machine";
import type { LossStage } from "@/features/river-crossing/engine/sceneModel";
import { useEffect, useState } from "react";

/*
 * How far the scene has got in showing a loss; null without one. Only for the
 * eye: the game itself is over, or started over, at once.
 */
export function useLossStage(loss: Loss | null): LossStage | null {
  const [stage, setStage] = useState<LossStage>("waiting");

  useEffect(() => {
    if (!loss) return;

    const timers = [
      setTimeout(() => setStage("alert"), ALERT_DELAY_MS),
      setTimeout(() => setStage("strike"), STRIKE_DELAY_MS),
    ];

    return () => {
      for (const timer of timers) clearTimeout(timer);
      setStage("waiting");
    };
  }, [loss]);

  if (!loss) return null;

  return isMotionReduced() ? "strike" : stage;
}
