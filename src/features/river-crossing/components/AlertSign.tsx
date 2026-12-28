import { WarningSign } from "./WarningSign";

/*
 * The rules' warning sign on whoever is about to strike, so that the player
 * looks there first (0007). In the corner, clear of the eyes: the owl's open
 * under it. It stands out no further, as the scene cuts it off above the far
 * shore. Always light, like the rest of the scene: `--card` is set here, as the
 * sign's mark uses it too, and `scheme-light` would only work in dev.
 */
export function AlertSign() {
  return (
    <span
      aria-hidden
      data-testid="alert-sign"
      className="absolute -top-[9%] -right-[9%] grid size-[44%] place-items-center rounded-full bg-card text-red-600 shadow-md [--card:white] motion-safe:animate-pop"
    >
      <WarningSign className="size-4/5 -translate-y-[6%]" />
    </span>
  );
}
