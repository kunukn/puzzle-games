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
