import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Facts, Picture } from "./picture";

/* As it scares the others off, from the warning on. */
export function isRoaring(lossRole: Facts["lossRole"]): boolean {
  return lossRole === "warns" || lossRole === "scares";
}

/*
 * Its face says whether it can be left with others (0002): shut, happy eyes
 * beside an elephant. The roar has no teeth, as it is loud and not cruel. Its
 * brows and dropped jaw keep it from looking like a smile.
 */
export const lion: Picture = {
  markings: [
    null,
    <path
      key="tuft"
      d="M24.5 19 Q25 11.5 32 9 Q39 11.5 39.5 19 Q36 17.5 34.5 23 Q32 18.5 29.5 23 Q28 17.5 24.5 19 Z"
      fill="var(--coat, #92400e)"
    />,
    <g key="freckles" fill="#b45309">
      <circle cx="19" cy="39" r="1.3" />
      <circle cx="22" cy="42.5" r="1.3" />
      <circle cx="45" cy="39" r="1.3" />
      <circle cx="42" cy="42.5" r="1.3" />
    </g>,
    <path
      key="fringe"
      d="M17 23.5 Q17.6 12.4 32 10.6 Q44 11.4 47.4 22.4 Q40.4 21.6 35.6 17.4 Q30.6 23.6 17 23.5 Z"
      fill="var(--coat, #92400e)"
    />,
  ],
  draw: ({ marking, isCalmed, lossRole }, svg) => {
    const isLoud = isRoaring(lossRole);

    return (
      <FaceDisc backdrop="#fef3c7" {...svg}>
        <path
          data-part="mane"
          d="M32 2.5 Q37.5 -0.5 41.5 4.6 Q48 3.8 49.8 10 Q56.2 12 56 18.6 Q61.6 22.4 59.4 28.6 Q63.6 34 59.4 39.4 Q60.6 46 54.8 48.8 Q53.6 55.4 47 55.8 Q43.4 61.4 37.4 59.6 Q32 63.6 26.6 59.6 Q20.6 61.4 17 55.8 Q10.4 55.4 9.2 48.8 Q3.4 46 4.6 39.4 Q0.4 34 4.6 28.6 Q2.4 22.4 8 18.6 Q7.8 12 14.2 10 Q16 3.8 22.5 4.6 Q26.5 -0.5 32 2.5 Z"
          fill="var(--coat, #92400e)"
        />
        <circle cx="16.5" cy="18" r="6" fill="#fbbf24" />
        <circle cx="47.5" cy="18" r="6" fill="#fbbf24" />
        <circle cx="16.5" cy="18" r="2.9" fill="#92400e" />
        <circle cx="47.5" cy="18" r="2.9" fill="#92400e" />
        <path
          d="M32 14 C43 14 50 21 50 31 C50 43 43 52 32 52 C21 52 14 43 14 31 C14 21 21 14 32 14 Z"
          fill="#fbbf24"
        />
        {marking}
        {isLoud && (
          <g data-part="mouth">
            <path
              d="M25.5 41 H38.5 Q42.5 47.2 41.6 51.6 Q40.4 56 32 56 Q23.6 56 22.4 51.6 Q21.5 47.2 25.5 41 Z"
              fill={INK}
            />
            <path
              d="M26 52 Q32 47.5 38 52 Q36.6 54.4 32 54.4 Q27.4 54.4 26 52 Z"
              fill="#f87171"
            />
          </g>
        )}
        {/* The muzzle: two cheeks over the roar, and room below a closed mouth. */}
        <path
          d={
            isLoud
              ? "M32 34.5 C37 34.5 42.5 37.5 42.5 41.5 C42.5 45 36 45.8 32 42.6 C28 45.8 21.5 45 21.5 41.5 C21.5 37.5 27 34.5 32 34.5 Z"
              : "M32 34.5 C37 34.5 42.5 37.5 42.5 41.8 C42.5 46 37 47.6 32 47.6 C27 47.6 21.5 46 21.5 41.8 C21.5 37.5 27 34.5 32 34.5 Z"
          }
          fill="#fef3c7"
        />
        {isCalmed ? (
          <path
            d="M18.6 29.4 Q23 24.2 27.4 29.4 M36.6 29.4 Q41 24.2 45.4 29.4"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <Eyes y={isLoud ? 29 : 28} gap={18} />
        )}
        {isLoud && (
          // Brows of the mane's colour, on the top of the eyes.
          <path
            d="M18.4 24 Q22 24 27 26.8 M45.6 24 Q42 24 37 26.8"
            fill="none"
            stroke="var(--coat, #92400e)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
        <path
          d="M28.2 34 Q32 33.1 35.8 34 Q37.3 34.35 36.4 35.6 L33.2 39 Q32 40 30.8 39 L27.6 35.6 Q26.7 34.35 28.2 34 Z"
          fill="#7c2d12"
        />
        {!isLoud && (
          <path
            d="M26.4 41.8 Q29.2 45 32 42 Q34.8 45 37.6 41.8 M32 39 V42"
            fill="none"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </FaceDisc>
    );
  },
};
