import { CAST } from "@/features/river-crossing/engine/cast";
import {
  isHomeShore,
  itemsStartingAcross,
  LEVELS,
} from "@/features/river-crossing/engine/logic";
import { LOOKS } from "@/features/river-crossing/scenery";
import { ArrowRight } from "lucide-react";
import { FadedPicture } from "./HomeSpot";
import { ItemPicture } from "./ItemPicture";

const { grass, sand, waters } = LOOKS.sunny;

type Props = { level: number };

/*
 * What to do where the two sides trade places: one from each side, before and
 * after. Upright, unlike the other small scenes, so that it looks like the board.
 */
export function SwapPicture({ level }: Props) {
  const across = itemsStartingAcross(level);
  const here = [...LEVELS[level].items.keys()].find(
    (item) => !across.includes(item),
  );
  if (here === undefined || across.length === 0) return null;

  const pair = [here, across[0]];

  return (
    <div aria-hidden className="flex items-center justify-center gap-2">
      <TwoShores level={level} pair={pair} isSwapped={false} />
      <ArrowRight className="size-6 shrink-0 stroke-3 text-subtle rtl:-scale-x-100" />
      <TwoShores level={level} pair={pair} isSwapped />
    </div>
  );
}

type TwoShoresProps = Props & { pair: readonly number[]; isSwapped: boolean };

function TwoShores({ level, pair, isSwapped }: TwoShoresProps) {
  const { items } = LEVELS[level];

  return (
    // Like the game's scene, it never mirrors. 1em is one item.
    <div
      dir="ltr"
      className="flex flex-col overflow-hidden rounded-lg text-[2rem] leading-none"
      style={{ backgroundColor: waters[0] }}
    >
      {(["goal", "start"] as const).map((shore) => (
        <div
          key={shore}
          className="flex gap-1 px-2 py-1 first:mb-4 first:border-b-3 last:border-t-3"
          style={{ backgroundColor: grass, borderColor: sand }}
        >
          {pair.map((item) => {
            const kind = items[item];
            const isHome = isHomeShore(level, item, shore);
            const width = `${CAST[kind].seats}em`;

            return (
              <span key={item} className="h-[1em]" style={{ width }}>
                {isHome === isSwapped && (
                  <ItemPicture kind={kind} className="size-full" />
                )}
                {/* As on the board: only for who goes down. */}
                {isHome && !isSwapped && shore === "start" && (
                  <FadedPicture
                    kind={kind}
                    grass={grass}
                    className="size-full border-2"
                  />
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
