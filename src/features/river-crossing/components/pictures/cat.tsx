import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/*
 * A cat in the rain (0007): half-shut eyes under straight brows. They slant only
 * a little: steeper ones look angry.
 */
const GRUMPY_EYES = (
  <g data-testid="rain-look">
    <g data-part="eyes" fill={INK}>
      <path d="M24.92 31.69 A3.2 3.2 0 1 1 19.62 30.85 Z" />
      <path d="M39.08 31.69 A3.2 3.2 0 1 0 44.38 30.85 Z" />
    </g>
    <path
      d="M18 30.6 L27.5 32.1 M46 30.6 L36.5 32.1"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </g>
);

/*
 * The fur has no contrast to spare for more colours. The two white triangles are
 * the most alike, so they aren't neighbours: two cats never get both.
 */
export const cat: Picture = {
  markings: [
    <path
      key="stripes"
      d="M30.2 17.5 H33.8 Q33.4 23.5 32 28 Q30.6 23.5 30.2 17.5 Z M25.5 18 L28.4 17.6 Q28.5 22 27.5 26 Q26 22.5 25.5 18 Z M38.5 18 L35.6 17.6 Q35.5 22 36.5 26 Q38 22.5 38.5 18 Z"
      fill="#4b5563"
    />,
    <path
      key="nose"
      d="M32 28.5 Q34.8 35 39.5 42 H24.5 Q29.2 35 32 28.5 Z"
      fill="#f3f4f6"
    />,
    <path
      key="patch"
      d="M36.4 24.2 Q43 22 49.5 27.2 Q53 32 50.4 37.7 Q45.6 42 39.9 39 Q34.2 32.9 36.4 24.2 Z"
      fill="#f0d5b5"
    />,
    <path
      key="forehead"
      d="M27 20.9 Q32 20.2 37 20.9 Q35.4 28 32 33.5 Q28.6 28 27 20.9 Z"
      fill="#f3f4f6"
    />,
  ],
  draw: ({ marking, outfit }, svg) => (
    <FaceDisc backdrop="#e0e7ff" {...svg}>
      <path
        d="M32 17.5 Q35.5 17.5 38.5 18 C42 12.5 46 9 50.2 6.8 Q53 5.6 53.6 8.6 C54.8 15 54.4 21 54.6 25 C54.8 29 57.5 33 56.6 39 C54.5 51 44 57 32 57 C20 57 9.5 51 7.4 39 C6.5 33 9.2 29 9.4 25 C9.6 21 9.2 15 10.4 8.6 Q11 5.6 13.8 6.8 C18 9 22 12.5 25.5 18 Q28.5 17.5 32 17.5 Z"
        fill="var(--coat, #6b7280)"
      />
      <path
        d="M13.6 12 Q18.5 15 21.5 20 Q16 21.5 12.9 25.5 Q12.4 18 13.6 12 Z"
        fill="#f9a8d4"
      />
      <path
        d="M50.4 12 Q45.5 15 42.5 20 Q48 21.5 51.1 25.5 Q51.6 18 50.4 12 Z"
        fill="#f9a8d4"
      />
      {marking}
      <path
        d="M32 40 C36 38 44 41 43 47 C42 52 36 53.5 32 53.5 C28 53.5 22 52 21 47 C20 41 28 38 32 40 Z"
        fill="#f3f4f6"
      />
      {outfit === "rain" ? GRUMPY_EYES : <Eyes y={33} gap={20} />}
      <path
        d="M29.2 41 H34.8 Q36.4 41 35.4 42.4 L33 45 Q32 46 31 45 L28.6 42.4 Q27.6 41 29.2 41 Z"
        fill="#db2777"
      />
      <g fill="none" stroke={INK} strokeLinecap="round">
        <path
          d="M27 47.5 Q29.5 50.5 32 47.8 Q34.5 50.5 37 47.5 M32 45 V47.8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M17 43.5 Q10 41 3 42 M17.5 47.5 Q11 47.5 5 50 M47 43.5 Q54 41 61 42 M46.5 47.5 Q53 47.5 59 50"
          strokeWidth="1.6"
        />
      </g>
    </FaceDisc>
  ),
};
