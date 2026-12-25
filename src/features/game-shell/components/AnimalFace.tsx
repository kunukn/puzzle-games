import type { Animal } from "@/features/game-shell/animals";
import type { ReactNode, SVGProps } from "react";

/*
 * Flat, minimal animal faces on a 64×64 grid: plain fills, no outlines or
 * gradients, and the same dark dot eyes on every animal so they read as one
 * set. Drawn rather than emoji, which every platform renders differently.
 * Each sits on its own disc, so it looks the same on light and dark cards.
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
  fox: "#ffedd5",
  frog: "#dcfce7",
  bear: "#fef3c7",
  panda: "#059669",
  cat: "#e0e7ff",
  dog: "#fff1f2",
  rabbit: "#8b5cf6",
  lion: "#fef9c3",
};

const FACES: Record<Animal, ReactNode> = {
  fox: (
    <>
      <path d="M9 9 L29 19 L13 33 Z" fill="#ea580c" />
      <path d="M55 9 L35 19 L51 33 Z" fill="#ea580c" />
      <path d="M13 15 L24 21 L16 28 Z" fill="#7c2d12" />
      <path d="M51 15 L40 21 L48 28 Z" fill="#7c2d12" />
      <path d="M7 27 Q32 10 57 27 Q52 46 32 57 Q12 46 7 27 Z" fill="#ea580c" />
      <path
        d="M13 36 Q32 29 51 36 Q44 50 32 57 Q20 50 13 36 Z"
        fill="#fff7ed"
      />
      <Eyes y={31} />
      <circle cx="32" cy="47" r="3.5" fill={INK} />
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
  cat: (
    <>
      <path d="M9 30 L13 6 L29 18 Z" fill="#6b7280" />
      <path d="M55 30 L51 6 L35 18 Z" fill="#6b7280" />
      <path d="M14 22 L16 12 L23 18 Z" fill="#f9a8d4" />
      <path d="M50 22 L48 12 L41 18 Z" fill="#f9a8d4" />
      <ellipse cx="32" cy="38" rx="23" ry="19" fill="#6b7280" />
      <Eyes y={35} />
      <path d="M28.5 42 L35.5 42 L32 46 Z" fill="#fbcfe8" />
      <g stroke={INK} strokeWidth="1.6" strokeLinecap="round">
        <path d="M7 41 L20 43" />
        <path d="M8 48 L20 46" />
        <path d="M57 41 L44 43" />
        <path d="M56 48 L44 46" />
      </g>
    </>
  ),
  dog: (
    <>
      <ellipse
        cx="12"
        cy="31"
        rx="8"
        ry="16"
        fill="#78350f"
        transform="rotate(18 12 31)"
      />
      <ellipse
        cx="52"
        cy="31"
        rx="8"
        ry="16"
        fill="#78350f"
        transform="rotate(-18 52 31)"
      />
      <ellipse cx="32" cy="35" rx="20" ry="22" fill="#b7791f" />
      <circle cx="40" cy="30" r="7" fill="#fef3c7" />
      <ellipse cx="32" cy="47" rx="11" ry="8" fill="#fef3c7" />
      <Eyes y={31} />
      <ellipse cx="32" cy="43" rx="4.5" ry="3.5" fill={INK} />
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
  lion: (
    <>
      <circle cx="32" cy="34" r="28" fill="#c2410c" />
      <circle cx="17" cy="19" r="5.5" fill="#fbbf24" />
      <circle cx="47" cy="19" r="5.5" fill="#fbbf24" />
      <circle cx="32" cy="36" r="18" fill="#fbbf24" />
      <ellipse cx="32" cy="45" rx="8.5" ry="6" fill="#fef3c7" />
      <Eyes y={33} gap={14} />
      <path d="M28.5 40 L35.5 40 L32 44 Z" fill={INK} />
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
      <circle cx="32" cy="32" r="32" fill={backdrop} />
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
