import { paths, type AppPath } from "@/app/paths";
import { FindMistakesPicture } from "@/features/find-mistakes/components/FindMistakesPicture";
import { RiverCrossingPicture } from "@/features/river-crossing/components/RiverCrossingPicture";
import { TreasureDigPicture } from "@/features/treasure-dig/components/TreasureDigPicture";
import type { ComponentType, SVGProps } from "react";

/* Key under `games.<key>` in the locale files. */
export type GameKey = "treasureDig" | "findMistakes" | "riverCrossing";

/* How finished a game is. A finished game has no stage. */
export type GameStage = "alpha" | "beta";

export type Game = {
  key: GameKey;
  path: AppPath;
  Picture: ComponentType<SVGProps<SVGSVGElement>>;
  /* Has a card on the landing page. Unlisted games still open by address. */
  isListed: boolean;
  stage?: GameStage;
};

/*
 * Every built game, in the landing page's display order. A game is listed once
 * it is polished enough to share.
 */
export const GAMES: readonly Game[] = [
  {
    key: "riverCrossing",
    path: paths.riverCrossing,
    Picture: RiverCrossingPicture,
    isListed: true,
  },
  {
    key: "findMistakes",
    path: paths.findMistakes,
    Picture: FindMistakesPicture,
    isListed: false,
    stage: "alpha",
  },
  {
    key: "treasureDig",
    path: paths.treasureDig,
    Picture: TreasureDigPicture,
    isListed: false,
    stage: "alpha",
  },
];

export function getGameStage(key: GameKey) {
  return GAMES.find((game) => game.key === key)?.stage;
}
