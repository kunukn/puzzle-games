import { isMotionReduced, useSettings } from "@/features/game-shell/settings";
import {
  CLACK_CLIPS,
  loadAnimalSounds,
  loadSounds,
  LOSE_CLIP,
  MUNCH_CLIPS,
  nextClip,
  NOPE_CLIPS,
  pickTapSound,
  playClip,
  ROAR_CLIPS,
  THUD_CLIPS,
  VOICE_CLIPS,
  WIN_CLIP,
  type ClipPlay,
} from "@/features/game-shell/sound";
import { useEffect } from "react";
import type { ActorRefFrom } from "xstate";
import { isChase, LEVELS, type ItemKind, type Loss } from "./logic";
import {
  ALERT_DELAY_MS,
  EAT_DELAY_MS,
  FLEE_DELAY_MS,
  ROAR_DELAY_MS,
  STRIKE_DELAY_MS,
  type riverCrossingMachine,
} from "./machine";

/* Between the boat's sound and the tune after it, so they don't blur. */
const JINGLE_GAP_MS = 150;
/* Boarding is heard all the time, so a voice is softer there than on a loss. */
const BOARDING_GAIN = 0.45;
const LOSS_GAIN = 0.8;
/* From the strike to the tune: whoever is heard then has mostly finished. */
const TUNE_AFTER_STRIKE_MS = 1100;

/* With the warning sign. Reduced motion skips it, so nothing waits. */
function alertDelay(): number {
  return isMotionReduced() ? JINGLE_GAP_MS : ALERT_DELAY_MS;
}

/* Each animal has a pitch of its own, so two of a kind differ. */
function voiceOf(
  kind: ItemKind,
  item: number,
): Pick<ClipPlay, "clip" | "playbackRate"> | null {
  if (kind === "corn" || kind === "cheese") return null;

  return {
    clip: nextClip(VOICE_CLIPS[kind]),
    playbackRate: pickTapSound(item).playbackRate,
  };
}

/* Who is heard with the warning sign, and what comes of it (0006). */
function lossSounds(loss: Loss, level: number): ClipPlay[] {
  const alertMs = alertDelay();
  const strikeMs = alertMs + STRIKE_DELAY_MS - ALERT_DELAY_MS;
  const sounds: ClipPlay[] = [];
  function addVoice(kind: ItemKind, item: number, delayMs: number) {
    const voice = voiceOf(kind, item);
    if (voice) sounds.push({ ...voice, gain: LOSS_GAIN, delayMs });
  }

  if (loss.type === "crowd") {
    addVoice("owl", loss.owl, alertMs);
  } else if (loss.type === "scare") {
    sounds.push({
      clip: nextClip(ROAR_CLIPS),
      playbackRate: pickTapSound(loss.lion).playbackRate,
      gain: LOSS_GAIN,
      // As its mouth opens, which reduced motion shows at once.
      delayMs: alertMs + (isMotionReduced() ? 0 : ROAR_DELAY_MS),
    });
    // One speaks for all who run: everyone at once would be a din.
    const [first] = loss.scared;
    addVoice(LEVELS[level].items[first], first, strikeMs + FLEE_DELAY_MS);
  } else {
    const { pair, eater, prey } = loss;
    addVoice(pair.eater, eater, alertMs);
    if (isChase(pair)) {
      addVoice(pair.prey, prey, strikeMs + FLEE_DELAY_MS);
    } else if (pair.prey === "corn" || pair.prey === "cheese") {
      // Only food is heard being eaten: an animal would be too grim.
      sounds.push({
        clip: nextClip(MUNCH_CLIPS),
        gain: LOSS_GAIN,
        delayMs: strikeMs + EAT_DELAY_MS,
      });
    }
  }

  return [
    ...sounds,
    { clip: LOSE_CLIP, gain: 0.8, delayMs: strikeMs + TUNE_AFTER_STRIKE_MS },
  ];
}

/* Plays the game's sounds, as chosen under Sound in Settings (0006). */
export function useRiverCrossingSounds(
  actor: ActorRefFrom<typeof riverCrossingMachine>,
): void {
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const hasAnimals = useSettings((state) => state.areAnimalSoundsEnabled);

  useEffect(() => {
    if (!isSoundEnabled) return;

    if (hasAnimals) loadAnimalSounds();
    else loadSounds();
    let cancelLoss: (() => void)[] = [];
    function dropLoss() {
      for (const cancel of cancelLoss) cancel();
      cancelLoss = [];
    }
    const subscriptions = [
      actor.on("toggled", ({ item, kind, isAboard }) => {
        const { clip, playbackRate, gain } = pickTapSound(item);
        // Getting out is the same tap, lower and softer.
        playClip(
          isAboard
            ? { clip, playbackRate, gain }
            : { clip, playbackRate: playbackRate * 0.8, gain: gain * 0.6 },
        );
        // The owl sleeps until it is woken, which ends the game (0002).
        if (!hasAnimals || !isAboard || kind === "owl") return;

        const voice = voiceOf(kind, item);
        if (voice) playClip({ ...voice, gain: BOARDING_GAIN });
      }),
      actor.on("refused", () => {
        if (hasAnimals) playClip({ clip: nextClip(NOPE_CLIPS), gain: 0.6 });
      }),
      actor.on("departed", () =>
        playClip({ clip: nextClip(CLACK_CLIPS), gain: 0.7 }),
      ),
      actor.on("landed", () =>
        playClip({ clip: nextClip(THUD_CLIPS), gain: 0.9 }),
      ),
      actor.on("won", () =>
        playClip({ clip: WIN_CLIP, gain: 0.8, delayMs: JINGLE_GAP_MS }),
      ),
      actor.on("lost", ({ loss }) => {
        const sounds =
          hasAnimals && loss
            ? lossSounds(loss, actor.getSnapshot().context.level)
            : [{ clip: LOSE_CLIP, gain: 0.8, delayMs: alertDelay() }];
        cancelLoss = sounds.map(playClip);
      }),
      // Whoever starts over before the warning doesn't see it either.
      actor.on("restarted", dropLoss),
    ];

    return () => {
      dropLoss();
      for (const subscription of subscriptions) subscription.unsubscribe();
    };
  }, [actor, isSoundEnabled, hasAnimals]);
}
