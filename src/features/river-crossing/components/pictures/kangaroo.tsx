import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const KANGAROO_FUR = "var(--coat, #e0a06a)";
const KANGAROO_DARK = "#c98450";
const KANGAROO_CREAM = "#fdf0df";
/* Too dark for the disc: only on the fur, or inside the pouch. */
const KANGAROO_DEEP = "#7c3f1d";

const KANGAROO_MOUTHS = {
  smile: <path d="M32 49 V52 M27 52.2 Q29.6 55 32 52.2 Q34.4 55 37 52.2" />,
  open: (
    <>
      <path d="M32 48 V51" />
      <path
        d="M25.6 50.6 Q32 53 38.4 50.6 Q37.6 58.6 32 58.6 Q26.4 58.6 25.6 50.6 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M28.6 57.4 Q32 53.6 35.4 57.4 Q32 59.4 28.6 57.4 Z"
        fill="#fb7185"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M32 49 V52.6 M26.4 54 Q33.4 56 38 50.6" />,
};

/* What tells kangaroos apart, above the boat's side but for the mouth. */
function KangarooMarking({
  fur,
  mouth,
}: {
  fur?: "blaze" | "forehead";
  mouth: keyof typeof KANGAROO_MOUTHS;
}) {
  return (
    <>
      {fur === "blaze" && (
        <path
          d="M32 16.4 Q35.7 21 34.5 32 Q33.3 36.3 32 38 Q30.7 36.3 29.5 32 Q28.3 21 32 16.4 Z"
          fill={KANGAROO_CREAM}
        />
      )}
      {fur === "forehead" && (
        <>
          <path
            d="M25.6 14.4 Q32 11.6 38.4 14.4 Q37.4 21 32 25.6 Q26.6 21 25.6 14.4 Z"
            fill={KANGAROO_DEEP}
          />
          {KANGAROO_EAR_TIP}
          <g transform={MIRRORED}>{KANGAROO_EAR_TIP}</g>
        </>
      )}
      <path
        d="M23 50 C22.6 43 17.6 39.4 16.2 32.4 C21 34.2 26 38.4 28.6 43.6 Z M41 50 C41.4 43 46.4 39.4 47.8 32.4 C43 34.2 38 38.4 35.4 43.6 Z"
        fill={KANGAROO_CREAM}
      />
      <path
        d="M32 42 C38.4 42 41.7 45 41.4 49.4 C40.6 55.6 37.2 59.4 32 59.4 C26.8 59.4 23.4 55.6 22.6 49.4 C22.3 45 25.6 42 32 42 Z"
        fill={KANGAROO_CREAM}
      />
      <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round">
        {KANGAROO_MOUTHS[mouth]}
      </g>
    </>
  );
}

const MIRRORED = "matrix(-1 0 0 1 64 0)";

const KANGAROO_EAR_TIP = (
  <path
    d="M15.6 14.2 C11.4 11.4 8.4 7.6 7.4 3.2 Q7 0.2 9.8 0.6 C14 1.3 18 2.6 21.4 4.6 C18.4 7 16.4 10.2 15.6 14.2 Z"
    fill={KANGAROO_DARK}
  />
);

const KANGAROO_EAR = (
  <>
    <path
      d="M26 18.6 C17 17.6 9.4 11.6 7.4 3.2 Q7 0.2 9.8 0.6 C19.6 2.2 28.6 7.4 31 15.6 Z"
      fill={KANGAROO_FUR}
    />
    <path
      d="M24.4 15.4 C18 14 12.6 9.8 10.8 4.6 C17.6 6 23.8 9.8 26.6 14.6 Z"
      fill="#f6c9b0"
    />
  </>
);

/* An arm and a foot. */
const KANGAROO_LIMBS = (
  <path
    d="M21.6 32.6 C17.6 35 15.6 39 17 42.6 Q18.4 45 21 43.6 C22.6 41.6 24 39 25.4 36 Z M14 56.4 C18 54.4 26 55.4 28.6 58.6 Q29.6 62.6 25 62.8 H13.4 Q9 62 10 59 Q11 57.4 14 56.4 Z"
    fill={KANGAROO_DARK}
  />
);

/*
 * All of it and from the front, for the pouch in the middle, which is what it is
 * here for (0002). Whoever hides there is drawn by `Pouched`, which counts on the
 * pouch's rim. So only the face tilts: the pouch has to keep still around them.
 */
export const kangaroo: Picture = {
  /* A level never has two (0005): the looks only make games differ. */
  markings: [
    <KangarooMarking key="plain" mouth="smile" />,
    <KangarooMarking key="blaze" fur="blaze" mouth="open" />,
    <KangarooMarking key="forehead" fur="forehead" mouth="crooked" />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#7f1d1d" isLifeless {...svg}>
      <path
        d="M44 53 C51 53.4 55 49 55.4 40.6 Q56.6 37 59.4 39.4 C62.4 50 56 61 44 60.6 Z"
        fill={KANGAROO_FUR}
      />
      <path
        d="M32 24 C40 24 43 31 45.4 38 C48 45 50.4 50 48.6 55 C46.4 60.6 39 61.6 32 61.6 C25 61.6 17.6 60.6 15.4 55 C13.6 50 16 45 18.6 38 C21 31 24 24 32 24 Z"
        fill={KANGAROO_FUR}
      />
      <g transform="translate(32 -3.4) scale(0.66) translate(-32 0)">
        <g data-part="head">
          {KANGAROO_EAR}
          <g transform={MIRRORED}>{KANGAROO_EAR}</g>
          <path
            d="M32 13 C42 13 48.4 19.6 48.4 28 C48.4 36 42.8 40 41.6 47 C40.8 54.6 37.4 59.4 32 59.4 C26.6 59.4 23.2 54.6 22.4 47 C21.2 40 15.6 36 15.6 28 C15.6 19.6 22 13 32 13 Z"
            fill={KANGAROO_FUR}
          />
          {marking}
          <path
            d="M32 41.4 C36 41.4 37.8 43 37.4 45.2 C36.8 47.8 34.2 49.2 32 49.2 C29.8 49.2 27.2 47.8 26.6 45.2 C26.2 43 28 41.4 32 41.4 Z"
            fill={INK}
          />
          <g data-part="eyes">
            <circle cx="23.2" cy="28" r="3.9" fill={INK} />
            <circle cx="40.8" cy="28" r="3.9" fill={INK} />
          </g>
        </g>
      </g>
      <path
        d="M21.6 45 Q32 39.6 42.4 45 Q32 53 21.6 45 Z"
        fill={KANGAROO_DEEP}
      />
      <path
        d="M20.6 44.6 Q32 52.6 43.4 44.6 C45 54 40 59.4 32 59.4 C24 59.4 19 54 20.6 44.6 Z"
        fill={KANGAROO_CREAM}
      />
      {KANGAROO_LIMBS}
      <g transform={MIRRORED}>{KANGAROO_LIMBS}</g>
    </FaceDisc>
  ),
};
