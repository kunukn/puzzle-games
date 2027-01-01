import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { ReactNode } from "react";
import type { Picture } from "./picture";

const GOOSE_NAPE = (
  <path
    d="M33 5.6 C39.5 7 42.4 12.4 41.5 19 C40.6 25.6 36.6 29.8 35.9 35 C32 31 31.8 24 33.4 18.5 C34.6 14 34.6 9.5 33 5.6 Z"
    fill="#c4ae97"
  />
);

/* Brings the beak and the body too, as the beak is behind the head. */
function GooseMarking({
  isHonking = false,
  children,
}: {
  isHonking?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      {isHonking ? (
        <>
          <path d="M20 20 L11 24.5 L20 27 Z" fill="#7f1d1d" />
          <path
            d="M19.5 14 C13 13.6 6 15.6 3.8 18.6 C3 21.4 7 22.4 12 21.8 C16 21.4 20 21.6 23 21 Z"
            fill="#fb923c"
          />
          <path
            d="M22 24 C17 24 12 25.6 8.4 27.4 C7 29.6 10 31 14 30.4 C18 29.8 22 28.4 24 25.6 Z"
            fill="#ea7317"
          />
        </>
      ) : (
        <path
          d="M19.5 16.5 C13 17 6 20 4.2 23.6 C3.2 26.6 7 28 12 27.6 C17 27.2 21.5 26 23 23 Z"
          fill="#fb923c"
        />
      )}
      <path
        d="M29.5 5 C38 5 42.5 11 41.5 19 C40.5 26.5 35.5 31 35.8 38 C36 42 39 43.5 43 43 C50 42 56.5 38 61.5 31.5 Q64 30 64 33 C64 51 53 62 35 62 C20 62 10.5 58 11.5 52 C12.2 48.5 16.5 47 18.5 43 C21.5 36.5 17 28 17 18 C17 10.5 22 5 29.5 5 Z"
        fill="var(--coat, #f8fafc)"
      />
      {children}
    </>
  );
}

/*
 * From the side, so its long neck shows and nobody takes it for the hen, who
 * is white too. The boat's side hides the wing, not the head.
 */
export const goose: Picture = {
  looksTowards: "left",
  // In this order two geese differ clearly: neighbours share no feature.
  markings: [
    <GooseMarking key="1" />,
    <GooseMarking key="2">{GOOSE_NAPE}</GooseMarking>,
    <GooseMarking key="3" isHonking />,
    <GooseMarking key="4">
      <path
        d="M41.3 20.2 C37.5 20.6 34 22 30.5 24.6 C34.5 25.4 38 25 40.1 24.2 Z M39.5 26 C36 26.2 32 27.6 28.5 30.2 C32.5 31 36 30.6 37.9 29.4 Z M37.4 30.8 C34 31.2 30.5 32.6 27 35.2 C31 36 34 35.8 36 34.6 Z"
        fill="#c4ae97"
      />
    </GooseMarking>,
    <GooseMarking key="5">
      <ellipse cx="29.5" cy="24" rx="4" ry="3.1" fill="#fda4af" />
    </GooseMarking>,
    <GooseMarking key="6" isHonking>
      {GOOSE_NAPE}
    </GooseMarking>,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#9d174d" {...svg}>
      {marking}
      <path
        d="M33 50 C41 47.5 50 46.5 58.5 41.5 C57 53 47 59 35.5 56.5 Q30.5 53 33 50 Z"
        fill="#cbb79f"
      />
      <g data-part="eyes">
        <circle cx="27" cy="16" r="3.2" fill={INK} />
      </g>
    </FaceDisc>
  ),
};
