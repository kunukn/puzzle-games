import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

export const mouse: Picture = {
  markings: [
    null,
    <path
      key="right-patch"
      d="M35 24 Q42 20 46.5 27 Q49.5 34 46.5 41 Q41 45 36.5 41 Q32.5 33 35 24 Z"
      fill="#d9aed2"
    />,
    <path
      key="left-patch"
      d="M29 24 Q22 20 17.5 27 Q14.5 34 17.5 41 Q23 45 27.5 41 Q31.5 33 29 24 Z"
      fill="#d9aed2"
    />,
    <path
      key="blaze"
      d="M32 18.6 C35.4 18.6 36.6 21 36 25 C35.4 30 33.6 35 32 38.6 C30.4 35 28.6 30 28 25 C27.4 21 28.6 18.6 32 18.6 Z"
      fill="#f3dcee"
    />,
    <path
      key="tuft"
      d="M25.4 19.4 Q24.6 12 20.8 9.4 Q27.4 9.6 29.8 13.6 Q30 8.4 33.4 5 Q34.2 9.4 35 13.4 Q38.2 9.8 43 10.4 Q38.8 13.6 38.6 19.4 Q35.8 22 34 26.4 Q32.4 22.4 30.4 25 Q28.6 21.4 25.4 19.4 Z"
      fill="#4a2f4e"
    />,
    <path
      key="both-patches"
      d="M35 24 Q42 20 46.5 27 Q49.5 34 46.5 41 Q41 45 36.5 41 Q32.5 33 35 24 Z M29 24 Q22 20 17.5 27 Q14.5 34 17.5 41 Q23 45 27.5 41 Q31.5 33 29 24 Z"
      fill="#d9aed2"
    />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#fce7f3" {...svg}>
      <circle cx="14" cy="19" r="14" fill="var(--coat, #86608a)" />
      <circle cx="50" cy="19" r="14" fill="var(--coat, #86608a)" />
      <circle cx="14" cy="19" r="8.5" fill="#f9a8d4" />
      <circle cx="50" cy="19" r="8.5" fill="#f9a8d4" />
      <path
        d="M32 17 C48 17 53 32 48 42 C44 51 37 57 32 57 C27 57 20 51 16 42 C11 32 16 17 32 17 Z"
        fill="var(--coat, #86608a)"
      />
      {marking}
      <ellipse cx="32" cy="49" rx="9" ry="7" fill="#fce7f3" />
      <g data-part="eyes">
        <circle cx="24" cy="35" r="4.8" fill="#fff" />
        <circle cx="40" cy="35" r="4.8" fill="#fff" />
        <circle cx="24" cy="35" r="3.2" fill={INK} />
        <circle cx="40" cy="35" r="3.2" fill={INK} />
      </g>
      <circle cx="32" cy="46" r="3.5" fill="#db2777" />
    </FaceDisc>
  ),
};
