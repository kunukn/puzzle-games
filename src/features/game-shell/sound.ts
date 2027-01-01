import { cryptoRandomInt } from "./random";
import { useSettings } from "./settings";

function takesOf(name: string, count: number, type: "mp3" | "wav"): string[] {
  return Array.from(
    { length: count },
    (_, index) => `${name}-${index + 1}.${type}`,
  );
}

/* All CC0, trimmed with ffmpeg; see public/sounds/LICENSE.md. */
const TAP_CLIPS = [
  "tap-1.wav",
  "tap-2.wav",
  "tap-3.wav",
  "tap-4.wav",
  "tap-5.wav",
];
/* For one that needs two seats, in place of the tap. */
export const STOMP_CLIPS = ["stomp-1.wav", "stomp-2.wav", "stomp-3.wav"];
/* Heard on every trip, so there are several of each (`nextClip`). */
export const THUD_CLIPS = ["thud-1.wav", "thud-2.wav", "thud-3.wav"];
export const CLACK_CLIPS = ["clack-1.wav", "clack-2.wav", "clack-3.wav"];
/* The boat on its way, over just before it lands. */
export const WATER_CLIPS = takesOf("water", 6, "mp3");
/* Heard on every trip, so it stays in the background (0006). */
export const WATER_GAIN = 0.25;
/* A tap that isn't allowed. */
export const NOPE_CLIPS = takesOf("nope", 3, "wav");
export const WIN_CLIP = "win.mp3";
export const LOSE_CLIP = "lose.mp3";
const BASIC_CLIPS = [
  ...TAP_CLIPS,
  ...STOMP_CLIPS,
  ...THUD_CLIPS,
  ...CLACK_CLIPS,
  ...WATER_CLIPS,
  ...NOPE_CLIPS,
  WIN_CLIP,
  LOSE_CLIP,
];

/* The budgie borrows them, until it has a voice of its own. */
const SPARROW_CLIPS = takesOf("voice-sparrow", 4, "mp3");
/* Three or more of each, which take turns (0011). */
export const VOICE_CLIPS = {
  wolf: takesOf("voice-wolf", 3, "mp3"),
  sheep: takesOf("voice-sheep", 4, "mp3"),
  goat: takesOf("voice-goat", 3, "mp3"),
  fox: takesOf("voice-fox", 3, "mp3"),
  hen: takesOf("voice-hen", 4, "mp3"),
  dog: takesOf("voice-dog", 4, "mp3"),
  cat: takesOf("voice-cat", 3, "mp3"),
  mouse: takesOf("voice-mouse", 3, "mp3"),
  cow: takesOf("voice-cow", 3, "mp3"),
  chick: takesOf("voice-chick", 3, "mp3"),
  skunk: takesOf("voice-skunk", 4, "mp3"),
  goose: takesOf("voice-goose", 4, "mp3"),
  rooster: takesOf("voice-rooster", 3, "mp3"),
  elephant: takesOf("voice-elephant", 3, "mp3"),
  owl: takesOf("voice-owl", 4, "mp3"),
  lion: takesOf("voice-lion", 3, "mp3"),
  sparrow: SPARROW_CLIPS,
  donkey: takesOf("voice-donkey", 4, "mp3"),
  raccoon: takesOf("voice-raccoon", 4, "mp3"),
  kangaroo: takesOf("voice-kangaroo", 3, "mp3"),
  budgie: SPARROW_CLIPS,
};
/* The owl's two loud, long hoots are for when it wakes, the faint ones for its sleep (0006). */
export const AWAKE_HOOT_CLIPS = VOICE_CLIPS.owl.slice(0, 2);
export const SLEEPY_HOOT_CLIPS = VOICE_CLIPS.owl.slice(2);
/* The lion scaring everyone off; its voice is only a grunt. */
export const ROAR_CLIPS = takesOf("roar", 5, "mp3");
/* Food being eaten. */
export const MUNCH_CLIPS = takesOf("munch", 4, "mp3");
/* Single steps, for whoever runs away. */
export const GRASS_STEP_CLIPS = takesOf("step-grass", 5, "mp3");
export const SNOW_STEP_CLIPS = takesOf("step-snow", 5, "mp3");
const ANIMAL_CLIPS = [
  ...new Set(Object.values(VOICE_CLIPS).flat()),
  ...ROAR_CLIPS,
  ...MUNCH_CLIPS,
  ...GRASS_STEP_CLIPS,
  ...SNOW_STEP_CLIPS,
];

export type ClipPlay = {
  clip: string;
  playbackRate?: number;
  gain?: number;
  /* Scheduled on the audio clock, so staggered clicks stay evenly spaced. */
  delayMs?: number;
};

/*
 * A tap that varies without Math.random(): the same seed (a square's index,
 * say) always sounds the same, and neighbours differ. Each field reads
 * different bits of the hash, so clip, pitch and volume vary independently.
 */
export function pickTapSound(
  seed: number,
): Required<Omit<ClipPlay, "delayMs">> {
  let hash = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  hash = (hash ^ (hash >>> 16)) >>> 0;

  return {
    clip: TAP_CLIPS[(hash >>> 8) % TAP_CLIPS.length],
    // 0.92–1.08: a slightly different tap, not a different instrument.
    playbackRate: 0.92 + (((hash >>> 16) & 0xff) / 255) * 0.16,
    gain: 0.75 + ((hash >>> 24) / 255) * 0.25,
  };
}

/* Whose turn it was last, per list of clips. */
const turns = new Map<readonly string[], number>();

/*
 * The clips take turns, from a random start, so that the same one never comes
 * twice in a row (0006).
 */
export function nextClip(clips: readonly string[]): string {
  const last = turns.get(clips) ?? cryptoRandomInt(clips.length);
  const turn = (last + 1) % clips.length;
  turns.set(clips, turn);

  return clips[turn];
}

let audioContext: AudioContext | undefined;
let loading: Promise<void> | undefined;
let loadingAnimals: Promise<void> | undefined;
const buffers = new Map<string, AudioBuffer>();
/* Clips started but not yet ended, so hiding the page can cancel them. */
const scheduledSources = new Set<AudioBufferSourceNode>();
/*
 * Set on hide, cleared by the next tap. suspend() updates `state` only once it
 * settles, and iOS may freeze the page before then, so the first tap back can
 * still read "running" while the suspend is about to land.
 */
let isSuspendedForHidden = false;
/* At most one fresh context per tap, even when it starts out interrupted too. */
let hasReplacedThisTap = false;

function ignoreRejection(): void {}

function doNothing(): void {}

/*
 * A hidden page lets go of the audio. On iOS, Safari and a home-screen copy of
 * the game are separate apps sharing one audio output: a context that stays
 * live in the background gets interrupted by the other and never wakes up.
 * Suspended, it is resumed by the next tap (playClip). Pending clips are
 * stopped first: a suspended clock would hold them until that tap, and the win
 * jingle would play over a tap.
 */
function suspendWhenHidden(): void {
  if (document.visibilityState !== "hidden" || !audioContext) return;

  for (const source of scheduledSources) source.stop();
  scheduledSources.clear();
  isSuspendedForHidden = true;
  audioContext.suspend().catch(ignoreRejection);
}

async function loadClip(context: AudioContext, clip: string): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}sounds/${clip}`);
  buffers.set(
    clip,
    await context.decodeAudioData(await response.arrayBuffer()),
  );
}

/*
 * Sound is decoration, so a clip that fails is only silent itself. Returns
 * whether all are there now.
 */
async function loadMissing(
  context: AudioContext,
  clips: readonly string[],
): Promise<boolean> {
  await Promise.all(
    clips
      .filter((clip) => !buffers.has(clip))
      .map((clip) => loadClip(context, clip).catch(ignoreRejection)),
  );

  return clips.every((clip) => buffers.has(clip));
}

/*
 * Creates the context and decodes every clip once; the next call tries those
 * that failed again. Called when sound is turned on, so the first tap doesn't
 * wait for the network. The context starts suspended outside a user gesture;
 * playClip resumes it on a tap.
 */
export function loadSounds(): void {
  if (loading) return;

  try {
    audioContext ??= new AudioContext();
  } catch {
    // No Web Audio, or iOS refuses a context: silent, not broken.
    return;
  }
  document.addEventListener("visibilitychange", suspendWhenHidden);
  loading = loadMissing(audioContext, BASIC_CLIPS).then((isComplete) => {
    if (!isComplete) loading = undefined;
  });
}

/* The basic sounds first, as the animals are many. */
export function loadAnimalSounds(): void {
  loadSounds();
  if (!loading || !audioContext || loadingAnimals) return;

  const context = audioContext;
  loadingAnimals = loading
    .then(() => loadMissing(context, ANIMAL_CLIPS))
    .then((isComplete) => {
      if (!isComplete) loadingAnimals = undefined;
    });
}

/*
 * Swaps a dead context for a fresh one. Decoded AudioBuffers work with any
 * context, so nothing reloads. If iOS refuses another context, the old one is
 * kept (closed), so the next tap tries again.
 */
function replaceAudioContext(stale: AudioContext): AudioContext | undefined {
  if (stale.state !== "closed") stale.close().catch(ignoreRejection);
  try {
    audioContext = new AudioContext();
  } catch {
    return undefined;
  }
  audioContext.resume().catch(ignoreRejection);

  return audioContext;
}

/*
 * Makes sure the context will play, from inside a tap. WebKit has a fourth
 * state, "interrupted", for when another app takes the audio; resume() can't
 * be relied on to end it, so a fresh context takes over.
 */
function wakeAudioContext(context: AudioContext): AudioContext | undefined {
  const wasHidden = isSuspendedForHidden;
  isSuspendedForHidden = false;

  if (context.state === "interrupted" || context.state === "closed") {
    // A dead context plays nothing, so skip the clip rather than queue it.
    if (hasReplacedThisTap) return undefined;

    hasReplacedThisTap = true;
    // One tap plays its clips in one task; the next tap may replace again.
    queueMicrotask(() => {
      hasReplacedThisTap = false;
    });

    return replaceAudioContext(context);
  }

  if (context.state === "suspended" || wasHidden) {
    context.resume().catch(ignoreRejection);
  }

  return context;
}

/*
 * The volume in Settings as a gain. Squared, so the steps grow towards the
 * bottom: half way is a quarter of the signal (−12 dB), and 10% a hundredth
 * (−40 dB), which is quiet even on a phone at its loudest (0006).
 */
function volumeGain(): number {
  return (useSettings.getState().soundVolume / 100) ** 2;
}

/*
 * Call synchronously from the input handler so iOS treats it as a gesture. A
 * clip may also follow later from a timer, once a tap has woken the audio;
 * on a hidden page it is dropped, or it would take the audio back.
 *
 * Returns what takes back a delayed clip. One that has begun plays on, as
 * cutting it short would be heard as a click.
 */
export function playClip({
  clip,
  playbackRate = 1,
  gain = 1,
  delayMs = 0,
}: ClipPlay): () => void {
  const buffer = buffers.get(clip);
  if (!audioContext || !buffer || document.visibilityState === "hidden") {
    return doNothing;
  }

  const context = wakeAudioContext(audioContext);
  if (!context) return doNothing;

  const source = context.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = playbackRate;
  const gainNode = context.createGain();
  gainNode.gain.value = gain * volumeGain();
  source.connect(gainNode).connect(context.destination);
  source.addEventListener("ended", () => scheduledSources.delete(source));
  scheduledSources.add(source);
  const startTime = context.currentTime + delayMs / 1000;
  source.start(startTime);

  return () => {
    if (context.currentTime < startTime) source.stop();
  };
}
