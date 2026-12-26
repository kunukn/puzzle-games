import type { Visitor } from "@/features/river-crossing/scenery";
import { cells, type Geometry } from "./geometry";

type Props = { visitor: Visitor; geometry: Geometry };

/*
 * Someone who comes by now and then, for a few seconds. Drawn behind the
 * items, the boat and the sail button, and never tappable. Not shown with
 * reduced motion: they would just stand there.
 */
export function VisitorPicture({ visitor, geometry }: Props) {
  const { columns, goalEdge } = geometry;
  // As fast in a wide scene as in a narrow one.
  const animationDuration = `${columns * 5}s`;

  switch (visitor) {
    case "fish":
      return (
        <div
          aria-hidden
          className="absolute motion-reduce:hidden"
          style={{
            fontSize: cells(1),
            left: "0.3em",
            top: `${goalEdge + 1}em`,
          }}
        >
          <svg
            viewBox="0 0 40 24"
            className="h-[0.24em] w-[0.4em] animate-leap"
          >
            <path d="M10 12 L0 3 Q3 12 0 21 Z" fill="#c2410c" />
            <path d="M6 12 Q18 -3 39 12 Q18 27 6 12 Z" fill="#ea580c" />
            <path d="M18 9 Q23 12 18 16 L14 12 Z" fill="#c2410c" />
            <circle cx="31" cy="10.5" r="2" fill="#1f2937" />
          </svg>
          <svg
            viewBox="0 0 40 16"
            className="absolute top-[0.24em] left-[0.4em] h-[0.16em] w-[0.4em] animate-splash"
          >
            <ellipse
              cx="20"
              cy="8"
              rx="17"
              ry="5.5"
              fill="none"
              stroke="#f8fafc"
              strokeWidth="3"
            />
          </svg>
        </div>
      );
    case "duck":
      return (
        <div
          aria-hidden
          className="absolute left-0 animate-swim-past motion-reduce:hidden"
          style={{
            fontSize: cells(1),
            top: `${goalEdge + 0.75}em`,
            animationDuration,
          }}
        >
          <div className="relative h-[0.44em] w-[0.6em] animate-meander">
            {/* Ends at the waterline, which cuts off the belly as it dips. */}
            <svg viewBox="0 -6 60 44" className="size-full">
              <g className="origin-center animate-paddle transform-fill">
                <path
                  d="M2 22 Q14 27 24 22 Q31 21 31.5 18 A9.5 9.5 0 1 1 47 19 Q47 23 46 27 Q43 44 28 44 Q8 44 2 22 Z"
                  fill="#f8fafc"
                />
                <path d="M47 11 L56 15 L47 18 Z" fill="#ea580c" />
                <circle cx="41" cy="12" r="1.9" fill="#1f2937" />
                <path d="M13 26 Q24 22 31 27 Q25 34 13 26 Z" fill="#cbd5e1" />
              </g>
            </svg>
            <svg
              viewBox="0 0 60 10"
              className="absolute top-[0.38em] left-0 h-[0.1em] w-full"
            >
              <path
                d="M3 6 q6.5 -5 13 0 t13 0 t13 0 t13 0"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      );
    case "butterfly":
      return (
        <div
          aria-hidden
          className="absolute top-0 left-0 animate-flutter-by motion-reduce:hidden"
          style={{ fontSize: cells(1), animationDuration }}
        >
          <svg
            viewBox="0 0 32 28"
            className="h-[0.28em] w-[0.32em] rotate-12 animate-flap"
          >
            <path
              d="M16 14 Q6 -2 1 4 Q-1 13 16 14 Q31 13 31 4 Q26 -2 16 14 Z"
              fill="#7c3aed"
            />
            <path
              d="M16 14 Q3 15 6 23 Q12 28 16 14 Q20 28 26 23 Q29 15 16 14 Z"
              fill="#a78bfa"
            />
            <path
              d="M16 6 V22"
              stroke="#1f2937"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}
