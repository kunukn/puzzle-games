import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS } from "./engine/levels";
import {
  playedMsOf,
  type GameInProgress,
  type RiverCrossingContext,
} from "./engine/machine";
import { LOOKS, type Looks } from "./scenery";

type SavedGameStore = {
  /* By level id, since levels can be reordered. */
  saved: { levelId: string; game: GameInProgress & Looks } | null;
};

/*
 * The one game being played, so that a reload or a closed browser costs
 * nothing (0009). Apart from the progress: a broken game can't cost any stars.
 */
export const useSavedGame = create<SavedGameStore>()(
  persist((): SavedGameStore => ({ saved: null }), {
    name: "puzzle:river-crossing-game",
    version: 3,
    migrate: (state) => withoutReturns(state as OldStore),
  }),
);

/* Until version 3 a game had a count of who was brought back for each trip. */
type OldStore = {
  saved:
    | (NonNullable<SavedGameStore["saved"]> & { game: { returns: number[] } })
    | null;
};

function withoutReturns({ saved }: OldStore): SavedGameStore {
  if (!saved) return { saved };

  const { returns, ...game } = saved.game;
  const broughtBack = returns.reduce((sum, count) => sum + count, 0);

  return { saved: { ...saved, game: { ...game, broughtBack, loads: null } } };
}

export function saveGame(context: RiverCrossingContext, looks: Looks) {
  const {
    level,
    lineUp,
    aboard,
    crossed,
    boatSide,
    trips,
    broughtBack,
    loads,
    losses,
    isHintOffered,
  } = context;
  useSavedGame.setState({
    saved: {
      levelId: LEVELS[level].id,
      game: {
        ...looks,
        lineUp,
        aboard,
        crossed,
        boatSide,
        trips,
        broughtBack,
        loads,
        losses,
        isHintOffered,
        playedMs: playedMsOf(context),
      },
    },
  });
}

export function forgetGame() {
  useSavedGame.setState({ saved: null });
}

/*
 * The game to carry on with on this level, if any. A newer version of the app
 * may have changed the level or dropped the look: then the level starts over.
 */
export function savedGameOf(
  level: number,
): { game: GameInProgress; looks: Looks } | undefined {
  const { saved } = useSavedGame.getState();
  const { id, items } = LEVELS[level];
  if (saved?.levelId !== id) return undefined;

  const { scenery, coats, ...game } = saved.game;
  const isUsable = game.lineUp.length === items.length && scenery.look in LOOKS;
  if (!isUsable) return undefined;

  return {
    // One saved before time was kept has none, rather than a flattering one.
    game: { ...game, playedMs: game.playedMs ?? null },
    looks: { scenery, coats },
  };
}
