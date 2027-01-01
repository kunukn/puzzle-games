import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const DOG_MOUTHS = {
  smile: (
    <path
      d="M27 42 Q32 46.5 37 42"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
  open: (
    <>
      <path
        d="M25.8 41.6 Q32 44.4 38.2 41.6 Q37.4 49 32 49 Q26.6 49 25.8 41.6 Z"
        fill={INK}
      />
      <path
        d="M28.6 47 Q29.4 44.9 32 44.9 Q34.6 44.9 35.4 47 Q34.2 49 32 49 Q29.8 49 28.6 47 Z"
        fill="#fb7185"
      />
    </>
  ),
  crooked: (
    <path
      d="M26.6 43.6 Q33 46.8 38.2 41"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/*
 * The top of the white, from the left of the muzzle to its right. A leaning one
 * keeps clear of the eyes: touching their white, it makes them bulge.
 */
const DOG_BLAZES = {
  straight: "Q29 21 29 6 H35 Q35 21 40 29",
  left: "Q30.5 21 24.5 7 L30.5 6 Q34 20 40 29",
  right: "Q30 20 33.5 6 L39.5 7 Q33.5 21 40 29",
  short: "Q29.5 24 32 15.5 Q34.5 24 40 29",
};

/* How far the pupils are from the middle of the eyes: white shows all around. */
const DOG_GLANCES = { ahead: 0, left: -0.6, right: 0.6 };

/* What tells dogs apart: the mouth, the blaze, where they look, and tan spots. */
function DogMarking({
  mouth,
  blaze,
  glance,
  tan,
}: {
  mouth: keyof typeof DOG_MOUTHS;
  blaze: keyof typeof DOG_BLAZES;
  glance: keyof typeof DOG_GLANCES;
  tan?: "brows" | "cheeks";
}) {
  return (
    <>
      {tan === "cheeks" && (
        <path
          d="M24 31.5 Q14.5 31.5 13 39 Q17 42 22 43 Z M40 31.5 Q49.5 31.5 51 39 Q47 42 42 43 Z"
          fill="#d08a45"
        />
      )}
      <path
        d={`M24 29 ${DOG_BLAZES[blaze]} Q46 36 43 43 Q39 51 32 51 Q25 51 21 43 Q18 36 24 29 Z`}
        fill="#f8fafc"
      />
      {tan === "brows" && (
        <g fill="#d08a45">
          <ellipse
            cx="20.5"
            cy="16"
            rx="4"
            ry="2.4"
            transform="rotate(-18 20.5 16)"
          />
          <ellipse
            cx="43.5"
            cy="16"
            rx="4"
            ry="2.4"
            transform="rotate(18 43.5 16)"
          />
        </g>
      )}
      <g data-part="eyes">
        <circle cx="21.1" cy="24" r="4.8" fill="#fff" />
        <circle cx="42.9" cy="24" r="4.8" fill="#fff" />
        <circle cx={21.1 + DOG_GLANCES[glance]} cy="24" r="3.2" fill={INK} />
        <circle cx={42.9 + DOG_GLANCES[glance]} cy="24" r="3.2" fill={INK} />
      </g>
      {DOG_MOUTHS[mouth]}
    </>
  );
}

/*
 * A border collie at work, not the players' pet dog: it guards the sheep. The
 * tag on its collar is the green shield of the rule strip. Folded ears and
 * the white blaze tell it from the wolf, so every look has them. Two dogs get
 * neighbours in the list, which differ in the mouth and in the tan spots.
 */
export const dog: Picture = {
  markings: [
    <DogMarking key="1" mouth="smile" blaze="straight" glance="ahead" />,
    <DogMarking
      key="2"
      mouth="open"
      blaze="short"
      glance="ahead"
      tan="brows"
    />,
    <DogMarking key="3" mouth="crooked" blaze="left" glance="right" />,
    <DogMarking
      key="4"
      mouth="smile"
      blaze="short"
      glance="left"
      tan="cheeks"
    />,
    <DogMarking key="5" mouth="open" blaze="right" glance="ahead" />,
    <DogMarking
      key="6"
      mouth="crooked"
      blaze="straight"
      glance="left"
      tan="brows"
    />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#fef3c7" {...svg}>
      <path d="M17 39 H47 L52 57 Q32 69 12 57 Z" fill="#f8fafc" />
      <path
        d="M14.5 48 Q32 60 49.5 48 L51.5 55 Q32 67 12.5 55 Z"
        fill="#dc2626"
      />
      <path d="M9 25 L13 2 L31 9 Z" fill={`var(--coat, ${INK})`} />
      <path d="M55 25 L51 2 L33 9 Z" fill={`var(--coat, ${INK})`} />
      <path d="M13 2 L24 6 Q17 12 5 16 Q6 7 13 2 Z" fill="#64748b" />
      <path d="M51 2 L40 6 Q47 12 59 16 Q58 7 51 2 Z" fill="#64748b" />
      <path
        d="M32 6 Q50 6 54 22 L60 35 L53 36 L54 43 L46 43 Q40 51 32 51 Q24 51 18 43 L10 43 L11 36 L4 35 L10 22 Q14 6 32 6 Z"
        fill={`var(--coat, ${INK})`}
      />
      {marking}
      <ellipse cx="32" cy="35.5" rx="5" ry="3.6" fill={INK} />
      <path
        d="M32 50 L40.5 53 V58 Q39.5 64.5 32 67.5 Q24.5 64.5 23.5 58 V53 Z"
        fill="#fff"
      />
      <path
        d="M32 52.3 L38.4 54.5 V58 Q37.6 62.8 32 65.2 Q26.4 62.8 25.6 58 V54.5 Z"
        fill="#047857"
      />
    </FaceDisc>
  ),
};
