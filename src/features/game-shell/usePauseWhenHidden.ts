import { useEffect } from "react";

/* A game's actor, whose machine stops and starts the clock on these. */
type PausableActor = {
  send: (event: { type: "PAUSE" } | { type: "RESUME" }) => void;
};

/* Time counts only while the page is in view, also from a reload on (0009). */
export function usePauseWhenHidden(actor: PausableActor) {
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
