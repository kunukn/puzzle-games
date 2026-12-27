/* Kenney CC0 packs, trimmed with ffmpeg; see public/sounds/LICENSE.md. */
const TAP_CLIPS = [
  "tap-1.wav",
  "tap-2.wav",
  "tap-3.wav",
  "tap-4.wav",
  "tap-5.wav",
];
export const THUD_CLIP = "thud.wav";
export const CLACK_CLIP = "clack.wav";
export const WIN_CLIP = "win.mp3";
export const LOSE_CLIP = "lose.mp3";
const ALL_CLIPS = [...TAP_CLIPS, THUD_CLIP, CLACK_CLIP, WIN_CLIP, LOSE_CLIP];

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

let audioContext: AudioContext | undefined;
let loading: Promise<void> | undefined;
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

/*
 * Creates the context and decodes every clip once. Called when sound is
 * turned on, so the first tap doesn't wait for the network. The context starts
 * suspended outside a user gesture; playClip resumes it on a tap.
 */
export function loadSounds(): void {
  if (loading) return;

  try {
    audioContext = new AudioContext();
  } catch {
    // No Web Audio, or iOS refuses a context: silent, not broken.
    return;
  }
  document.addEventListener("visibilitychange", suspendWhenHidden);
  const context = audioContext;
  loading = Promise.all(
    ALL_CLIPS.map(async (clip) => {
      const response = await fetch(`${import.meta.env.BASE_URL}sounds/${clip}`);
      buffers.set(
        clip,
        await context.decodeAudioData(await response.arrayBuffer()),
      );
    }),
  ).then(
    () => undefined,
    // Sound is decoration: a failed load leaves the game silent, not broken.
    () => {
      loading = undefined;
      document.removeEventListener("visibilitychange", suspendWhenHidden);
      audioContext?.close().catch(ignoreRejection);
      audioContext = undefined;
      buffers.clear();
    },
  );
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
  gainNode.gain.value = gain;
  source.connect(gainNode).connect(context.destination);
  source.addEventListener("ended", () => scheduledSources.delete(source));
  scheduledSources.add(source);
  const startTime = context.currentTime + delayMs / 1000;
  source.start(startTime);

  return () => {
    if (context.currentTime < startTime) source.stop();
  };
}
