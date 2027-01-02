import { SAIL_MS } from "@/features/river-crossing/engine/machine";
import { useEffect, useState } from "react";

/*
 * The boat slows down so gently that it looks landed about this long before it
 * is. Whoever came out of the pouch only then seemed to hesitate.
 */
const LOOKS_LANDED_MS = 250;

/* Whether a boat on its way is as good as there. Only for the eye. */
export function useIsLanding(isAway: boolean): boolean {
  const [isLanding, setIsLanding] = useState(false);

  useEffect(() => {
    if (!isAway) return;

    const timer = setTimeout(
      () => setIsLanding(true),
      SAIL_MS - LOOKS_LANDED_MS,
    );

    return () => {
      clearTimeout(timer);
      setIsLanding(false);
    };
  }, [isAway]);

  return isAway && isLanding;
}
