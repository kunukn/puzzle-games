import { INK } from "@/features/game-shell/components/AnimalFace";
import type { ReactNode } from "react";
import type { Outfit } from "../Captain";
import type { Picture } from "./picture";

const COW_PATCHES = [
  <g key="usual" fill={`var(--coat, ${INK})`}>
    <path d="M31 16 H50 Q52 29 41 30 Q30 29 31 16 Z" />
    <path d="M56 47 Q55 35 65 35 Q74 36 73 47 Z" />
  </g>,
  <g key="other" fill={`var(--coat, ${INK})`}>
    <path d="M47 16 H70 Q72 32 59 33 Q46 32 47 16 Z" />
    <path d="M33 47 Q32 36 41 35.5 Q50 36 49 47 Z" />
    <circle cx="28" cy="27" r="5" />
  </g>,
];

const WINTER_WHITE = "#f8fafc";

type Beanie = { wool: string; ribs: string };

/* Navy is the elephant's and teal the captain's. Each is ≥ 3:1 on the disc. */
const COW_BEANIES: readonly Beanie[] = [
  { wool: "#38bdf8", ribs: "#bae6fd" },
  { wool: "#fb923c", ribs: "#fed7aa" },
  { wool: "#f68bc4", ribs: "#fce7f3" },
];

/* Every marking with every beanie: counting on goes through them all. */
export const SNOWY_COW_COUNT = COW_PATCHES.length * COW_BEANIES.length;

/* Between the horns. The pompom reaches a little above the disc. */
const drawCowBeanie = ({ wool, ribs }: Beanie) => (
  <g data-testid="winter-look">
    <path
      d="M83.5 14 C83.5 5 89 1.5 96 1.5 C103 1.5 108.5 5 108.5 14 Z"
      fill={wool}
    />
    <path
      d="M91 4 V10 M96 3.5 V10 M101 4 V10"
      stroke={ribs}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <rect
      x="81.5"
      y="11"
      width="29"
      height="6.2"
      rx="3.1"
      fill={WINTER_WHITE}
    />
    {/* Its shadow, as the face is white too. */}
    <path d="M83 17 H109" stroke="#cbd5e1" />
    <circle cx="96" cy="0.5" r="4.2" fill={WINTER_WHITE} />
  </g>
);

type RainHat = { cloth: string; seams: string };

/* Yellow like the captain's, or beige. */
const COW_RAIN_HATS: readonly RainHat[] = [
  { cloth: "#facc15", seams: "#ca8a04" },
  { cloth: "#e3cba4", seams: "#a07d4b" },
];

/* Every marking with every rain hat: counting on goes through them all. */
export const RAINY_COW_COUNT = COW_PATCHES.length * COW_RAIN_HATS.length;

/* A fisherman's hat, with a wide brim. */
const drawCowRainHat = ({ cloth, seams }: RainHat) => (
  <g data-testid="rain-look" fill={cloth}>
    <path d="M83.5 13.5 C83.5 4.5 89 2.5 96 2.5 C103 2.5 108.5 4.5 108.5 13.5 Z" />
    <path d="M77 17 Q82 10.5 96 10.5 Q110 10.5 115 17 Q105 15.2 96 15.2 Q87 15.2 77 17 Z" />
    <path
      d="M96 3 V11.5 M89.5 4.5 Q88.5 7.5 88.5 11.5 M102.5 4.5 Q103.5 7.5 103.5 11.5 M84 11.8 Q96 9.5 108 11.8"
      fill="none"
      stroke={seams}
      strokeWidth="1.3"
    />
  </g>
);

function cowHatFor(outfit: Outfit | undefined, marking: number): ReactNode {
  if (outfit === "rain") {
    // As many hats as markings: with a plain `%`, each marking would keep one hat.
    const round = Math.floor(marking / COW_PATCHES.length);

    return drawCowRainHat(COW_RAIN_HATS[round % COW_RAIN_HATS.length]);
  }
  if (outfit === "snow")
    return drawCowBeanie(COW_BEANIES[marking % COW_BEANIES.length]);

  return null;
}

/* Her white, 4% darker. */
const COW_FAR_LEG = "#eef0f2";

/*
 * Twice as wide as the others: a cow takes two seats, and looks it. Under a hat
 * for rain or snow (0007) its horns stick out at the sides.
 */
export const cow: Picture = {
  markings: COW_PATCHES,
  draw: ({ marking, markingNumber, outfit }, svg) => {
    const hat = cowHatFor(outfit, markingNumber);

    return (
      <svg
        viewBox="0 0 128 64"
        aria-hidden
        overflow={hat ? "visible" : undefined}
        {...svg}
      >
        <rect data-part="disc" width="128" height="64" rx="32" fill="#3f6212" />
        <path
          data-part="tail"
          d="M20 25 Q13 34 17 46"
          fill="none"
          stroke="#f8fafc"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g fill="#f8fafc">
          <rect x="26" y="38" width="8" height="19" rx="3" />
          <rect x="38" y="38" width="8" height="17" rx="3" fill={COW_FAR_LEG} />
          <rect x="65" y="38" width="8" height="17" rx="3" fill={COW_FAR_LEG} />
          <rect x="77" y="38" width="8" height="19" rx="3" />
          <rect x="19" y="16" width="68" height="31" rx="13" />
        </g>
        {marking}
        <g data-part="head">
          <path
            d={
              hat
                ? "M84.5 10 Q79.5 7 82 2.5 M107.5 10 Q112.5 7 110 2.5"
                : "M85 14 Q82 6 88 6 M107 14 Q110 6 104 6"
            }
            fill="none"
            stroke="#fde68a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="79"
            cy="20"
            rx="6"
            ry="3.6"
            fill={`var(--coat, ${INK})`}
          />
          <ellipse
            cx="113"
            cy="20"
            rx="6"
            ry="3.6"
            fill={`var(--coat, ${INK})`}
          />
          <rect x="82" y="11" width="28" height="36" rx="13" fill="#f8fafc" />
          <path
            d="M96 11 H97 Q110 11 110 24 V32 Q97 35 96 24 Z"
            fill={`var(--coat, ${INK})`}
          />
          <g data-part="eyes">
            {/* Only the eye on the patch: white wouldn't show on the white face. */}
            <circle cx="103" cy="25" r="4.6" fill="#fff" />
            <circle cx="89" cy="25" r="3.2" fill={INK} />
            <circle cx="103" cy="25" r="3.2" fill={INK} />
          </g>
          <ellipse cx="96" cy="41" rx="14" ry="8.5" fill="#f9a8d4" />
          <circle cx="91" cy="41" r="2" fill={INK} />
          <circle cx="101" cy="41" r="2" fill={INK} />
          {hat}
        </g>
      </svg>
    );
  },
};
