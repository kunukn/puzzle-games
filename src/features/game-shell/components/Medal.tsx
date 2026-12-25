import type { SVGProps } from "react";

/*
 * Flat podium medals in the animal faces' style: a ribbon, a disc with a
 * darker rim and a star. No digit: colour and row order carry the place.
 * The rim shows on light cards, the face on dark ones (both ~3:1 or more).
 */
const COLOURS = {
  1: { face: "#fbbf24", rim: "#b45309" },
  2: { face: "#e2e8f0", rim: "#64748b" },
  3: { face: "#f0a868", rim: "#9a3412" },
} as const;

export type MedalPlace = keyof typeof COLOURS;

export function isMedalPlace(place: number): place is MedalPlace {
  return place in COLOURS;
}

type Props = SVGProps<SVGSVGElement> & { place: MedalPlace };

/* Decorative: the place is given as text beside it. */
export function Medal({ place, ...props }: Props) {
  const { face, rim } = COLOURS[place];
  return (
    <svg viewBox="0 0 32 32" aria-hidden {...props}>
      <path d="M7 1 H13 L18 14 H12 Z" fill="#2563eb" />
      <path d="M25 1 H19 L14 14 H20 Z" fill="#3b82f6" />
      <circle cx="16" cy="21" r="10" fill={rim} />
      <circle cx="16" cy="21" r="7.5" fill={face} />
      <path
        d="M16 16.8 L17.1 19.5 L20 19.7 L17.7 21.6 L18.5 24.4 L16 22.8 L13.5 24.4 L14.3 21.6 L12 19.7 L14.9 19.5 Z"
        fill={rim}
      />
    </svg>
  );
}
