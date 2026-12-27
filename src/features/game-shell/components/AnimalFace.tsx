import type { Animal } from "@/features/game-shell/animals";
import type { ReactNode, SVGProps } from "react";

/*
 * Flat, minimal animal faces on a 64×64 grid: plain fills, no outlines or
 * gradients, and the same dark dot eyes on every animal so they read as one
 * set. Drawn rather than emoji, which every platform renders differently.
 * Each sits on its own disc, so it looks the same on light and dark cards.
 * Pointed ears are part of the head's outline: as shapes of their own they
 * look stuck on.
 *
 * `--coat` recolours a fox's or a cat's fur; River Crossing sets it.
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
export const BACKDROPS: Record<Animal, string> = {
  fox: "#ffedd5",
  frog: "#dcfce7",
  bear: "#fef3c7",
  panda: "#059669",
  cat: "#e0e7ff",
  dog: "#fff1f2",
  rabbit: "#8b5cf6",
  lion: "#fef9c3",
};

export const CAT_STRIPES = (
  <g stroke="#4b5563" strokeWidth="3" strokeLinecap="round">
    <path d="M32 20 V26.5" />
    <path d="M26.2 21 L27.2 25" />
    <path d="M37.8 21 L36.8 25" />
  </g>
);

/* The marking lies on the fur, under the muzzle and the eyes. */
export function CatDrawing({ marking }: { marking: ReactNode }) {
  return (
    <>
      <path
        d="M32 17.5 Q35.5 17.5 38.5 18 C42 12.5 46 9 50.2 6.8 Q53 5.6 53.6 8.6 C54.8 15 54.4 21 54.6 25 C54.8 29 57.5 33 56.6 39 C54.5 51 44 57 32 57 C20 57 9.5 51 7.4 39 C6.5 33 9.2 29 9.4 25 C9.6 21 9.2 15 10.4 8.6 Q11 5.6 13.8 6.8 C18 9 22 12.5 25.5 18 Q28.5 17.5 32 17.5 Z"
        fill="var(--coat, #6b7280)"
      />
      <path
        d="M13.6 12 Q18.5 15 21.5 20 Q16 21.5 12.9 25.5 Q12.4 18 13.6 12 Z"
        fill="#f9a8d4"
      />
      <path
        d="M50.4 12 Q45.5 15 42.5 20 Q48 21.5 51.1 25.5 Q51.6 18 50.4 12 Z"
        fill="#f9a8d4"
      />
      {marking}
      <path
        d="M32 40 C36 38 44 41 43 47 C42 52 36 53.5 32 53.5 C28 53.5 22 52 21 47 C20 41 28 38 32 40 Z"
        fill="#f3f4f6"
      />
      <Eyes y={33} gap={20} />
      <path
        d="M29.2 41 H34.8 Q36.4 41 35.4 42.4 L33 45 Q32 46 31 45 L28.6 42.4 Q27.6 41 29.2 41 Z"
        fill="#db2777"
      />
      <g fill="none" stroke={INK} strokeLinecap="round">
        <path
          d="M27 47.5 Q29.5 50.5 32 47.8 Q34.5 50.5 37 47.5 M32 45 V47.8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M17 43.5 Q10 41 3 42 M17.5 47.5 Q11 47.5 5 50 M47 43.5 Q54 41 61 42 M46.5 47.5 Q53 47.5 59 50"
          strokeWidth="1.6"
        />
      </g>
    </>
  );
}

export const FOX_SMILE = (
  <path
    d="M27.5 50.7 Q29.8 53.2 32 51 Q34.2 53.2 36.5 50.7 M32 48.5 V51"
    fill="none"
    stroke={INK}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/* The marking brings the mouth, so it lies on the white cheeks. */
export function FoxDrawing({ marking }: { marking: ReactNode }) {
  return (
    <>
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
    </>
  );
}

const FACES: Record<Animal, ReactNode> = {
  fox: <FoxDrawing marking={FOX_SMILE} />,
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
  cat: <CatDrawing marking={CAT_STRIPES} />,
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
