import { Eyes, FaceDisc } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

function HenCheeks({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <circle cx="16.8" cy="37" r="3.8" />
      <circle cx="47.2" cy="37" r="3.8" />
    </g>
  );
}

export const hen: Picture = {
  markings: [
    null,
    <HenCheeks key="pink" fill="#fda4af" />,
    <HenCheeks key="purple" fill="#e0a3e8" />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#0369a1" {...svg}>
      <g fill="#ef4444">
        <circle cx="23" cy="11" r="6" />
        <circle cx="32" cy="8" r="7" />
        <circle cx="41" cy="11" r="6" />
      </g>
      <path
        d="M32 10 C47 10 52 24 54 38 C56 52 46 59 32 59 C18 59 8 52 10 38 C12 24 17 10 32 10 Z"
        fill="var(--coat, #f8fafc)"
      />
      {marking}
      <Eyes y={28} gap={20} />
      <path
        d="M32 32 C36 32 39.5 33.4 40.6 35 Q41.6 36.6 40.2 38.2 L34.2 44.4 Q32 46.4 29.8 44.4 L23.8 38.2 Q22.4 36.6 23.4 35 C24.5 33.4 28 32 32 32 Z"
        fill="#ea580c"
      />
    </FaceDisc>
  ),
};
