import type { SVGProps } from "react";

/*
 * Spread behind the owl as it flies off (0002). Each wing is an element of its
 * own, as Safari leaves marks beside shapes that move inside a drawing.
 */
export function OwlWings() {
  return (
    <span aria-hidden data-testid="owl-wings" className="absolute inset-0">
      <Wing className="absolute top-[6%] right-[72%] w-[78%] origin-[96%_54%] motion-safe:animate-wing-beat" />
      <span className="absolute inset-0 -scale-x-100">
        <Wing className="absolute top-[6%] right-[72%] w-[78%] origin-[96%_54%] motion-safe:animate-wing-beat" />
      </span>
    </span>
  );
}

/* The left one, from its tip to the shoulder. */
function Wing(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 50 40" {...props}>
      <path
        d="M49 14 C38 4 22 0 5 3 C1 4 1 8 4 10 C1 13 3 18 8 18 C7 23 11 27 17 26 C17 31 23 34 28 32 C33 38 43 39 49 34 Z"
        fill="#6b4423"
      />
      <path
        d="M49 14 C38 4 22 0 5 3 C1 4 1 8 4 10 C16 9 24 13 30 19 C36 24 43 26 49 26 Z"
        fill="#8b5e34"
      />
    </svg>
  );
}
