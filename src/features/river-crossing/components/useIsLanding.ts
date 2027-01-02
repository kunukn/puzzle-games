import { SAIL_MS } from "@/features/river-crossing/engine/machine";
import { useEffect, useState } from "react";

/*
 * How long before the end of a trip. The boat slows down so gently that it looks
 * landed some 200 ms early, and whoever came out of the pouch at the very end
 * seemed to hesitate. So they are on their way as it glides in.
 */
const GLIDE_IN_MS = 350;

/* Whether a boat on its way is as good as there. Only for the eye. */
export function useIsLanding(isAway: boolean): boolean {
  const [isLanding, setIsLanding] = useState(false);

  useEffect(() => {
    if (!isAway) return;

    const timer = setTimeout(() => setIsLanding(true), SAIL_MS - GLIDE_IN_MS);

    return () => {
      clearTimeout(timer);
      setIsLanding(false);
    };
  }, [isAway]);

  return isAway && isLanding;
}
