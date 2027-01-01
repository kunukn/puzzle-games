import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";
import { EAR_MOVE, SLY_FACE } from "./slyFace";

const DONKEY_CREAM = "#f7efe4";
const DONKEY_MANE = "#3f3a3a";
const DONKEY_NOSTRIL = "#8a6555";
const DONKEY_BLAZE = "#cdb9a7";

/* The tuft between the ears, above the boat's side, so that it tells donkeys apart there. */
const DONKEY_TUFTS = {
  short: (
    <path
      d="M24.4 13.4 Q28 6.4 33 8 Q39.4 8.6 39.6 14.6 Q38.4 19.6 35.6 18.4 Q34.6 24.6 31.6 20.2 Q28.4 22.6 28 17.6 Q24.8 18 24.4 13.4 Z"
      fill={DONKEY_MANE}
    />
  ),
  swept: (
    <path
      d="M23.6 14.6 Q26 6.6 33.4 7.6 Q40.4 8.4 40.4 15.4 Q40 20.6 36 23.6 Q36 19.6 32.6 18.4 Q27.2 18.4 23.6 14.6 Z"
      fill={DONKEY_MANE}
    />
  ),
  /* With a beige blaze below it. */
  tiny: (
    <>
      <path
        d="M25 13 Q28.4 7 33 8.2 Q38.8 8.8 39 13.8 Q36.6 16.4 34.4 14.6 Q32 17.6 29.8 14.8 Q27 16.6 25 13 Z"
        fill={DONKEY_MANE}
      />
      <path
        d="M32 19.6 Q34.6 23.8 33.4 33.4 Q32 35.4 30.6 33.4 Q29.4 23.8 32 19.6 Z"
        fill={DONKEY_BLAZE}
      />
    </>
  ),
};

/* Small and low, away from the nostrils: closer or wider, the muzzle is a smiley (0002). */
const DONKEY_MOUTHS = {
  smile: <path d="M27.4 55.6 Q32 58.8 36.6 55.6" />,
  /* Its large front teeth. */
  open: (
    <>
      <path
        d="M26 54 Q32 55.8 38 54 Q37.6 60.6 32 60.6 Q26.4 60.6 26 54 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M28.6 54.7 Q32 55.4 35.4 54.7 V56.6 Q32 57.6 28.6 56.6 Z"
        fill="#fff"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M27.4 57 Q33 58.2 37 54.6" />,
};

/* What tells donkeys apart. It brings the mouth, so it lies on the muzzle. */
function DonkeyMarking({
  tuft,
  mouth,
}: {
  tuft: keyof typeof DONKEY_TUFTS;
  mouth: keyof typeof DONKEY_MOUTHS;
}) {
  return (
    <>
      {DONKEY_TUFTS[tuft]}
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
        {DONKEY_MOUTHS[mouth]}
      </g>
    </>
  );
}

/* It turns around its root, a little back while the donkey is with corn. */
const DONKEY_EAR = (
  <g
    className={EAR_MOVE}
    style={{
      transform: "rotate(calc(var(--sly, 0) * -6deg))",
      transformOrigin: "25px 19px",
    }}
  >
    <path
      d="M29 20 C22.6 21 17.4 17.4 15.4 11 C14.4 7.6 15 4 16.6 2.2 Q18 0.8 19.6 2.2 C25 6.6 29.6 12 30.6 18.6 Z"
      fill="var(--coat, #776a62)"
    />
    <path
      d="M26 17.4 C21.8 16.8 18.8 13.4 18 9.4 Q17.6 6.8 18.4 5 C22.4 8.4 25.6 12.6 26 17.4 Z"
      fill="#e9c6b4"
    />
  </g>
);

/* Long ears, a pale muzzle and pale rings around the eyes tell it from the goat. */
export const donkey: Picture = {
  markings: [
    <DonkeyMarking key="1" tuft="short" mouth="smile" />,
    <DonkeyMarking key="2" tuft="swept" mouth="open" />,
    <DonkeyMarking key="3" tuft="tiny" mouth="crooked" />,
  ],
  draw: ({ marking, isTempted }, svg) => (
    <FaceDisc
      backdrop="#bae6fd"
      {...svg}
      style={{ ...svg.style, ...(isTempted && SLY_FACE) }}
    >
      {DONKEY_EAR}
      <g transform="matrix(-1 0 0 1 64 0)">{DONKEY_EAR}</g>
      <path
        d="M32 13.5 C41 13.5 47.4 19.6 48 28 C48.3 33 46.4 38 46.6 43.5 C47.4 54 41 62.5 32 62.5 C23 62.5 16.6 54 17.4 43.5 C17.6 38 15.7 33 16 28 C16.6 19.6 23 13.5 32 13.5 Z"
        fill="var(--coat, #776a62)"
      />
      <path
        d="M22.8 23.6 C27 23.6 29 27 28.6 30.8 C28.2 34.8 25.8 36.8 22.6 36.6 C19 36.4 17 33.6 17.2 30 C17.4 26 19.6 23.6 22.8 23.6 Z M41.2 23.6 C37 23.6 35 27 35.4 30.8 C35.8 34.8 38.2 36.8 41.4 36.6 C45 36.4 47 33.6 46.8 30 C46.6 26 44.4 23.6 41.2 23.6 Z"
        fill="#e3d3c3"
      />
      <path
        d="M32 40 C40 40 46.6 43 47 49.5 C47.2 57.5 40.6 62.8 32 62.8 C23.4 62.8 16.8 57.5 17 49.5 C17.4 43 24 40 32 40 Z"
        fill={DONKEY_CREAM}
      />
      <g fill={DONKEY_NOSTRIL}>
        <ellipse
          cx="23.6"
          cy="46.2"
          rx="1.8"
          ry="2.9"
          transform="rotate(28 23.6 46.2)"
        />
        <ellipse
          cx="40.4"
          cy="46.2"
          rx="1.8"
          ry="2.9"
          transform="rotate(-28 40.4 46.2)"
        />
      </g>
      {marking}
      <Eyes y={30} gap={18.8} />
    </FaceDisc>
  ),
};
