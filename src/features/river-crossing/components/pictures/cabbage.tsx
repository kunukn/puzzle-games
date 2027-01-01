import { FaceDisc } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const CABBAGE_LEAF = "#22c55e";
const CABBAGE_FOLD = "#36d16f";
const CABBAGE_VEIN = "#f0fdf4";

/* What tells cabbages apart, high up, as the boat's side hides the rest. */
function CabbageMarking({
  hasFold = false,
  hasSideRibs = false,
}: {
  hasFold?: boolean;
  hasSideRibs?: boolean;
}) {
  return (
    <>
      {hasFold && (
        <path
          d="M35 6.2 C46 7.4 54.2 15 55 29.5 C45 27.5 36.5 19 35 6.2 Z"
          fill={CABBAGE_FOLD}
        />
      )}
      {hasSideRibs && (
        <path
          d="M4.9 29.6 C6.4 39.4 9.2 46 14.8 51.1 L13.2 52.9 C6.8 47.8 3.9 40.4 4.9 29.6 Z M59.1 29.6 C57.6 39.4 54.8 46 49.2 51.1 L50.8 52.9 C57.2 47.8 60.1 40.4 59.1 29.6 Z"
          fill="var(--coat, #86efac)"
        />
      )}
    </>
  );
}

/* On plum, as its greens would vanish on the corn's disc. */
export const cabbage: Picture = {
  markings: [
    <CabbageMarking key="plain" />,
    <CabbageMarking key="folded" hasFold />,
    <CabbageMarking key="ribbed" hasSideRibs />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#581c87" {...svg}>
      {/* A bit smaller than drawn, or it looks large beside the animals. */}
      <g transform="translate(32 32) scale(0.9) translate(-32 -32)">
        <path
          d="M33 61 C14 62 1 50 1 33 C1 27 4 24 8 26 C13 28 14 36 20 42 L33 50 Z"
          fill={CABBAGE_LEAF}
        />
        <path
          d="M31 61 C50 62 63 50 63 33 C63 27 60 24 56 26 C51 28 50 36 44 42 L31 50 Z"
          fill={CABBAGE_LEAF}
        />
        <path
          d="M32 58 C17 58 8 45 9 30 C10 14 20 6 32 6 C44 6 54 14 55 30 C56 45 47 58 32 58 Z"
          fill="var(--coat, #86efac)"
        />
        <path
          d="M29.8 58 L31.2 16 Q32 14 32.8 16 L34.2 58 Z"
          fill={CABBAGE_VEIN}
        />
        <path
          d="M31 53.3 C22.7 51.1 15.4 43.3 13.2 33 C16.4 42.7 23.3 48.9 31 50.7 Z M33 53.3 C41.3 51.1 48.6 43.3 50.8 33 C47.6 42.7 40.7 48.9 33 50.7 Z M31.3 42.2 C24.6 40.1 19.5 33.3 17.8 24.2 C20.5 32.7 25.4 37.9 31.3 39.8 Z M32.7 42.2 C39.4 40.1 44.5 33.3 46.2 24.2 C43.5 32.7 38.6 37.9 32.7 39.8 Z M31.6 30.2 C27.5 28 24.5 22.3 23.8 15.2 C25.5 21.7 28.5 26 31.6 27.8 Z M32.4 30.2 C36.5 28 39.5 22.3 40.2 15.2 C38.5 21.7 35.5 26 32.4 27.8 Z"
          fill={CABBAGE_VEIN}
        />
        {marking}
        <path
          d="M33 61 C22 61 13 55 9 46 C17 48 27 51 33 57 Z"
          fill="#1cb255"
        />
        <path
          d="M31 61 C42 61 51 55 55 46 C47 48 37 51 31 57 Z"
          fill="#1cb255"
        />
      </g>
    </FaceDisc>
  ),
};
