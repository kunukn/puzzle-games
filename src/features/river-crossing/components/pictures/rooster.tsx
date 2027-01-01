import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/* The same feathers in two sizes. The large one ends just above the wing. */
const ROOSTER_NECKS = {
  small:
    "M17 31 Q26 34 35 29 C36.2 32.6 38 35.4 40.5 37.6 L35.5 38 L33 41.5 L28.5 39 L24.5 42 L21 38.8 L16 40 C17 37 17.6 34 17 31 Z",
  large:
    "M17 30.5 Q26 34 35 28.5 C36.6 33.3 39 36.7 42.2 39.3 L36.8 39.8 L34.5 43.8 L29.5 41 L25.2 44.5 L21.5 40.6 L16.2 42 C17.2 38.5 17.8 34.5 17 30.5 Z",
};

function RoosterNeck({
  size,
  fill,
}: {
  size: keyof typeof ROOSTER_NECKS;
  fill: string;
}) {
  return <path d={ROOSTER_NECKS[size]} fill={fill} />;
}

/*
 * From the side too, for the tall comb and the tail that tell it from the
 * hen. The marking is on the neck, above the boat's side.
 */
export const rooster: Picture = {
  looksTowards: "left",
  // In this order two roosters differ clearly: a neck, then a small mark.
  markings: [
    // The plain one: with no feathers at all, its head ran into its body.
    <RoosterNeck key="1" size="small" fill="#d97706" />,
    <RoosterNeck key="2" size="large" fill="#fcd34d" />,
    <path
      key="3"
      d="M26.4 27 C29.6 26 32 28 31.2 31.2 C30.4 34 27 34.4 25.6 32 C24.6 30 24.8 27.6 26.4 27 Z"
      fill="#fef3c7"
    />,
    <RoosterNeck key="4" size="large" fill="#fb923c" />,
    <ellipse key="5" cx="28.6" cy="29" rx="3.8" ry="2.9" fill="#fda4af" />,
    <RoosterNeck key="6" size="large" fill="#dcb083" />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#e0f2fe" {...svg}>
      <path
        d="M40 45 C40 30 44 14 54 11 C60 10 62 15 60 20 C64 24 64 31 61 34 C63 39 60 46 54 50 Z"
        fill="#0f766e"
      />
      <path
        d="M43 46 C45 35 49 27 58 24 C60 28 57 32 54 34 C56 38 53 44 50 48 Z"
        fill="#134e4a"
      />
      <path
        d="M15 14 C12 9 14 5 18 7 C18 1 24 0 26 5 C29 1 35 3 33 8 C38 7 39 12 36 16 L33 20 H17 Z"
        fill="#dc2626"
      />
      <path
        d="M14.5 19.5 C9 20.5 4.5 23.4 3.6 26 C3.4 28 6.5 28.8 10 28.6 C13 28.4 16 27.6 17.5 26 Z"
        fill="#a16207"
      />
      <path
        d="M25.5 11 C33 11 37 16.5 36.5 23 C36 31 41 37 50 39 C54 40 55 44 53 49 C49.5 57 42 61.5 32 61.5 C20 61.5 11.5 56 12.5 46 C13 40.5 17 36 16 30 C15 26 14 24 14 21 C14 15 18.5 11 25.5 11 Z"
        fill="var(--coat, #b45309)"
      />
      {marking}
      <path
        d="M13 28 C17.5 27 20 30 19 34.5 C18 39 13 39.5 11.5 36 C10.4 33.4 11 30 13 28 Z"
        fill="#dc2626"
      />
      <path
        d="M28 47 C34 44 42 44 49 43 C47 52 40 57 32.5 55 Q27 52 28 47 Z"
        fill="#7c2d12"
      />
      <g data-part="eyes">
        <circle cx="24.5" cy="20.5" r="4.8" fill="#fff" />
        <circle cx="24.5" cy="20.5" r="3.2" fill={INK} />
      </g>
    </FaceDisc>
  ),
};
