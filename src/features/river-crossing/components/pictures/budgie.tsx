import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const MALE_CERE = "#2563eb";
const FEMALE_CERE = "#92400e";

/*
 * One set per marking, in colours real budgies have: a green one, yellow, sky
 * blue and violet. The cere, above the beak, is blue on a male and brown on a
 * female. A level never has two (0005): the looks only make games differ.
 */
const BUDGIE_FEATHERS = [
  {
    body: "var(--coat, #84cc16)",
    face: "#fef08a",
    wing: "#3f6212",
    farWing: "#1a2e05",
    edge: "#fef08a",
    tail: "#38bdf8",
    cheek: "#2563eb",
    cere: MALE_CERE,
  },
  {
    body: "#fde047",
    face: "#fef08a",
    wing: "#d99a06",
    farWing: "#a16207",
    edge: "#fef9c3",
    tail: "#facc15",
    cheek: "#7c3aed",
    cere: MALE_CERE,
  },
  {
    body: "#38bdf8",
    face: "#f8fafc",
    wing: "#334155",
    farWing: "#1e293b",
    edge: "#f8fafc",
    tail: "#60a5fa",
    cheek: "#7c3aed",
    cere: FEMALE_CERE,
  },
  {
    body: "#a78bfa",
    face: "#f8fafc",
    wing: "#4c1d95",
    farWing: "#2e1065",
    edge: "#f8fafc",
    tail: "#60a5fa",
    cheek: "#7c3aed",
    cere: FEMALE_CERE,
  },
];

/* Its flying wings are drawn apart (`SideWing`), and have to match. */
export function budgieFeathersOf(marking: number) {
  return BUDGIE_FEATHERS[marking % BUDGIE_FEATHERS.length];
}

/*
 * All bird and from the side, like the sparrow (0002), but upright, with a long
 * tail. To fly it leaves its disc, leans forward and tucks in its legs; its
 * wings are `SideWing`.
 */
export const budgie: Picture = {
  looksTowards: "right",
  /* Its cheek. The rest of a look is in its feathers. */
  markings: BUDGIE_FEATHERS.map(({ body, cheek }) => (
    <ellipse key={body} cx="42.5" cy="28" rx="3.6" ry="2.8" fill={cheek} />
  )),
  draw: ({ marking, markingNumber, isFlyingAcross }, svg) => {
    const { body, face, wing, edge, tail, cere } =
      budgieFeathersOf(markingNumber);

    return (
      <FaceDisc backdrop={isFlyingAcross ? "none" : "#701a75"} {...svg}>
        <g transform={isFlyingAcross ? "rotate(24 32 36)" : undefined}>
          {!isFlyingAcross && (
            <path
              d="M30 54 Q29.4 57 29.8 59.6 M38.5 52 Q38 56 38.4 59.6 M26.4 60.6 Q29.8 58.8 33.4 60.6 M35.2 60.6 Q38.4 58.8 42 60.6"
              fill="none"
              stroke="#fda4af"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
          <path
            d="M16 40 L5.4 56.4 Q4.4 59.6 7.6 59 Q17 56 27 50 Z"
            fill={tail}
          />
          <path
            d="M40 7.5 C49 7.5 55.5 13.5 55.5 22 C55.5 29 52.5 33 50.5 39 C47.5 49.5 39 56 30 56 C20.5 56 14 50 16 41 C18 32 27 29 28.6 20 C30 12.5 34 7.5 40 7.5 Z"
            fill={body}
          />
          <path
            d="M40 7.5 C49 7.5 55.5 13.5 55.5 22 C55.5 26 54.5 29.2 53 32.4 C47 36 35 33.5 28.3 21.5 C29.6 13 34 7.5 40 7.5 Z"
            fill={face}
          />
          {/* The stripes of its nape, sharp where they end in the yellow (0002). */}
          <path
            d="M31.6 13.2 Q36 14 38 18 Q34.4 16.2 30.4 15.4 Z M29.4 17.8 Q33.6 19 35.6 23.4 Q32 21 28.7 20.4 Z M29 23 Q33 24.4 35.6 28.6 Q32.6 27 30.6 25.4 Z"
            fill={INK}
          />
          {marking}
          <circle cx="47" cy="31.4" r="1.3" fill={INK} />
          <circle cx="51" cy="30.6" r="1.3" fill={INK} />
          <path
            d="M53.6 18.6 C59 17.6 62.4 21.6 59.4 27.8 C56.4 27.2 53.4 25 53.2 21.6 Z"
            fill="#f59e0b"
          />
          <path
            d="M51.8 17.8 C53 15.4 56.4 15.6 57.4 18.6 C56 20.4 53 20.4 51.8 17.8 Z"
            fill={cere}
          />
          {!isFlyingAcross && (
            <>
              <path
                d="M20 36 C25 30.6 35 31.4 39 37.6 C38 46 30 52.6 18 54 C14.6 48.6 15.6 41 20 36 Z"
                fill={wing}
              />
              <path
                d="M20.6 40.4 Q28 35.4 36 40 Q28 38.6 20.6 40.4 Z M19 45.8 Q26 40.8 33.6 45 Q26 44 19 45.8 Z M18.6 50.8 Q24 46.4 29.4 49 Q24 49 18.6 50.8 Z"
                fill={edge}
              />
            </>
          )}
          <g data-part="eyes">
            <circle cx="46.5" cy="20" r="3.2" fill={INK} />
          </g>
        </g>
      </FaceDisc>
    );
  },
};
