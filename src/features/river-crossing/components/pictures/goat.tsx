import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const GOAT_CREAM = "#fdf6e9";
const GOAT_DARK = "#6b3a1e";

/* On the forehead, above the boat's side, so that it tells goats apart there. */
const GOAT_FOREHEADS = {
  blaze: (
    <path
      d="M29 12.3 Q32 11.8 35 12.3 C34.6 22 35 32 37.4 42 H26.6 C29 32 29.4 22 29 12.3 Z"
      fill={GOAT_CREAM}
    />
  ),
  tuft: (
    <>
      <path
        d="M32 23 Q33.6 32 37.4 42 H26.6 Q30.4 32 32 23 Z"
        fill={GOAT_CREAM}
      />
      <path
        d="M23.6 14.4 Q32 8.6 40.4 14.4 Q39.6 20.6 36 19 Q34.8 24.6 31.4 20.4 Q27.6 23.4 27.4 18.8 Q24 19.4 23.6 14.4 Z"
        fill={GOAT_DARK}
      />
    </>
  ),
  patch: (
    <path
      d="M25.6 17.6 Q29 14.6 33.4 16 Q38.6 16 38.8 20.4 Q38.4 24.6 34.2 25.4 Q31.6 28.6 28.8 25.4 Q24 22.6 25.6 17.6 Z"
      fill={GOAT_CREAM}
    />
  ),
};

/* From the nose down. */
const GOAT_MOUTHS = {
  smile: (
    <path d="M32 46 V49.2 M27 49.2 Q29.4 52.6 32 49.6 Q34.6 52.6 37 49.2" />
  ),
  open: (
    <>
      <path d="M32 46 V49" />
      <path
        d="M27 48.6 Q32 50.4 37 48.6 Q36.4 54.4 32 54.4 Q27.6 54.4 27 48.6 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M29.4 53.4 Q30 51.8 32 51.8 Q34 51.8 34.6 53.4 Q33.6 54.4 32 54.4 Q30.4 54.4 29.4 53.4 Z"
        fill="#fb7185"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M32 46 V49.6 M27.4 50.6 Q33 52.6 37.4 47.8" />,
};

/* What tells goats apart: the forehead and the mouth. */
function GoatMarking({
  forehead,
  mouth,
}: {
  forehead: keyof typeof GOAT_FOREHEADS;
  mouth: keyof typeof GOAT_MOUTHS;
}) {
  return (
    <>
      {GOAT_FOREHEADS[forehead]}
      <g
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {GOAT_MOUTHS[mouth]}
      </g>
    </>
  );
}

const GOAT_HORN = (
  <path
    d="M21.6 18 C20.4 12 18.6 7.6 15 3.4 Q14.4 1.4 16.6 1.6 C23.6 2.8 28.6 8 29.6 16 Z"
    fill="#57534e"
  />
);

const GOAT_EAR = (
  <>
    <path
      d="M21.6 18.6 C14 17.6 7.6 22.6 5.4 31 C4 37 4.6 43.4 7.4 47.4 Q8.8 48.8 10.4 47.6 C15.6 43 18.6 34 21.4 25.6 Z"
      fill="#7c3f1d"
    />
    <path
      d="M15.6 24.6 C11.4 27.6 8.8 33 8.8 40.6 C12.4 36.6 14.8 31 15.6 24.6 Z"
      fill="#f0b9a4"
    />
  </>
);

/*
 * Brown with hanging ears, so nobody takes it for the sheep. Its horns are
 * short: long ringed ones make it a gazelle, and curled ones a ram.
 */
export const goat: Picture = {
  markings: [
    <GoatMarking key="1" forehead="blaze" mouth="smile" />,
    <GoatMarking key="2" forehead="tuft" mouth="open" />,
    <GoatMarking key="3" forehead="patch" mouth="crooked" />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#dcfce7" {...svg}>
      {GOAT_HORN}
      <g transform="matrix(-1 0 0 1 64 0)">{GOAT_HORN}</g>
      <path
        d="M24 50 H40 C40.5 57 36.5 61.5 33 65.6 Q32 66.6 31 65.6 C27.5 61.5 23.5 57 24 50 Z"
        fill={GOAT_DARK}
      />
      <path
        d="M32 12 C42.5 12 48 18.5 47.4 28 C46.8 36.5 43 41.5 42 48 C41 54.5 37 57 32 57 C27 57 23 54.5 22 48 C21 41.5 17.2 36.5 16.6 28 C16 18.5 21.5 12 32 12 Z"
        fill="var(--coat, #b4602f)"
      />
      {GOAT_EAR}
      <g transform="matrix(-1 0 0 1 64 0)">{GOAT_EAR}</g>
      <path
        d="M22 47 C23 41 27 39 32 39 C37 39 41 41 42 47 C41.6 54 37 57 32 57 C27 57 22.4 54 22 47 Z"
        fill={GOAT_CREAM}
      />
      {marking}
      <Eyes y={30} gap={18} />
      <ellipse cx="32" cy="44" rx="4.4" ry="3" fill={INK} />
    </FaceDisc>
  ),
};
