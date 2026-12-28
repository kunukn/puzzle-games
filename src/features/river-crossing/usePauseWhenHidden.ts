import { useEffect } from "react";
import type { ActorRefFrom } from "xstate";
import type { riverCrossingMachine } from "./machine";

/* Time counts only while the page is in view, also from a reload on (0009). */
export function usePauseWhenHidden(
  actor: ActorRefFrom<typeof riverCrossingMachine>,
) {
  useEffect(() => {
    function followPage() {
      actor.send({
        type: document.visibilityState === "hidden" ? "PAUSE" : "RESUME",
      });
    }

    followPage();
    document.addEventListener("visibilitychange", followPage);

    return () => document.removeEventListener("visibilitychange", followPage);
  }, [actor]);
}
