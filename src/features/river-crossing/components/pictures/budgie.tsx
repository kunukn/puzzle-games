import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import { Fragment } from "react";
import type { Picture } from "./picture";

const MALE_CERE = "#2563eb";
const FEMALE_CERE = "#92400e";

type Feathers = {
  body: string;
  face: string;
  wing: string;
  farWing: string;
  /* The pattern on its wing. */
  edge: string;
  tail: string;
  beak: string;
  cheek: string;
  cere: string;
  /* Rows of scallops on its wing, instead of three stripes. */
  isScalloped?: boolean;
  /* No stripes on its head or spots on its throat, and a larger cere. */
  isPlainHeaded?: boolean;
};

const ORANGE_BEAK = "#f59e0b";

/*
 * One set per marking, in colours real budgies have: a green one, yellow, sky
 * blue and violet. The cere, above the beak, is blue on a male and brown on a
 * female. A level never has two (0005): the looks only make games differ.
 */
const BUDGIE_FEATHERS: Feathers[] = [
  {
    body: "var(--coat, #4caf3f)",
    face: "#fde047",
    wing: "#d9e04a",
    farWing: "#2f6b3a",
    edge: "#1f2937",
    tail: "#10b981",
    beak: "#a39d74",
    cheek: "#3b3fd1",
    cere: MALE_CERE,
    isScalloped: true,
  },
  /* After a real one: no stripes on its head, and scallops on a pale wing. */
  {
    body: "#ecdf2c",
    face: "#fde047",
    wing: "#d3d867",
    farWing: "#a3aa78",
    edge: "#4d5522",
    tail: "#b4c83a",
    beak: "#a39d74",
    cheek: "#5661c9",
    cere: "#5661c9",
    isScalloped: true,
    isPlainHeaded: true,
  },
  {
    body: "#38bdf8",
    face: "#f8fafc",
    wing: "#334155",
    farWing: "#1e293b",
    edge: "#f8fafc",
    tail: "#60a5fa",
    beak: ORANGE_BEAK,
    cheek: "#7c3aed",
    cere: FEMALE_CERE,
  },
  {
    body: "#a78bfa",
    face: "#f8fafc",
    wing: "#ddd6fe",
    farWing: "#8b7fc7",
    edge: "#4c1d95",
    tail: "#60a5fa",
    beak: ORANGE_BEAK,
    cheek: "#7c3aed",
    cere: FEMALE_CERE,
    isScalloped: true,
  },
];

/* Its flying wings are drawn apart (`SideWing`), and have to match. */
export function budgieFeathersOf(marking: number) {
  return BUDGIE_FEATHERS[marking % BUDGIE_FEATHERS.length];
}

/* The stripes of its nape, sharp where they end in its face (0002), and the throat. */
const DARK_MARKS = (
  <g fill={INK}>
    <path d="M31.6 13.2 Q36 14 38 18 Q34.4 16.2 30.4 15.4 Z M29.4 17.8 Q33.6 19 35.6 23.4 Q32 21 28.7 20.4 Z M29 23 Q33 24.4 35.6 28.6 Q32.6 27 30.6 25.4 Z" />
    <circle cx="47" cy="31.4" r="1.3" />
    <circle cx="51" cy="30.6" r="1.3" />
  </g>
);

/*
 * All bird and from the side, like the sparrow (0002), but upright, with a long
 * tail. To fly it leaves its disc, leans forward and tucks in its legs; its
 * wings are `SideWing`.
 */
export const budgie: Picture = {
  looksTowards: "right",
  /* What is on its face. The rest of a look is in its feathers. */
  markings: BUDGIE_FEATHERS.map(({ body, cheek, isPlainHeaded }) => (
    <Fragment key={body}>
      {!isPlainHeaded && DARK_MARKS}
      <path
        d="M48 26.4 C45 25 40.6 24.8 38.4 26.4 C36.8 27.6 37.6 29.4 39.4 29.2 C39 31.4 41.8 32.6 43.4 30.6 C44.6 29 46.6 28.4 48 26.4 Z"
        fill={cheek}
      />
    </Fragment>
  )),
  draw: ({ marking, markingNumber, isFlyingAcross }, svg) => {
    const {
      body,
      face,
      wing,
      farWing,
      edge,
      tail,
      beak,
      cere,
      isScalloped,
      isPlainHeaded,
    } = budgieFeathersOf(markingNumber);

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
          {marking}
          <path
            d="M53.6 18.6 C59 17.6 62.4 21.6 59.4 27.8 C56.4 27.2 53.4 25 53.2 21.6 Z"
            fill={beak}
          />
          <path
            d={
              isPlainHeaded
                ? "M52 18.4 C52.6 16 55 15.2 57.2 16.2 C59.2 17.2 60 19.2 59.6 20.8 C57 21.8 52.6 21.6 52 18.4 Z"
                : "M51.8 17.8 C53 15.4 56.4 15.6 57.4 18.6 C56 20.4 53 20.4 51.8 17.8 Z"
            }
            fill={cere}
          />
          {!isFlyingAcross && (
            <>
              <path
                d="M20 36 C25 30.6 35 31.4 39 37.6 C38 46 30 52.6 18 54 C14.6 48.6 15.6 41 20 36 Z"
                fill={wing}
              />
              {isScalloped ? (
                <>
                  <path
                    d="M17.2 45.6 C20 49.6 24 50.6 28.2 50.4 C25.2 52.4 21.8 53.6 18 54 C16.4 51.4 16.4 48.4 17.2 45.6 Z"
                    fill={farWing}
                  />
                  <path
                    d="M32.6 35 Q31.8 37.7 34.6 37.4 Q33.7 40.1 36.6 39.8 M27.8 35.2 Q26.7 38.3 29.9 37.7 Q28.8 40.8 32.1 40.3 Q31 43.3 34.2 42.8 M23.6 37 Q22.3 40.5 25.9 39.8 Q24.6 43.2 28.3 42.6 Q26.9 46 30.6 45.4 M19.5 39.6 Q18.2 43.1 21.8 42.4 Q20.5 45.8 24.2 45.2 Q22.8 48.6 26.5 48"
                    fill="none"
                    stroke={edge}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <path
                  d="M20.6 40.4 Q28 35.4 36 40 Q28 38.6 20.6 40.4 Z M19 45.8 Q26 40.8 33.6 45 Q26 44 19 45.8 Z M18.6 50.8 Q24 46.4 29.4 49 Q24 49 18.6 50.8 Z"
                  fill={edge}
                />
              )}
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
