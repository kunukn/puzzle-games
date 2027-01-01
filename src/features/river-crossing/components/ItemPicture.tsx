import type { ItemKind } from "@/features/river-crossing/engine/cast";
import type { SVGProps } from "react";
import { coatStyle, ITEM_COATS } from "./coats";
import { budgie } from "./pictures/budgie";
import { cabbage } from "./pictures/cabbage";
import { cat } from "./pictures/cat";
import { cheese } from "./pictures/cheese";
import { chick } from "./pictures/chick";
import { corn } from "./pictures/corn";
import { cow } from "./pictures/cow";
import { dog } from "./pictures/dog";
import { donkey } from "./pictures/donkey";
import { elephant } from "./pictures/elephant";
import { fox } from "./pictures/fox";
import { goat } from "./pictures/goat";
import { goose } from "./pictures/goose";
import { hen } from "./pictures/hen";
import { kangaroo } from "./pictures/kangaroo";
import { lion } from "./pictures/lion";
import { mouse } from "./pictures/mouse";
import { owl } from "./pictures/owl";
import type { Facts, Picture } from "./pictures/picture";
import { raccoon } from "./pictures/raccoon";
import { rooster } from "./pictures/rooster";
import { sheep } from "./pictures/sheep";
import { skunk } from "./pictures/skunk";
import { sparrow } from "./pictures/sparrow";
import { wolf } from "./pictures/wolf";

const PICTURES: Record<ItemKind, Picture> = {
  wolf,
  sheep,
  goat,
  corn,
  cabbage,
  fox,
  hen,
  dog,
  cat,
  mouse,
  cheese,
  cow,
  chick,
  skunk,
  goose,
  rooster,
  elephant,
  owl,
  lion,
  sparrow,
  donkey,
  raccoon,
  kangaroo,
  budgie,
};

/* Which way it looks if it is drawn from the side; the rest face the front. */
export function looksTowards(kind: ItemKind): Picture["looksTowards"] {
  return PICTURES[kind].looksTowards;
}

/* How many of a kind can stand together without two alike. */
export function markingCountOf(kind: ItemKind): number {
  return PICTURES[kind].markings.length;
}

type Props = SVGProps<SVGSVGElement> &
  Facts & {
    kind: ItemKind;
    /* Where in its coat's interval, 0 to 1; the usual colour without it. */
    shade?: number;
    /* Which of its markings, counting on from the last to the first again. */
    marking?: number;
  };

/* Decorative: the item's name is given as text beside it, or as a label. */
export function ItemPicture({
  kind,
  shade,
  marking = 0,
  isRiding,
  isCalmed,
  isWatched,
  isTempted,
  isFlyingAcross,
  lossRole,
  outfit,
  ...props
}: Props) {
  const { markings, draw } = PICTURES[kind];

  return draw(
    {
      marking: markings[marking % markings.length],
      markingNumber: marking,
      isRiding,
      isCalmed,
      isWatched,
      isTempted,
      isFlyingAcross,
      lossRole,
      outfit,
    },
    { style: coatStyle(ITEM_COATS[kind], shade), ...props },
  );
}
