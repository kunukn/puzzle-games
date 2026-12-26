import type { ComponentProps } from "react";

/*
 * The scene's own boat with its captain, for buttons. One colour, with gaps
 * between the shapes, so it follows the button's text colour.
 */
export function BoatIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 36 30" fill="currentColor" aria-hidden {...props}>
      {/* The hat's crown and brim, then the face below it. */}
      <path d="M12.5 7 Q12.5 1 18 1 Q23.5 1 23.5 7 Z" />
      <rect x="9" y="6" width="18" height="2.8" rx="1.4" />
      <path d="M12.3 10.2 H23.7 Q23.7 15.8 18 15.8 Q12.3 15.8 12.3 10.2 Z" />
      {/* The rim and the hull, as in Hull.tsx. */}
      <rect x="1" y="17.2" width="34" height="3.2" rx="1.2" />
      <path d="M2.4 21.8 H33.6 Q31 29 24 29 H12 Q5 29 2.4 21.8 Z" />
    </svg>
  );
}
