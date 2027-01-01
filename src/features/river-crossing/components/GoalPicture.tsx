import { LOOKS } from "@/features/river-crossing/scenery";
import { cn } from "@/utils/cn";

const { grass, sand, waters, flag } = LOOKS.sunny;

/*
 * The goal's shore with its flag, as in the scene, but with a larger cloth. On
 * its grass, as the brown pole would hardly show on a dark card.
 */
export function GoalPicture({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("rounded-lg", className)}
    >
      <rect width="100" height="100" fill={waters[0]} />
      <rect width="100" height="84" fill={sand} />
      <rect width="100" height="75" fill={grass} />
      <path
        d="M30 70 V12"
        stroke="#78350f"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M33 11 L75 29 L33 47 Z" fill={flag} />
    </svg>
  );
}
