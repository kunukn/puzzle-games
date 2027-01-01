import { isMotionReduced, useSettings } from "@/features/game-shell/settings";
import {
  AWAKE_HOOT_CLIPS,
  CLACK_CLIPS,
  GRASS_STEP_CLIPS,
  loadAnimalSounds,
  loadSounds,
  LOSE_CLIP,
  MUNCH_CLIPS,
  nextClip,
  NOPE_CLIPS,
  pickTapSound,
  playClip,
  ROAR_CLIPS,
  SLEEPY_HOOT_CLIPS,
  SNOW_STEP_CLIPS,
  STOMP_CLIPS,
  THUD_CLIPS,
  VOICE_CLIPS,
  WATER_CLIPS,
  WATER_GAIN,
  WIN_CLIP,
  type ClipPlay,
} from "@/features/game-shell/sound";
import { useEffect, useEffectEvent } from "react";
import type { ActorRefFrom } from "xstate";
import { canFly, CAST, isChase, isFood, type ItemKind } from "./engine/cast";
import { LEVELS } from "./engine/levels";
import { type Loss } from "./engine/logic";
import {
  ALERT_DELAY_MS,
  EAT_DELAY_MS,
  FLEE_DELAY_MS,
  ROAR_DELAY_MS,
  STRIKE_DELAY_MS,
  type riverCrossingMachine,
} from "./engine/machine";
import { LOOKS, type Look } from "./scenery";

/* Between the boat's sound and the tune after it, so they don't blur. */
const JINGLE_GAP_MS = 150;
/* Boarding is heard all the time, so a voice is softer there than on a loss. */
const BOARDING_GAIN = 0.45;
/* The sleepy hoots are faint clips, so this is still a bit softer than the others. */
const SLEEPY_HOOT_GAIN = 0.7;
const LOSS_GAIN = 0.8;
/* Whoever flies across is heard after the boat's clack. */
const TAKE_OFF_DELAY_MS = 150;
/* The owl sleeps until it is woken, which ends the game (0002). */
const BOARDING_CLIPS = { ...VOICE_CLIPS, owl: SLEEPY_HOOT_CLIPS };
const LOSS_CLIPS = { ...VOICE_CLIPS, owl: AWAKE_HOOT_CLIPS };
/* As it takes off: higher and louder than the hoot it woke with. */
const TAKE_OFF_HOOT = { pitch: 1.15, gain: 1 };
/* Under the voice of whoever runs, and over before the tune. */
const STEP_COUNT = 6;
const STEP_MS = 140;
const STEP_GAIN = 0.6;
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
  clips: typeof VOICE_CLIPS,
): Pick<ClipPlay, "clip" | "playbackRate"> | null {
  if (isFood(kind)) return null;

  return {
    clip: nextClip(clips[kind]),
    playbackRate: pickTapSound(item).playbackRate,
  };
}

/* A cow or an elephant sounds heavier; each item keeps its own sound (0006). */
function tapSoundOf(kind: ItemKind, item: number) {
  const tap = pickTapSound(item);

  return CAST[kind].seats === 1
    ? tap
    : { ...tap, clip: STOMP_CLIPS[item % STOMP_CLIPS.length] };
}

/* Steps that fade as they get away. Reduced motion shows nobody running. */
function runningSteps(look: Look, startMs: number): ClipPlay[] {
  if (isMotionReduced()) return [];

  const { fall } = LOOKS[look];
  const isSnowy = fall === "snow" || fall === "lightSnow";

  return Array.from({ length: STEP_COUNT }, (_, step) => ({
    clip: nextClip(isSnowy ? SNOW_STEP_CLIPS : GRASS_STEP_CLIPS),
    gain: STEP_GAIN * (1 - step / STEP_COUNT),
    delayMs: startMs + step * STEP_MS,
  }));
}

/* Who is heard with the warning sign, and what comes of it (0006). */
function lossSounds(loss: Loss, level: number, look: Look): ClipPlay[] {
  const alertMs = alertDelay();
  const strikeMs = alertMs + STRIKE_DELAY_MS - ALERT_DELAY_MS;
  const sounds: ClipPlay[] = [];
  function addVoice(kind: ItemKind, item: number, delayMs: number) {
    const voice = voiceOf(kind, item, LOSS_CLIPS);
    if (voice) sounds.push({ ...voice, gain: LOSS_GAIN, delayMs });
  }

  if (loss.type === "crowd") {
    addVoice("owl", loss.culprit, alertMs);
    sounds.push({
      clip: nextClip(AWAKE_HOOT_CLIPS),
      playbackRate:
        pickTapSound(loss.culprit).playbackRate * TAKE_OFF_HOOT.pitch,
      gain: TAKE_OFF_HOOT.gain,
      delayMs: strikeMs + FLEE_DELAY_MS,
    });
  } else if (loss.type === "scare") {
    sounds.push({
      clip: nextClip(ROAR_CLIPS),
      playbackRate: pickTapSound(loss.culprit).playbackRate,
      gain: LOSS_GAIN,
      // As its mouth opens, which reduced motion shows at once.
      delayMs: alertMs + (isMotionReduced() ? 0 : ROAR_DELAY_MS),
    });
    // One speaks for all who leave: everyone at once would be a din.
    const { items } = LEVELS[level];
    const [first] = loss.scared;
    addVoice(items[first], first, strikeMs + FLEE_DELAY_MS);
    // A bird that flies, alone with the lion, takes no steps.
    if (loss.scared.some((item) => !canFly(items[item]))) {
      sounds.push(...runningSteps(look, strikeMs + FLEE_DELAY_MS));
    }
  } else {
    const { pair, eater, prey } = loss;
    addVoice(pair.eater, eater, alertMs);
    if (isChase(pair)) {
      addVoice(pair.prey, prey, strikeMs + FLEE_DELAY_MS);
      sounds.push(...runningSteps(look, strikeMs + FLEE_DELAY_MS));
    } else if (isFood(pair.prey)) {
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
  look: Look,
): void {
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const hasAnimals = useSettings((state) => state.areAnimalSoundsEnabled);
  const hasWater = useSettings((state) => state.isWaterSoundEnabled);
  const hasTunes = useSettings((state) => state.areTunesEnabled);

  // Not a dependency below: another weather would silence a loss half-way.
  const lossSoundsNow = useEffectEvent((loss: Loss) =>
    lossSounds(loss, actor.getSnapshot().context.level, look),
  );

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
        const { clip, playbackRate, gain } = tapSoundOf(kind, item);
        // Getting out is the same tap, lower and softer.
        playClip(
          isAboard
            ? { clip, playbackRate, gain }
            : { clip, playbackRate: playbackRate * 0.8, gain: gain * 0.6 },
        );
        if (!hasAnimals || !isAboard) return;

        const voice = voiceOf(kind, item, BOARDING_CLIPS);
        const voiceGain = kind === "owl" ? SLEEPY_HOOT_GAIN : BOARDING_GAIN;
        if (voice) playClip({ ...voice, gain: voiceGain });
      }),
      actor.on("refused", () =>
        playClip({ clip: nextClip(NOPE_CLIPS), gain: 0.6 }),
      ),
      actor.on("departed", ({ flown }) => {
        playClip({ clip: nextClip(CLACK_CLIPS), gain: 0.7 });
        if (hasWater) {
          playClip({ clip: nextClip(WATER_CLIPS), gain: WATER_GAIN });
        }
        if (!hasAnimals) return;

        const { items } = LEVELS[actor.getSnapshot().context.level];
        for (const item of flown) {
          const voice = voiceOf(items[item], item, VOICE_CLIPS);
          if (voice) {
            playClip({ ...voice, gain: LOSS_GAIN, delayMs: TAKE_OFF_DELAY_MS });
          }
        }
      }),
      actor.on("landed", () =>
        playClip({ clip: nextClip(THUD_CLIPS), gain: 0.9 }),
      ),
      actor.on("won", () => {
        if (!hasTunes) return;

        playClip({ clip: WIN_CLIP, gain: 0.8, delayMs: JINGLE_GAP_MS });
      }),
      actor.on("lost", ({ loss }) => {
        const sounds =
          hasAnimals && loss
            ? lossSoundsNow(loss)
            : [{ clip: LOSE_CLIP, gain: 0.8, delayMs: alertDelay() }];
        cancelLoss = sounds
          .filter(({ clip }) => hasTunes || clip !== LOSE_CLIP)
          .map(playClip);
      }),
      // Whoever starts over before the warning doesn't see it either.
      actor.on("restarted", dropLoss),
    ];

    return () => {
      dropLoss();
      for (const subscription of subscriptions) subscription.unsubscribe();
    };
  }, [actor, isSoundEnabled, hasAnimals, hasWater, hasTunes]);
}
