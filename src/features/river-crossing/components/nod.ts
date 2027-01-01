import { isMotionReduced } from "@/features/game-shell/settings";

/*
 * The owl nods in its sleep as it is moved (0007): its head sinks to one side
 * and comes up again. Nobody else has the part. Not a CSS animation, as each tap
 * has to restart it.
 */
export function nod(button: HTMLElement) {
  const head = button.querySelector('[data-part="sleepy-head"]');
  if (!head || isMotionReduced()) return;

  head.animate(
    [
      { transform: "none", easing: "ease-in-out" },
      {
        // In the drawing's own units (64 across).
        transform: "translateY(1.5px) rotate(4deg)",
        offset: 0.4,
        easing: "ease-in-out",
      },
      {
        transform: "translateY(1.2px) rotate(3deg)",
        offset: 0.6,
        easing: "ease-in-out",
      },
      { transform: "none" },
    ],
    // As it arrives (after 300 ms): the trip would hide it.
    { id: "nod", delay: 250, duration: 1000 },
  );
}
