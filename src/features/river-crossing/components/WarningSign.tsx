import type { SVGProps } from "react";

/*
 * "Don't leave these two alone" (0002). Filled, as Lucide's outlined triangle
 * is hard to make out at 16px. The mark is a hole in the card's colour, so
 * the sign belongs on `bg-card`.
 */
export function WarningSign(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...props}>
      <path
        d="M12 3.5 L21.5 20 H2.5 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M10.4 7.5 H13.6 L13 14.5 H11 Z" className="fill-card" />
      <circle cx="12" cy="17.6" r="1.7" className="fill-card" />
    </svg>
  );
}
