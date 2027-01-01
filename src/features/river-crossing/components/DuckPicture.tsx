import type { Fall } from "@/features/river-crossing/scenery";
import type { ReactNode } from "react";

/* The outline they share, so that each of them swims and dives alike. */
const BODY =
  "M3 20 Q12 23 22 19 Q34 15 43 21 Q50 27 46 35 Q41 44 28 44 Q9 44 3 20 Z";
const BREAST = "M35 18 L48.2 18 Q50 24 48.5 30 Q46 40 37 43 Q31 30 35 18 Z";
const HEAD =
  "M35 21 Q38 15 35.5 9.5 A8.6 8.6 0 1 1 51.5 11 Q48 15 48.5 23 Q42 27 35 21 Z";
const WING = "M9 22.5 Q20 15 32 20 Q35 26 27 30 Q16 31 9 22.5 Z";
const BEAK = "M51 5.8 Q53.5 8.8 59 9.6 Q60.5 12.4 56.5 13 Q52.5 13.2 50 12 Z";
const TAIL_CURL = "M7 20 Q2.5 13.5 8 12.5 Q11 12.8 10 15.5";

function Line({
  d,
  color,
  width,
}: {
  d: string;
  color: string;
  width: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

function Eye({ ring }: { ring?: string }) {
  return (
    <>
      {ring && <circle cx="45.5" cy="6.5" r="2.5" fill={ring} />}
      <circle cx="45.5" cy="6.5" r={ring ? 1.6 : 1.9} fill="#1f2937" />
    </>
  );
}

const DRAKE = (
  <>
    <path d={BODY} fill="#e2e0da" />
    <path d="M1.5 18 Q8 20 15 21.5 L14 36 Q5 30 1.5 18 Z" fill="#27272a" />
    <Line d={TAIL_CURL} color="#27272a" width={2} />
    <path d={WING} fill="#a39a8c" />
    <path d={BREAST} fill="#8a4424" />
    <path d={HEAD} fill="#15804d" />
    <Line d="M35.3 20.3 Q42 25.5 48.3 21.8" color="#ffffff" width={2.6} />
    <path d={BEAK} fill="#facc15" />
    <Eye ring="#ffffff" />
  </>
);

const FEMALE = (
  <>
    <path d={BODY} fill="#c08a55" />
    <path d={BREAST} fill="#c08a55" />
    <path d={WING} fill="#8a5a34" />
    <path d={HEAD} fill="#c99a66" />
    <path d="M36 3.4 A8.6 8.6 0 0 1 51 3 Q43 0.5 36 3.4 Z" fill="#7a4c2a" />
    <Line d="M39 29 q2 2 4 0 M32 34.5 q2 2 4 0" color="#8a5a34" width={1.6} />
    <path d={BEAK} fill="#ea7a1a" />
    <Eye />
  </>
);

const TUFTED = (
  <>
    <path d={BODY} fill="#27303f" />
    <path d={BREAST} fill="#27303f" />
    <path
      d="M9 27 Q20 21 35 25 Q37 34 31 44 L20 44 Q12 38 9 27 Z"
      fill="#f8fafc"
    />
    <Line d="M38 3 Q31 4 31 10.5" color="#27303f" width={3} />
    <path d={HEAD} fill="#27303f" />
    <path d={BEAK} fill="#dbe4ee" />
    <Eye ring="#fde047" />
  </>
);

const WHITE = (
  <>
    <path d={BODY} fill="#f8fafc" />
    <path d={BREAST} fill="#f8fafc" />
    <Line d={TAIL_CURL} color="#f8fafc" width={2} />
    <path d={HEAD} fill="#f8fafc" />
    <path d={WING} fill="#cbd5e1" />
    <path d={BEAK} fill="#f08a1c" />
    <Eye />
  </>
);

const DUCK_IN: Record<Fall, ReactNode> = {
  rain: TUFTED,
  storm: TUFTED,
  snow: WHITE,
  lightSnow: WHITE,
};

/*
 * Which duck comes by follows from the weather (0007). When it is dry, `shade`
 * picks one of the two mallards. For a `viewBox` of 60 wide, with the waterline
 * at 38.
 */
export function DuckPicture({ fall, shade }: { fall?: Fall; shade: number }) {
  if (fall) return DUCK_IN[fall];

  return shade < 0.5 ? DRAKE : FEMALE;
}
