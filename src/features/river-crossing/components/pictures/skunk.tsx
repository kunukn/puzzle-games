import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const SKUNK_STRIPES = {
  long: "M22.5 22.3 Q27 21.7 31.5 22.3 Q31 34 30 44 H24 Q23 34 22.5 22.3 Z",
  short: "M27 28 Q29.6 36 30 44 H24 Q24.4 36 27 28 Z",
};

const SKUNK_MOUTHS = {
  smile: (
    <path
      d="M22 53 Q27 57 32 53"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
  open: (
    <>
      <path
        d="M21.6 52.4 Q27 55 32.4 52.4 Q31.6 58 27 58 Q22.4 58 21.6 52.4 Z"
        fill="#f8fafc"
      />
      <path
        d="M24 56.2 Q27 53.8 30 56.2 Q29 58 27 58 Q25 58 24 56.2 Z"
        fill="#f472b6"
      />
    </>
  ),
  crooked: (
    <path
      d="M21.8 54.6 Q28 57.4 32.6 51.8"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/* What makes skunks look different: the stripe, the mouth and a glance aside. */
function SkunkMarking({
  stripe,
  mouth,
  isLookingAside = false,
}: {
  stripe: keyof typeof SKUNK_STRIPES;
  mouth: keyof typeof SKUNK_MOUTHS;
  isLookingAside?: boolean;
}) {
  const glance = isLookingAside ? 0.6 : 0;

  return (
    <>
      <path d={SKUNK_STRIPES[stripe]} fill="#f8fafc" />
      <g data-part="eyes">
        <circle cx="16.5" cy="40" r="4.8" fill="#fff" />
        <circle cx="37.5" cy="40" r="4.8" fill="#fff" />
        <circle cx={16.5 + glance} cy="40" r="3.2" fill={INK} />
        <circle cx={37.5 + glance} cy="40" r="3.2" fill={INK} />
      </g>
      {SKUNK_MOUTHS[mouth]}
    </>
  );
}

/*
 * The raised tail tells it from the dog, who is black and white too. A
 * level never has two (0005): the looks only make games differ.
 */
export const skunk: Picture = {
  markings: [
    <SkunkMarking key="1" stripe="long" mouth="smile" />,
    <SkunkMarking key="2" stripe="short" mouth="smile" />,
    <SkunkMarking key="3" stripe="long" mouth="open" />,
    <SkunkMarking key="4" stripe="short" mouth="crooked" />,
    <SkunkMarking key="5" stripe="long" mouth="smile" isLookingAside />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#d9f99d" {...svg}>
      <path
        d="M38 50 C55 48 63 36 60 21 C57 7 42 0 31 5 C24 8 24 16 31 17 C39 18 43 23 41 31 Z"
        fill={`var(--coat, ${INK})`}
      />
      <path
        d="M46 43 C54 38 56 29 53 21 C50 12 41 7 33 9.5 C42 11 48 17 48 26 C48 33 47 38 46 43 Z"
        fill="#f8fafc"
      />
      <circle cx="13" cy="30" r="6.5" fill={`var(--coat, ${INK})`} />
      <circle cx="41" cy="30" r="6.5" fill={`var(--coat, ${INK})`} />
      <path
        d="M27 22 C41 22 48 32 48 42 C48 53 38 60 27 60 C16 60 6 53 6 42 C6 32 13 22 27 22 Z"
        fill={`var(--coat, ${INK})`}
      />
      {marking}
      <ellipse cx="27" cy="47.5" rx="4.6" ry="3.4" fill="#f9a8d4" />
    </FaceDisc>
  ),
};
