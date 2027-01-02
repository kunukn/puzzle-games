import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";
import { EAR_MOVE, SLY_FACE } from "./slyFace";

const RACCOON_DARK = "#2b3038";
const RACCOON_PALE = "#f3f4f6";

/* The dark fur on its forehead, above the boat's side. */
const RACCOON_STRIPES = {
  long: "M29.6 13.8 H34.4 Q34.4 26 33.6 39 H30.4 Q29.6 26 29.6 13.8 Z",
  short: "M28.6 13.8 H35.4 Q34.8 21.6 32 28.6 Q29.2 21.6 28.6 13.8 Z",
  two: "M26.4 14.2 L30.6 13.6 Q31.2 21 29.8 28 Q27 21.6 26.4 14.2 Z M37.6 14.2 L33.4 13.6 Q32.8 21 34.2 28 Q37 21.6 37.6 14.2 Z",
  three:
    "M30 13.7 H34 Q33.8 21 32 27.4 Q30.2 21 30 13.7 Z M23.4 15.2 L27 14.2 Q27.6 18 27 21.6 Q24.4 18.8 23.4 15.2 Z M40.6 15.2 L37 14.2 Q36.4 18 37 21.6 Q39.6 18.8 40.6 15.2 Z",
};

const RACCOON_MOUTHS = {
  smile: <path d="M26.6 48.4 Q29.4 51.4 32 48.6 Q34.6 51.4 37.4 48.4" />,
  open: (
    <>
      <path
        d="M26.4 47.8 Q32 50 37.6 47.8 Q36.8 53.6 32 53.6 Q27.2 53.6 26.4 47.8 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M29.2 52.6 Q32 50.4 34.8 52.6 Q32 54 29.2 52.6 Z"
        fill="#fb7185"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M27 50 Q33 52.2 38 47.2" />,
  round: <circle cx="32" cy="50" r="2.4" fill={INK} stroke="none" />,
};

/* How far the pupils are from the middle of the eyes. */
const RACCOON_GLANCES = { ahead: 0, left: -1.2, right: 1.2 };

/* What tells raccoons apart. The mask lies on the stripe, and the eyes on the mask. */
function RaccoonMarking({
  stripe,
  mouth,
  glance,
}: {
  stripe: keyof typeof RACCOON_STRIPES;
  mouth: keyof typeof RACCOON_MOUTHS;
  glance: keyof typeof RACCOON_GLANCES;
}) {
  return (
    <>
      <path d={RACCOON_STRIPES[stripe]} fill={RACCOON_DARK} />
      <path
        d="M29.4 25.4 C24 20.6 15.8 22 11.4 29.6 C16 25.6 22.6 25.8 28 31 Z M34.6 25.4 C40 20.6 48.2 22 52.6 29.6 C48 25.6 41.4 25.8 36 31 Z"
        fill={RACCOON_PALE}
      />
      <path
        d="M29 31.4 C24.4 25.8 16.4 25.6 11.6 30 C10 33.6 8 36.6 6.4 38.6 C11 41.8 19 43.2 24.4 40.4 C27.8 38.6 29.6 35.4 29 31.4 Z M35 31.4 C39.6 25.8 47.6 25.6 52.4 30 C54 33.6 56 36.6 57.6 38.6 C53 41.8 45 43.2 39.6 40.4 C36.2 38.6 34.4 35.4 35 31.4 Z"
        fill={RACCOON_DARK}
      />
      <path
        d="M32 37 C36.4 37 39 40.2 43 42.6 C45 47 40.4 55.4 32 55.4 C23.6 55.4 19 47 21 42.6 C25 40.2 27.6 37 32 37 Z"
        fill={RACCOON_PALE}
      />
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
        {RACCOON_MOUTHS[mouth]}
      </g>
      <g data-part="eyes">
        <circle cx="21.4" cy="33.6" r="4.6" fill="#fff" />
        <circle cx="42.6" cy="33.6" r="4.6" fill="#fff" />
        <circle
          cx={21.4 + RACCOON_GLANCES[glance]}
          cy="33.6"
          r="3"
          fill={INK}
        />
        <circle
          cx={42.6 + RACCOON_GLANCES[glance]}
          cy="33.6"
          r="3"
          fill={INK}
        />
        {/* Over the usual eyes: a fade works everywhere, moving a lid may not. */}
        <g
          className="transition-opacity duration-300 motion-reduce:transition-none"
          style={{ opacity: "var(--sly, 0)" }}
        >
          <circle cx="21.4" cy="33.6" r="4.9" fill="#fff" />
          <circle cx="42.6" cy="33.6" r="4.9" fill="#fff" />
          <circle
            cx={21.4 + RACCOON_GLANCES[glance]}
            cy="34.1"
            r="2.8"
            fill={INK}
          />
          <circle
            cx={42.6 + RACCOON_GLANCES[glance]}
            cy="34.1"
            r="2.8"
            fill={INK}
          />
          <path
            d="M17.14 30.62 A5.2 5.2 0 0 1 26.52 32.68 Z M37.48 32.68 A5.2 5.2 0 0 1 46.86 30.62 Z"
            fill={RACCOON_DARK}
          />
        </g>
      </g>
    </>
  );
}

/* It turns around its root, a little back while the raccoon is sly. */
const RACCOON_EAR = (
  <g
    className={EAR_MOVE}
    style={{
      transform:
        "translate(calc(var(--sly, 0) * 0.7px), calc(var(--sly, 0) * 1.3px)) rotate(calc(var(--sly, 0) * -6deg))",
      transformOrigin: "20px 21px",
    }}
  >
    <path
      d="M13 25 C8.6 18.4 8 10.4 10.4 7 Q12 4.8 15 5.8 C20.4 7.6 25 12 27 17.6 Z"
      fill={RACCOON_DARK}
    />
    <path
      d="M14.6 22 C12 17 11.6 12.6 12.8 10.4 Q13.8 9 15.8 10 C19 11.6 21.8 14.4 23.2 17.8 Z"
      fill="#c9ccd3"
    />
  </g>
);

/* A thief's mask. Dark eyes would vanish on it, so there is white around them. */
export const raccoon: Picture = {
  markings: [
    <RaccoonMarking key="1" stripe="long" mouth="smile" glance="ahead" />,
    <RaccoonMarking key="2" stripe="short" mouth="open" glance="left" />,
    <RaccoonMarking key="3" stripe="three" mouth="crooked" glance="right" />,
    <RaccoonMarking key="4" stripe="two" mouth="round" glance="ahead" />,
  ],
  draw: ({ marking, isTempted }, svg) => (
    <FaceDisc
      backdrop="#ccfbf1"
      {...svg}
      style={{ ...svg.style, ...(isTempted && SLY_FACE) }}
    >
      {RACCOON_EAR}
      <g transform="matrix(-1 0 0 1 64 0)">{RACCOON_EAR}</g>
      <path
        d="M32 13.6 C43 13.6 51.4 19.4 54 28 C55.4 32.4 58 35.4 60.4 38.4 C55.4 41.4 53.4 45.6 49.4 49.4 C44.4 54.4 38.6 58.4 32 58.4 C25.4 58.4 19.6 54.4 14.6 49.4 C10.6 45.6 8.6 41.4 3.6 38.4 C6 35.4 8.6 32.4 10 28 C12.6 19.4 21 13.6 32 13.6 Z"
        fill="var(--coat, #7b828e)"
      />
      {marking}
      <ellipse cx="32" cy="42.8" rx="4.2" ry="3.1" fill={INK} />
    </FaceDisc>
  ),
};
