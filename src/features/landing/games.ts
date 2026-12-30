import { isLocalhost } from "@/app/isLocalhost";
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
  stage?: GameStage;
};

/* Every built game, in the landing page's display order. */
export const GAMES: readonly Game[] = [
  {
    key: "riverCrossing",
    path: paths.riverCrossing,
    Picture: RiverCrossingPicture,
  },
  {
    key: "treasureDig",
    path: paths.treasureDig,
    Picture: TreasureDigPicture,
    stage: "alpha",
  },
  {
    key: "findMistakes",
    path: paths.findMistakes,
    Picture: FindMistakesPicture,
    stage: "alpha",
  },
];

/*
 * The games with a card on the landing page. An alpha game has one only on
 * localhost; elsewhere it opens by its address.
 */
export function getListedGames() {
  return GAMES.filter((game) => isLocalhost || game.stage !== "alpha");
}

export function getGameStage(key: GameKey) {
  return GAMES.find((game) => game.key === key)?.stage;
}
