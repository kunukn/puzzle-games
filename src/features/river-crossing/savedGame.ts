import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS } from "./logic";
import {
  playedMsOf,
  type GameInProgress,
  type RiverCrossingContext,
} from "./machine";
import { LOOKS } from "./scenery";

type SavedGameStore = {
  /* By level id, since levels can be reordered. */
  saved: { levelId: string; game: GameInProgress } | null;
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

export function saveGame(context: RiverCrossingContext) {
  const {
    level,
    lineUp,
    scenery,
    coats,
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
        lineUp,
        scenery,
        coats,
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
export function savedGameOf(level: number): GameInProgress | undefined {
  const { saved } = useSavedGame.getState();
  const { id, items } = LEVELS[level];
  if (saved?.levelId !== id) return undefined;

  // One saved before time was kept has none, rather than a flattering one.
  const game = { ...saved.game, playedMs: saved.game.playedMs ?? null };
  const isUsable =
    game.lineUp.length === items.length && game.scenery.look in LOOKS;

  return isUsable ? game : undefined;
}
