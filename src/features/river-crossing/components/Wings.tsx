import { cn } from "@/utils/cn";
import { use, type SVGProps } from "react";
import { BudgieMarkingContext } from "./budgieMarking";
import { budgieFeathersOf } from "./pictures/budgie";

/*
 * Spread behind the owl as it flies off (0002). Each wing is an element of its
 * own, as Safari leaves marks beside shapes that move inside a drawing.
 */
export function OwlWings() {
  return (
    <span aria-hidden data-testid="wings" className="absolute inset-0">
      <OwlWing className="absolute top-[6%] right-[72%] w-[78%] origin-[96%_54%] motion-safe:animate-wing-beat" />
      <span className="absolute inset-0 -scale-x-100">
        <OwlWing className="absolute top-[6%] right-[72%] w-[78%] origin-[96%_54%] motion-safe:animate-wing-beat" />
      </span>
    </span>
  );
}

/* The left one, from its tip to the shoulder. */
function OwlWing(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 50 40" {...props}>
      <path
        d="M49 14 C38 4 22 0 5 3 C1 4 1 8 4 10 C1 13 3 18 8 18 C7 23 11 27 17 26 C17 31 23 34 28 32 C33 38 43 39 49 34 Z"
        fill="#6b4423"
      />
      <path
        d="M49 14 C38 4 22 0 5 3 C1 4 1 8 4 10 C16 9 24 13 30 19 C36 24 43 26 49 26 Z"
        fill="#8b5e34"
      />
    </svg>
  );
}

type SideWingProps = {
  bird: "sparrow" | "budgie";
  /* A budgie's own, as its wings have its colour; the one in the game without it. */
  marking?: number;
  isFar?: boolean;
};

const SPARROW_FEATHERS = {
  wing: "#8a4b24",
  farWing: "#6b3a1c",
  edge: "#fde8c8",
};

/*
 * One wing of a bird seen from the side: the far one goes behind the bird
 * and the near one over it. Both turn around its shoulder.
 */
export function SideWing({ bird, marking, isFar = false }: SideWingProps) {
  const budgieMarking = use(BudgieMarkingContext);
  const { wing, farWing, edge } =
    bird === "budgie"
      ? budgieFeathersOf(marking ?? budgieMarking)
      : SPARROW_FEATHERS;

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      data-testid="wings"
      className={cn(
        "absolute top-[7%] w-[62%] origin-[90%_80%] overflow-visible motion-safe:animate-wing-beat",
        isFar ? "right-[34%]" : "right-[42%]",
      )}
    >
      <path
        d="M40 30 C38 18 26 5 9 1 C5 0 4 3 6 6 C2 7 3 11 6 13 C4 16 6 19 9 20 C9 24 12 27 16 27 C18 33 26 38 33 38 C38 38 41 35 40 30 Z"
        fill={isFar ? farWing : wing}
      />
      {!isFar && (
        <path
          d={
            bird === "budgie"
              ? "M36.6 21.6 Q31.9 21.1 33.5 25.5 Q28.8 25 30.4 29.4 M31.8 14.4 Q26.8 13.7 28.6 18.5 Q23.6 17.8 25.4 22.5 Q20.3 21.8 22.2 26.6 M24.1 10.2 Q19.2 9.4 21.1 14.1 Q16.1 13.3 17.9 17.9 Q13 17.2 14.9 21.9"
              : "M12 11 C21 15 29 21 34 30 M14 20 C20 22 26 26 30 32"
          }
          fill="none"
          stroke={edge}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
