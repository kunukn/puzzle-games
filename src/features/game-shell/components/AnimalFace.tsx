import type { Animal } from "@/features/game-shell/animals";
import type { ReactNode, SVGProps } from "react";

/*
 * Flat, minimal animal faces on a 64×64 grid: plain fills, no outlines or
 * gradients, and the same dark dot eyes on every animal so they read as one
 * set. Drawn rather than emoji, which every platform renders differently.
 * Each sits on its own disc, so it looks the same on light and dark cards.
 *
 * None of them is also in a game: there an animal is a character with a part to
 * play (0002).
 */
export const INK = "#1f2937";

/*
 * The two dot eyes, level, `gap` apart around the centre line. They blink
 * inside an `alive` element (src/index.css), and are still anywhere else.
 */
export function Eyes({ y, gap = 16 }: { y: number; gap?: number }) {
  return (
    <g data-part="eyes">
      <circle cx={32 - gap / 2} cy={y} r="3.2" fill={INK} />
      <circle cx={32 + gap / 2} cy={y} r="3.2" fill={INK} />
    </g>
  );
}

/*
 * Contrast rule (WCAG non-text, 3:1): a pale disc, a mid-tone head, dark
 * features. White heads (panda, rabbit) flip it: a mid-tone disc. Every head
 * is ≥ 3:1 on its disc and every eye and nose ≥ 3:1 on what it sits on;
 * inner ears, cheeks and muzzles are decoration and exempt.
 */
const BACKDROPS: Record<Animal, string> = {
  penguin: "#e0f2fe",
  frog: "#dcfce7",
  bear: "#fef3c7",
  panda: "#059669",
  koala: "#fef2f2",
  octopus: "#ecfeff",
  rabbit: "#8b5cf6",
  turtle: "#fef9c3",
};

const FACES: Record<Animal, ReactNode> = {
  penguin: (
    <>
      <ellipse cx="32" cy="33" rx="26" ry="28" fill="#1e3a5f" />
      <circle cx="22.5" cy="31" r="11.5" fill="#f8fafc" />
      <circle cx="41.5" cy="31" r="11.5" fill="#f8fafc" />
      <ellipse cx="32" cy="43" rx="19" ry="14" fill="#f8fafc" />
      <Eyes y={31} gap={19} />
      <path
        d="M25 39 Q32 34.5 39 39 Q36.5 45 32 47.5 Q27.5 45 25 39 Z"
        fill="#ea580c"
      />
      <circle cx="18" cy="42" r="3" fill="#fbcfe8" />
      <circle cx="46" cy="42" r="3" fill="#fbcfe8" />
    </>
  ),
  frog: (
    <>
      <circle cx="19" cy="22" r="10" fill="#16a34a" />
      <circle cx="45" cy="22" r="10" fill="#16a34a" />
      <ellipse cx="32" cy="38" rx="27" ry="18" fill="#16a34a" />
      <circle cx="19" cy="21" r="6" fill="#fff" />
      <circle cx="45" cy="21" r="6" fill="#fff" />
      <circle cx="19" cy="21" r="3.2" fill={INK} />
      <circle cx="45" cy="21" r="3.2" fill={INK} />
      <path
        d="M20 40 Q32 49 44 40"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="13" cy="41" r="3" fill="#86efac" />
      <circle cx="51" cy="41" r="3" fill="#86efac" />
    </>
  ),
  bear: (
    <>
      <circle cx="15" cy="17" r="9" fill="#b06a2c" />
      <circle cx="49" cy="17" r="9" fill="#b06a2c" />
      <circle cx="15" cy="17" r="4.5" fill="#e8b98a" />
      <circle cx="49" cy="17" r="4.5" fill="#e8b98a" />
      <circle cx="32" cy="36" r="23" fill="#b06a2c" />
      <ellipse cx="32" cy="45" rx="11" ry="9" fill="#e8b98a" />
      <Eyes y={32} />
      <ellipse cx="32" cy="41" rx="4.5" ry="3.2" fill={INK} />
    </>
  ),
  panda: (
    <>
      <circle cx="15" cy="15" r="8.5" fill={INK} />
      <circle cx="49" cy="15" r="8.5" fill={INK} />
      <circle cx="32" cy="36" r="23" fill="#f8fafc" />
      <ellipse
        cx="23"
        cy="34"
        rx="6"
        ry="8.5"
        fill={INK}
        transform="rotate(35 23 34)"
      />
      <ellipse
        cx="41"
        cy="34"
        rx="6"
        ry="8.5"
        fill={INK}
        transform="rotate(-35 41 34)"
      />
      <circle cx="24" cy="33" r="2.2" fill="#fff" />
      <circle cx="40" cy="33" r="2.2" fill="#fff" />
      <ellipse cx="32" cy="45" rx="3.8" ry="2.8" fill={INK} />
    </>
  ),
  koala: (
    <>
      <circle cx="12" cy="22" r="12" fill="#788391" />
      <circle cx="52" cy="22" r="12" fill="#788391" />
      <circle cx="12.5" cy="23" r="7" fill="#fbcfe8" />
      <circle cx="51.5" cy="23" r="7" fill="#fbcfe8" />
      <ellipse cx="32" cy="36" rx="23" ry="22" fill="#788391" />
      <Eyes y={33} gap={25} />
      <ellipse cx="32" cy="38" rx="5.5" ry="8" fill={INK} />
      <path
        d="M27 50.5 Q32 54 37 50.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  ),
  octopus: (
    <>
      <path
        d="M17 38 Q17 52 5 48 M26 44 Q26 59 15 60 M38 44 Q38 59 49 60 M47 38 Q47 52 59 48"
        fill="none"
        stroke="#e0408a"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M32 3 C46 3 55 13 55 25 C55 35 50 40 49 47 H15 C14 40 9 35 9 25 C9 13 18 3 32 3 Z"
        fill="#e0408a"
      />
      <Eyes y={28} gap={18} />
      <path
        d="M27.5 35.5 Q32 39.5 36.5 35.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="33.5" r="2.8" fill="#fbcfe8" />
      <circle cx="47.5" cy="33.5" r="2.8" fill="#fbcfe8" />
    </>
  ),
  rabbit: (
    <>
      <ellipse cx="22" cy="17" rx="6.5" ry="16" fill="#f8fafc" />
      <ellipse cx="42" cy="17" rx="6.5" ry="16" fill="#f8fafc" />
      <ellipse cx="22" cy="18" rx="3" ry="11" fill="#f9a8d4" />
      <ellipse cx="42" cy="18" rx="3" ry="11" fill="#f9a8d4" />
      <circle cx="32" cy="41" r="19" fill="#f8fafc" />
      <Eyes y={38} gap={14} />
      <ellipse cx="32" cy="45" rx="3" ry="2.3" fill="#db2777" />
      <circle cx="21" cy="46" r="3" fill="#fbcfe8" />
      <circle cx="43" cy="46" r="3" fill="#fbcfe8" />
    </>
  ),
  turtle: (
    <>
      <path
        d="M9 41 C2 42 0 49 4 53 C9 55 15 52 17 47 Z M55 41 C62 42 64 49 60 53 C55 55 49 52 47 47 Z"
        fill="#4d7c0f"
      />
      <path
        d="M6 42 C6 18 17 5 32 5 C47 5 58 18 58 42 Q58 47 53 47 H11 Q6 47 6 42 Z"
        fill="#134e4a"
      />
      <path
        d="M24 11 H40 L44 19 L38 25 H26 L20 19 Z M17 22 L22.5 28 L19 38 H10 Q10.5 29 17 22 Z M47 22 L41.5 28 L45 38 H54 Q53.5 29 47 22 Z"
        fill="#2dd4bf"
      />
      <ellipse cx="32" cy="42" rx="17" ry="16.5" fill="#a3e635" />
      <Eyes y={39} gap={16} />
      <path
        d="M25 47.5 Q32 53 39 47.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="21" cy="46" r="2.6" fill="#fda4af" />
      <circle cx="43" cy="46" r="2.6" fill="#fda4af" />
    </>
  ),
};

type FaceDiscProps = SVGProps<SVGSVGElement> & {
  backdrop: string;
  /* A thing rather than an animal or a plant: never moves its "head". */
  isLifeless?: boolean;
  /* Drawn to the full 64×64 square. */
  children: ReactNode;
};

/* The round backdrop with a picture on it, shared by every animal and item. */
export function FaceDisc({
  backdrop,
  isLifeless = false,
  children,
  ...props
}: FaceDiscProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <circle data-part="disc" cx="32" cy="32" r="32" fill={backdrop} />
      {/*
       * Faces are drawn to the full 64×64 square, so ear tips reach 32.6 from
       * the centre: past the disc. At 80% they stay ~6 inside its edge.
       */}
      <g transform="translate(32 32) scale(0.8) translate(-32 -32)">
        <g data-part={isLifeless ? undefined : "head"}>{children}</g>
      </g>
    </svg>
  );
}

type Props = SVGProps<SVGSVGElement> & { animal: Animal };

/* Decorative: wherever it is used, the animal's name sits beside it as text. */
export function AnimalFace({ animal, ...props }: Props) {
  return (
    <FaceDisc backdrop={BACKDROPS[animal]} {...props}>
      {FACES[animal]}
    </FaceDisc>
  );
}
