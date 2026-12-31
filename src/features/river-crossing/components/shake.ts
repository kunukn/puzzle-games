import { isMotionReduced } from "@/features/game-shell/settings";
import { cells } from "./geometry";

/*
 * "No": a tiny shake. Not a CSS animation, as each tap has to restart it. It
 * moves `transform`, since the way to the boat and back uses `translate`.
 */
export function shake(button: HTMLElement) {
  if (isMotionReduced()) return;

  const transform = [0, -0.05, 0.05, -0.03, 0.03, 0].map(
    (distance) => `translateX(${cells(distance)})`,
  );
  button.animate({ transform }, { id: "shake", duration: 300 });
}
