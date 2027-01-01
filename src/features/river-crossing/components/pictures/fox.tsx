import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

const FOX_MOUTHS = {
  smile: (
    <path
      d="M27.5 50.7 Q29.8 53.2 32 51 Q34.2 53.2 36.5 50.7 M32 48.5 V51"
      fill="none"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  open: (
    <path
      d="M26.6 49.8 Q32 52 37.4 49.8 Q36.2 54.1 32 54.1 Q27.8 54.1 26.6 49.8 Z"
      fill={INK}
    />
  ),
  crooked: (
    <path
      d="M27.4 51.6 Q32.6 54.2 37 50"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
};

/* What tells foxes apart: the mouth, and a white blaze above the nose. */
function FoxMarking({
  mouth,
  hasBlaze = false,
}: {
  mouth: keyof typeof FOX_MOUTHS;
  hasBlaze?: boolean;
}) {
  return (
    <>
      {hasBlaze && (
        <path
          d="M32 27 Q34.6 34 39.5 41.5 Q36.5 45.5 32 45.5 Q27.5 45.5 24.5 41.5 Q29.4 34 32 27 Z"
          fill="#fff7ed"
        />
      )}
      {FOX_MOUTHS[mouth]}
    </>
  );
}

/* The marking brings the mouth, so it lies on the white cheeks. */
export const fox: Picture = {
  markings: [
    <FoxMarking key="1" mouth="smile" />,
    <FoxMarking key="2" mouth="open" hasBlaze />,
    <FoxMarking key="3" mouth="crooked" />,
    <FoxMarking key="4" mouth="smile" hasBlaze />,
    <FoxMarking key="5" mouth="open" />,
    <FoxMarking key="6" mouth="crooked" hasBlaze />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#ffedd5" {...svg}>
      <path
        d="M32 18 Q36 18 39.5 19.5 C43 13 47.5 8.5 51.8 5.8 Q54.6 4.4 55 7.6 C56 14 55.8 21 54.8 26 C56 30 58.5 33.5 61 37 C55 46 45 54 36 58 Q32 59.6 28 58 C19 54 9 46 3 37 C5.5 33.5 8 30 9.2 26 C8.2 21 8 14 9 7.6 Q9.4 4.4 12.2 5.8 C16.5 8.5 21 13 24.5 19.5 Q28 18 32 18 Z"
        fill="var(--coat, #ea580c)"
      />
      <path
        d="M12.6 11.5 Q18 15.5 21 21.5 Q15.5 23 12.4 26.5 Q11.4 18 12.6 11.5 Z"
        fill="#7c2d12"
      />
      <path
        d="M51.4 11.5 Q46 15.5 43 21.5 Q48.5 23 51.6 26.5 Q52.6 18 51.4 11.5 Z"
        fill="#7c2d12"
      />
      {/* Stops short of the head's edge: white on the pale disc has no contrast. */}
      <path
        d="M55.5 38.5 C49 36.5 43 37.5 39.5 41.5 Q36.5 45 32 45 Q27.5 45 24.5 41.5 C21 37.5 15 36.5 8.5 38.5 C13.5 45 21.5 51.6 29 55.2 Q32 56.4 35 55.2 C42.5 51.6 50.5 45 55.5 38.5 Z"
        fill="#fff7ed"
      />
      {marking}
      <Eyes y={32} gap={20} />
      <ellipse cx="32" cy="45.5" rx="4.2" ry="3.3" fill={INK} />
    </FaceDisc>
  ),
};
