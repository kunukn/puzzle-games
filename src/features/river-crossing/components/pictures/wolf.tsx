import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { CSSProperties } from "react";
import type { Picture } from "./picture";

/* The teeth sit in the dark of the mouth, as white hardly shows on the muzzle. */
const WOLF_MOUTHS = {
  open: (
    <>
      <path
        d="M26 48.5 Q32 51.5 38 48.5 Q37 55 32 55 Q27 55 26 48.5 Z"
        fill={INK}
      />
      <path
        d="M27.8 49.2 L30.4 49.8 Q30.2 52 29 51.8 Q27.9 51.6 27.8 49.2 Z M36.2 49.2 L33.6 49.8 Q33.8 52 35 51.8 Q36.1 51.6 36.2 49.2 Z"
        fill="#fff"
      />
    </>
  ),
  narrow: (
    <>
      <path
        d="M26 48.5 Q32 51.5 38 48.5 Q36.6 52.8 32 52.8 Q27.4 52.8 26 48.5 Z"
        fill={INK}
      />
      <path
        d="M28 49.3 L30.2 49.8 Q30 51.3 29.1 51.2 Q28.2 51 28 49.3 Z M36 49.3 L33.8 49.8 Q34 51.3 34.9 51.2 Q35.8 51 36 49.3 Z"
        fill="#fff"
      />
    </>
  ),
  closed: (
    <path
      d="M26 49.6 Q33 53.6 38.4 47.8"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/* How far the pupils are from the middle of the eyes. */
const WOLF_GLANCES = { ahead: 0, left: -1.4, right: 1.4 };

/* Short, so that the colour settles before most players tap sail. */
const WOLF_EYE_FADE =
  "transition-[fill] duration-300 motion-reduce:transition-none";

/* What tells wolves apart: the mouth, where they look, and a white blaze. */
function WolfMarking({
  mouth,
  glance,
  hasBlaze = false,
}: {
  mouth: keyof typeof WOLF_MOUTHS;
  glance: keyof typeof WOLF_GLANCES;
  hasBlaze?: boolean;
}) {
  return (
    <>
      {hasBlaze && (
        <path d="M32 25 Q34.8 32 38 39 H26 Q29.2 32 32 25 Z" fill="#e2e8f0" />
      )}
      {WOLF_MOUTHS[mouth]}
      <g data-part="eyes">
        <path
          d="M16.2 26.6 L27.8 29.2 Q27.6 35 22.4 35 Q16.6 34.8 16.2 26.6 Z"
          fill="var(--wolf-eyes, #fde68a)"
          className={WOLF_EYE_FADE}
        />
        <path
          d="M47.8 26.6 L36.2 29.2 Q36.4 35 41.6 35 Q47.4 34.8 47.8 26.6 Z"
          fill="var(--wolf-eyes, #fde68a)"
          className={WOLF_EYE_FADE}
        />
        <circle cx={22.4 + WOLF_GLANCES[glance]} cy="31" r="2.9" fill={INK} />
        <circle cx={41.6 + WOLF_GLANCES[glance]} cy="31" r="2.9" fill={INK} />
      </g>
    </>
  );
}

/* Its eyes are amber, and white with a dog beside it (0002). */
const WATCHED_EYES = { "--wolf-eyes": "#ffffff" } as CSSProperties;

/*
 * Sly amber eyes, pointed cheeks and a narrow muzzle tell it from the dog.
 * The eyelids slant only a little: steeper ones look angry (0002).
 * The marking brings the mouth and the eyes, so it lies on the muzzle. Two
 * wolves get neighbours in the list, which differ in all three.
 */
export const wolf: Picture = {
  markings: [
    <WolfMarking key="1" mouth="open" glance="ahead" />,
    <WolfMarking key="2" mouth="narrow" glance="left" hasBlaze />,
    <WolfMarking key="3" mouth="closed" glance="right" />,
    <WolfMarking key="4" mouth="open" glance="ahead" hasBlaze />,
    <WolfMarking key="5" mouth="narrow" glance="right" />,
    <WolfMarking key="6" mouth="closed" glance="left" hasBlaze />,
  ],
  draw: ({ marking, isWatched }, svg) => (
    <FaceDisc
      backdrop="#e2e8f0"
      {...svg}
      style={{ ...svg.style, ...(isWatched && WATCHED_EYES) }}
    >
      <path
        d="M32 15 Q36 15 39 16.5 C42 9.5 46 4 50.2 1 Q52.7 -0.3 53.2 2.8 C54.4 11 54.2 18 53.4 23 L62 38 L54.5 39 L55.5 47 L47.5 47 C44.5 52 40 57 36.5 61 Q32 64.5 27.5 61 C24 57 19.5 52 16.5 47 L8.5 47 L9.5 39 L2 38 L10.6 23 C9.8 18 9.6 11 10.8 2.8 Q11.3 -0.3 13.8 1 C18 4 22 9.5 25 16.5 Q28 15 32 15 Z"
        fill="var(--coat, #475569)"
      />
      <path
        d="M14.4 7.5 Q19 11.5 22 18.5 Q16.5 20 13.8 23.5 Q13 15 14.4 7.5 Z"
        fill="#94a3b8"
      />
      <path
        d="M49.6 7.5 Q45 11.5 42 18.5 Q47.5 20 50.2 23.5 Q51 15 49.6 7.5 Z"
        fill="#94a3b8"
      />
      <path
        d="M32 35.5 C37 35.5 41 39 42.5 45 C43 51 37 60.5 32 60.5 C27 60.5 21 51 21.5 45 C23 39 27 35.5 32 35.5 Z"
        fill="#e2e8f0"
      />
      {marking}
      <ellipse cx="32" cy="41.5" rx="4.8" ry="3.5" fill={INK} />
    </FaceDisc>
  ),
};
