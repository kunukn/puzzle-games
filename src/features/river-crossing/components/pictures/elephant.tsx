import { INK } from "@/features/game-shell/components/AnimalFace";
import type { ReactNode } from "react";
import type { Picture } from "./picture";

const ELEPHANT_EARS = {
  big: {
    edge: "M88 11 C78 4 60 9 59 25 C58 39 68 46 77 41 C86 36 94 19 88 11 Z",
    inside:
      "M84 15 C77 10 65 14 64.5 26 C64 35 70 40 76 36 C82 32 87 20 84 15 Z",
  },
  floppy: {
    edge: "M89 12 C80 7 66 10 64 18 C62 25 66 29 66 34 C67 41 74 43 79 37 C85 31 95 20 89 12 Z",
    inside:
      "M85 16 C79 12.5 70 15 69 20 C68 25 71 28 71 33 C72 36.5 75 36.5 77 33 C82 27 88 20 85 16 Z",
  },
};

/* What makes elephants look different: the ear, a tuft of hair and a rosy cheek. */
function ElephantMarking({
  ear = "big",
  earFill = "#f9a8d4",
  hasHair = false,
  hasRosyCheek = false,
}: {
  ear?: keyof typeof ELEPHANT_EARS;
  earFill?: string;
  hasHair?: boolean;
  hasRosyCheek?: boolean;
}) {
  const { edge, inside } = ELEPHANT_EARS[ear];

  return (
    <>
      {hasHair && (
        <path
          data-part="hair"
          d="M90.2 6 Q89 3.4 86.5 2.8 M93.4 6 Q93.8 3.4 92.5 1.6 M96.8 6.4 Q98.2 4.4 100.5 4"
          fill="none"
          stroke="#475569"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      <path d={edge} fill="#475569" />
      <path d={inside} fill={earFill} />
      {hasRosyCheek && (
        <ellipse cx="94" cy="31.5" rx="4.6" ry="3.4" fill="#fda4af" />
      )}
    </>
  );
}

/* A level never has two (0005): the looks only make games differ. */
const ELEPHANT_MARKINGS = [
  <ElephantMarking key="1" />,
  <ElephantMarking key="2" hasHair />,
  <ElephantMarking key="3" hasRosyCheek />,
  <ElephantMarking key="4" earFill="#fdba8c" />,
  <ElephantMarking key="5" earFill="#d8b4fe" />,
  <ElephantMarking key="6" ear="floppy" />,
  <ElephantMarking key="7" hasHair hasRosyCheek />,
];

/* Quiet on purpose: red drew the eye away from the face (0007). */
const WINTER_NAVY = "#334e7e";
const WINTER_WHITE = "#f8fafc";

/* The pompom reaches a little above the disc. */
const ELEPHANT_BEANIE = (
  <g transform="rotate(8 100 11)">
    <path
      d="M87.5 12 C87.5 3.5 93 1 99.5 1 C106 1 111.5 3.5 111.5 12 Z"
      fill={WINTER_NAVY}
    />
    <path
      d="M95 3 V9 M99.5 2.5 V9 M104 3 V9"
      stroke="#7f97c2"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect x="85.5" y="8.6" width="28" height="6" rx="3" fill={WINTER_WHITE} />
    <circle cx="99.5" cy="0.5" r="4.2" fill={WINTER_WHITE} />
  </g>
);

const ELEPHANT_BLANKET = (
  <>
    <path d="M27 14 Q34 9.4 50 10 H60 V31 Q43 35 26 31 Z" fill={WINTER_NAVY} />
    <path
      d="M26 25 Q43 29 60 25 V28.5 Q43 32.5 26 28.5 Z"
      fill={WINTER_WHITE}
    />
    <path
      d="M29 18 L32.5 21.5 L36 18 L39.5 21.5 L43 18 L46.5 21.5 L50 18 L53.5 21.5 L57 18"
      fill="none"
      stroke={WINTER_WHITE}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29 32 V36 M35 33 V37 M41 33.5 V37.5 M47 33.5 V37.5 M53 32.6 V36.6 M58.5 31.6 V35.6"
      stroke={WINTER_NAVY}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </>
);

type WinterLook = {
  onBack?: ReactNode;
  onHead: ReactNode;
  /* Or a tuft of hair sticks out behind the hat. */
  isHairHidden?: boolean;
};

/* What an elephant has on in snow (0007): only there, so it's no clue. */
const ELEPHANT_WINTER_LOOKS: readonly WinterLook[] = [
  { onHead: ELEPHANT_BEANIE, isHairHidden: true },
  { onBack: ELEPHANT_BLANKET, onHead: ELEPHANT_BEANIE, isHairHidden: true },
  // Snow that has settled on it.
  {
    onBack: (
      <path
        d="M19.5 25 C20 13 33 7 50 7.5 H66 C64 11 62 14 60 14.5 C57 15.5 56 18 53 17.5 C50 17 49 14.5 46 15 C42 15.5 42 20 38 19.5 C35 19 34 17.5 31 19 C27 21 26 27 23 27.5 C21 28 19.4 27 19.5 25 Z"
        fill="#fff"
      />
    ),
    onHead: (
      <path
        d="M87 9 C89 2.5 98 1.5 104 4 C109 6 112.5 10 112.6 14 C111 15.5 109.5 12.5 107 12.5 C104.5 12.5 104 14.5 101.5 13.5 C99.5 12.5 98.5 10.5 96 11 C93.5 11.5 93 14 90.5 13.5 C88 13 86.5 11 87 9 Z"
        fill="#fff"
      />
    ),
  },
];

/* Every marking with every winter look: counting on goes through them all. */
export const SNOWY_ELEPHANT_COUNT =
  ELEPHANT_MARKINGS.length * ELEPHANT_WINTER_LOOKS.length;

/* A touch darker than the coat, whatever its shade, so that they look farther away. */
const ELEPHANT_FAR_LEG = "color-mix(in srgb, var(--coat, #64748b), black 8%)";

/*
 * As wide as the cow, for its two seats. The boat's side hides the end of its
 * trunk, so the ear and the rest of the marking are high up.
 */
export const elephant: Picture = {
  looksTowards: "right",
  markings: ELEPHANT_MARKINGS,
  draw: ({ marking, markingNumber, outfit }, svg) => {
    const winterLook =
      outfit === "snow"
        ? ELEPHANT_WINTER_LOOKS[markingNumber % ELEPHANT_WINTER_LOOKS.length]
        : undefined;

    return (
      <svg
        viewBox="0 0 128 64"
        aria-hidden
        overflow={winterLook && "visible"}
        {...svg}
      >
        <rect data-part="disc" width="128" height="64" rx="32" fill="#ccfbf1" />
        <path
          data-part="tail"
          d="M20 24 Q12 30 14 41"
          fill="none"
          stroke="var(--coat, #64748b)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g fill="var(--coat, #64748b)">
          {/* They swing in diagonal pairs when it runs (`running`). */}
          <rect data-part="leg" x="25" y="36" width="13" height="21" rx="4" />
          <rect
            data-part="other-leg"
            x="40"
            y="36"
            width="12"
            height="20"
            rx="4"
            fill={ELEPHANT_FAR_LEG}
          />
          <rect
            data-part="leg"
            x="60"
            y="36"
            width="12"
            height="20"
            rx="4"
            fill={ELEPHANT_FAR_LEG}
          />
          <rect
            data-part="other-leg"
            x="74"
            y="36"
            width="13"
            height="21"
            rx="4"
          />
          <path d="M18 32 C18 16 32 9 50 10 H76 Q90 11 90 30 V38 Q88 48 76 48 H32 Q18 48 18 32 Z" />
        </g>
        {winterLook?.onBack}
        <g
          data-part="head"
          className={
            winterLook?.isHairHidden ? "**:data-[part=hair]:hidden" : undefined
          }
        >
          <path
            d="M90 6 C104 6 113 15 114 28 C115 38 113 45 116 48 Q118.5 47 119.5 49.5 Q120 54 114.5 55 C106 55 104 47 103.5 41 C97 45 84 44 78 36 C70 24 77 6 90 6 Z"
            fill="var(--coat, #64748b)"
          />
          <path
            d="M103.6 33.4 Q109 36 114 33 Q109.4 39.4 103.6 33.4 Z M104.2 39.6 Q109 42 114 39.2 Q109.4 45.2 104.2 39.6 Z"
            fill="#475569"
          />
          <path d="M96 38 Q97 47 105 49 Q102 44 103 37 Z" fill="#f8fafc" />
          {marking}
          <g data-part="eyes">
            <circle cx="100" cy="21" r="4.8" fill="#fff" />
            <circle cx="100" cy="21" r="3.2" fill={INK} />
          </g>
          {winterLook && <g data-testid="winter-look">{winterLook.onHead}</g>}
        </g>
      </svg>
    );
  },
};
