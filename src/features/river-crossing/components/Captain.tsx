import { Eyes, INK } from "@/features/game-shell/components/AnimalFace";
import type { ReactNode, SVGProps } from "react";
import { coatStyle, type Coat } from "./coats";

/* What the captain wears: light in dry weather, a raincoat, or a warm jacket. */
export type Outfit = "light" | "rain" | "snow";

const SHOULDERS =
  "M13.35 58 Q16 49 26 49 H38 Q48 49 50.65 58 A32 32 0 0 1 13.35 58 Z";

/*
 * `back` is behind the face and `front` over it. A hood or fur frames the face,
 * as skin on the usual blue is under 3:1 (0002); without one the disc is darker.
 */
const OUTFITS: Record<
  Outfit,
  {
    backdrop: string;
    /* The hat's band, the raincoat or the jacket, which the boat's side hides. */
    coat: Coat;
    body: ReactNode;
    back: ReactNode;
    front: ReactNode;
  }
> = {
  light: {
    backdrop: "#172554",
    coat: ["#dc2626", "#be185d"],
    body: (
      <>
        <path d={SHOULDERS} fill="#f8fafc" />
        <path
          d="M16.6 53.5 H47.4 M16.2 58.5 H47.8"
          stroke="#0284c7"
          strokeWidth="2.2"
        />
      </>
    ),
    // Ears, as there is no hood.
    back: (
      <g fill="#b8703f">
        <circle cx="17.5" cy="34" r="3.8" />
        <circle cx="46.5" cy="34" r="3.8" />
      </g>
    ),
    front: (
      <>
        {/* The brim's shaded underside, then the crown, its band and the brim. */}
        <path d="M11 25 Q32 31.5 53 25 L48 20 H16 Z" fill="#d9a03f" />
        <path d="M18 21 C18 9 22 4 32 4 C42 4 46 9 46 21 Z" fill="#fde68a" />
        <path
          d="M22 11 Q32 14 42 11"
          fill="none"
          stroke="#eab84e"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M18 14.8 Q32 18.8 46 14.8 L46.4 22 H17.6 Z"
          fill="var(--coat, #dc2626)"
        />
        <path
          d="M5 25.5 C8 21 13 19.3 17.6 19.3 Q32 23 46.4 19.3 C51 19.3 56 21 59 25.5 C60 27.5 57.5 28 55 27 C47 24.6 40 25.2 32 25.2 C24 25.2 17 24.6 9 27 C6.5 28 4 27.5 5 25.5 Z"
          fill="#fde68a"
        />
      </>
    ),
  },
  rain: {
    backdrop: "#1e40af",
    coat: ["#fde047", "#fbb924"],
    body: <path d={SHOULDERS} fill="var(--coat, #facc15)" />,
    back: <ellipse cx="32" cy="31" rx="21" ry="19" fill="#eab308" />,
    front: (
      <>
        <path d="M15 20 Q16 3 32 3 Q48 3 49 20 Z" fill="var(--coat, #facc15)" />
        <path
          d="M7 25 Q12 17 32 17 Q52 17 57 25 Q46 23 32 23 Q18 23 7 25 Z"
          fill="#fde047"
        />
      </>
    ),
  },
  snow: {
    backdrop: "#1e40af",
    coat: ["#f87171", "#fb9a5b"],
    body: <path d={SHOULDERS} fill="var(--coat, #f87171)" />,
    // The hat's fur, around the ears.
    back: <ellipse cx="32" cy="33" rx="20" ry="18" fill="#f8fafc" />,
    front: (
      <>
        <path d="M16 23 Q16 7 32 7 Q48 7 48 23 Z" fill="#5eead4" />
        <rect x="14" y="19" width="36" height="7" rx="3.5" fill="#f8fafc" />
        <circle cx="32" cy="6.5" r="5" fill="#f8fafc" />
        <path d="M18 45 Q32 52 46 45 L47 51 Q32 58 17 51 Z" fill="#5eead4" />
      </>
    ),
  },
};

/*
 * Who sails the boat: a person, because children took a bear for one more
 * animal that eats the others (0002). Every hat hides the hair, so it can be
 * anyone. The boat's side covers the lowest 30%, so the smile sits high.
 */
export function Captain({
  outfit = "light",
  shade,
  ...props
}: SVGProps<SVGSVGElement> & { outfit?: Outfit; shade?: number }) {
  const { backdrop, coat, body, back, front } = OUTFITS[outfit];

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      style={coatStyle(coat, shade)}
      {...props}
    >
      <circle cx="32" cy="32" r="32" fill={backdrop} />
      {body}
      <g data-part="head">
        {back}
        <circle cx="32" cy="33" r="14.5" fill="#b8703f" />
        {front}
        <Eyes y={32} gap={13} />
        <path
          d="M26.5 38.5 Q32 43.5 37.5 38.5"
          fill="none"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
