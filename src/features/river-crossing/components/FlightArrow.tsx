import type { SVGProps } from "react";

/* Over the water to the other side: for who flies there by itself. */
export function FlightArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path
        d="M3 20 q2.25 -3 4.5 0 t4.5 0 t4.5 0 t4.5 0"
        className="stroke-sky-600 dark:stroke-sky-400"
        strokeWidth="2.5"
      />
      <path
        d="M3 13 C6 3.5 16 3.5 20 12 M20.8 5.8 L20 12 L14 10.6"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}
