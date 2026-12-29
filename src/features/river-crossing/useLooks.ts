import { cryptoRandomInt } from "@/features/game-shell/random";
import { useState } from "react";
import {
  drawCoats,
  drawOtherScenery,
  drawScenery,
  type Looks,
  type Scenery,
} from "./scenery";

function drawLooks(level: number, previous: Scenery | null): Looks {
  return {
    scenery: drawScenery(level, previous, cryptoRandomInt),
    coats: drawCoats(level, cryptoRandomInt),
  };
}

/*
 * How the game in play looks (0007). The machine knows nothing of it, as no
 * rule depends on it. Drawn when a level opens and kept on a restart.
 */
export function useLooks(level: number, saved?: Looks) {
  const [drawn, setDrawn] = useState(() => ({
    level,
    looks: saved ?? drawLooks(level, null),
  }));
  let { looks } = drawn;
  // While rendering, so that a level never shows in the last one's looks.
  if (drawn.level !== level) {
    looks = drawLooks(level, looks.scenery);
    setDrawn({ level, looks });
  }

  /* Another weather. Nobody changes their looks in the middle of a puzzle. */
  function changeWeather() {
    setDrawn(({ level, looks }) => ({
      level,
      looks: {
        ...looks,
        scenery: drawOtherScenery(looks.scenery, cryptoRandomInt),
      },
    }));
  }

  return { looks, changeWeather };
}
