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
    version: 2,
    migrate: (state) => withReturnsPerTrip(state as SavedGameStore),
  }),
);

/* Version 1 counted only the trips back, version 2 has a number for every trip. */
function withReturnsPerTrip({ saved }: SavedGameStore): SavedGameStore {
  if (!saved) return { saved };

  const { trips, returns } = saved.game;
  const perTrip = Array.from({ length: trips }, (_, trip) =>
    trip % 2 === 1 ? returns[(trip - 1) / 2] : 0,
  );

  return { saved: { ...saved, game: { ...saved.game, returns: perTrip } } };
}

export function saveGame(context: RiverCrossingContext, looks: Looks) {
  const {
    level,
    lineUp,
    aboard,
    crossed,
    boatSide,
    trips,
    returns,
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
        returns,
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
