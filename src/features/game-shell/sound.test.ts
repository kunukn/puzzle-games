import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  type MockInstance,
  vi,
} from "vitest";
import { LOSE_CLIP, nextClip, pickTapSound } from "./sound";

describe("pickTapSound", () => {
  it("varies across neighbouring squares", () => {
    const clips = new Set([0, 1, 2, 3].map((seed) => pickTapSound(seed).clip));
    expect(clips.size).toBeGreaterThan(1);
  });

  it("stays within the pitch and volume ranges", () => {
    for (let seed = 0; seed < 300; seed++) {
      const sound = pickTapSound(seed);
      expect(sound.clip).toMatch(/^tap-[1-5]\.wav$/);
      expect(sound.playbackRate).toBeGreaterThanOrEqual(0.92);
      expect(sound.playbackRate).toBeLessThanOrEqual(1.08);
      expect(sound.gain).toBeGreaterThanOrEqual(0.75);
      expect(sound.gain).toBeLessThanOrEqual(1);
    }
  });
});

describe("nextClip", () => {
  it("plays every clip, and never the same one twice in a row", () => {
    const clips = ["a", "b", "c"];
    const heard = Array.from({ length: 9 }, () => nextClip(clips));

    expect(new Set(heard)).toEqual(new Set(clips));
    for (const [index, clip] of heard.entries()) {
      expect(clip).not.toBe(heard[index + 1]);
    }
  });
});

/*
 * jsdom has no Web Audio. The fake mirrors WebKit: a new context starts
 * suspended, `state` changes only once resume/suspend/close settles (a
 * microtask here), and another app taking the audio leaves it "interrupted", a
 * state resume() doesn't end.
 */
type FakeState = "suspended" | "running" | "interrupted" | "closed";

type FakeSource = {
  isStarted: boolean;
  isStopped: boolean;
};

class FakeAudioContext {
  static instances: FakeAudioContext[] = [];
  /* Another app holds the audio, so even a new context starts interrupted. */
  static isAudioTaken = false;
  /* iOS refuses to create another context. */
  static isUnavailable = false;
  state: FakeState = FakeAudioContext.isAudioTaken
    ? "interrupted"
    : "suspended";
  currentTime = 0;
  destination = {};
  sources: FakeSource[] = [];
  gains: { gain: { value: number } }[] = [];

  constructor() {
    if (FakeAudioContext.isUnavailable) throw new Error("NotSupportedError");

    FakeAudioContext.instances.push(this);
  }

  resume() {
    return this.settle(() => {
      if (this.state === "suspended") this.state = "running";
    });
  }

  suspend() {
    return this.settle(() => {
      if (this.state !== "closed") this.state = "suspended";
    });
  }

  close() {
    return this.settle(() => {
      this.state = "closed";
    });
  }

  decodeAudioData() {
    return Promise.resolve({});
  }

  createGain() {
    const node = { gain: { value: 1 }, connect: (other: unknown) => other };
    this.gains.push(node);

    return node;
  }

  createBufferSource() {
    const source: FakeSource = { isStarted: false, isStopped: false };
    this.sources.push(source);

    return {
      buffer: null,
      playbackRate: { value: 1 },
      connect: (node: unknown) => node,
      addEventListener: () => undefined,
      start: () => {
        source.isStarted = true;
      },
      stop: () => {
        source.isStopped = true;
      },
    };
  }

  private settle(change: () => void) {
    return Promise.resolve().then(change);
  }
}

/* Lets pending state changes and fetch → decode chains finish. */
function settle() {
  return new Promise((resolve) => setTimeout(resolve));
}

function setPageVisibility(visibility: DocumentVisibilityState) {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    value: visibility,
  });
  document.dispatchEvent(new Event("visibilitychange"));
}

describe("playClip on iOS", () => {
  let fetchSpy: MockInstance<typeof fetch>;
  let addListenerSpy: MockInstance<typeof document.addEventListener>;

  beforeEach(() => {
    // Each test gets a fresh sound module: its context and clips are module state.
    vi.resetModules();
    FakeAudioContext.instances = [];
    FakeAudioContext.isAudioTaken = false;
    FakeAudioContext.isUnavailable = false;
    Object.assign(globalThis, { AudioContext: FakeAudioContext });
    fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(() => Promise.resolve(new Response(new Blob())));
    addListenerSpy = vi.spyOn(document, "addEventListener");
  });

  afterEach(() => {
    // Each fresh module adds its own listener to the shared document.
    for (const [type, listener] of addListenerSpy.mock.calls) {
      document.removeEventListener(type, listener);
    }
    addListenerSpy.mockRestore();
    fetchSpy.mockRestore();
    Reflect.deleteProperty(globalThis, "AudioContext");
    setPageVisibility("visible");
  });

  async function loadFreshSounds() {
    const sound = await import("./sound");
    sound.loadSounds();
    await settle();

    return sound;
  }

  function startedClips(context: FakeAudioContext | undefined) {
    return context?.sources.filter((source) => source.isStarted).length;
  }

  it("takes back a delayed clip, but not one that has begun", async () => {
    const { playClip } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;

    playClip({ clip: LOSE_CLIP, delayMs: 1000 })();
    const cancelLate = playClip({ clip: LOSE_CLIP, delayMs: 1000 });
    context.currentTime = 1.5;
    cancelLate();

    expect(context.sources.map(({ isStopped }) => isStopped)).toEqual([
      true,
      false,
    ]);
  });

  it("follows the volume, from the clip's own loudness down to quiet, not silent", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    // The same fresh module as the player's.
    const { MIN_SOUND_VOLUME, useSettings } = await import("./settings");
    const [context] = FakeAudioContext.instances;

    for (const volume of [100, 50, MIN_SOUND_VOLUME]) {
      useSettings.getState().setSoundVolume(volume);
      playClip({ clip: WIN_CLIP, gain: 0.8 });
    }

    const [full, half, least] = context.gains.map(({ gain }) => gain.value);
    expect(full).toBe(0.8);
    expect(half).toBeLessThan(full / 2);
    expect(least).toBeLessThan(half);
    // −34 dB: any more is too loud on a phone at its loudest (0006).
    expect(least).toBeLessThan(full / 50);
    // −46 dB: only Off is silent.
    expect(least).toBeGreaterThan(full / 200);
  });

  it("plays everything else when one animal's clip is missing", async () => {
    const { loadAnimalSounds, playClip, VOICE_CLIPS, WIN_CLIP } =
      await import("./sound");
    const [missing, present] = VOICE_CLIPS.dog;
    fetchSpy.mockImplementation((url) =>
      String(url).endsWith(missing)
        ? Promise.reject(new Error("offline"))
        : Promise.resolve(new Response(new Blob())),
    );
    loadAnimalSounds();
    await settle();
    await settle();
    const [context] = FakeAudioContext.instances;

    playClip({ clip: missing });
    expect(startedClips(context)).toBe(0);
    playClip({ clip: present });
    playClip({ clip: WIN_CLIP });
    expect(startedClips(context)).toBe(2);
  });

  it("plays through a new context after another app interrupts it", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    const [interrupted] = FakeAudioContext.instances;
    interrupted.state = "interrupted";

    playClip({ clip: WIN_CLIP });
    await settle();

    const current = FakeAudioContext.instances.at(-1);
    expect(current).not.toBe(interrupted);
    expect(current?.state).toBe("running");
    expect(startedClips(current)).toBe(1);
    expect(interrupted.state).toBe("closed");
  });

  it("replaces an interrupted context at most once per tap", async () => {
    const { pickTapSound, playClip } = await loadFreshSounds();
    FakeAudioContext.instances[0].state = "interrupted";
    FakeAudioContext.isAudioTaken = true;

    // One tap that plays four clips.
    for (const seed of [1, 2, 3, 4]) playClip(pickTapSound(seed));
    expect(FakeAudioContext.instances).toHaveLength(2);

    await settle();
    for (const seed of [1, 2, 3, 4]) playClip(pickTapSound(seed));
    expect(FakeAudioContext.instances).toHaveLength(3);
  });

  it("stays quiet, not broken, when iOS refuses a new context", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    FakeAudioContext.instances[0].state = "interrupted";
    FakeAudioContext.isUnavailable = true;

    expect(() => playClip({ clip: WIN_CLIP })).not.toThrow();

    FakeAudioContext.isUnavailable = false;
    await settle();
    playClip({ clip: WIN_CLIP });
    expect(startedClips(FakeAudioContext.instances.at(-1))).toBe(1);
  });

  it("lets go of the audio while hidden and takes it back on the next tap", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;
    playClip({ clip: WIN_CLIP });
    await settle();
    expect(context.state).toBe("running");

    setPageVisibility("hidden");
    await settle();
    expect(context.state).toBe("suspended");

    setPageVisibility("visible");
    playClip({ clip: WIN_CLIP });
    await settle();
    expect(context.state).toBe("running");
    expect(startedClips(context)).toBe(2);
    expect(FakeAudioContext.instances).toHaveLength(1);
  });

  it("resumes on the first tap back even if the suspend hasn't landed yet", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;
    playClip({ clip: WIN_CLIP });
    await settle();

    // iOS froze the page before suspend() settled, so the tap still reads "running".
    setPageVisibility("hidden");
    setPageVisibility("visible");
    playClip({ clip: WIN_CLIP });
    await settle();

    expect(context.state).toBe("running");
  });

  it("drops clips still waiting to play when the page is hidden", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;
    playClip({ clip: WIN_CLIP, delayMs: 650 });

    setPageVisibility("hidden");

    expect(context.sources[0].isStopped).toBe(true);
  });

  it("leaves the audio alone when a timer plays a clip on a hidden page", async () => {
    const { playClip, WIN_CLIP } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;
    playClip({ clip: WIN_CLIP });
    setPageVisibility("hidden");
    await settle();

    // The boat lands after the player has switched to another app.
    playClip({ clip: WIN_CLIP });
    await settle();

    expect(context.state).toBe("suspended");
    expect(startedClips(context)).toBe(1);
  });

  it("stays silent, not broken, when iOS refuses the first context", async () => {
    FakeAudioContext.isUnavailable = true;
    const { loadSounds, playClip, WIN_CLIP } = await loadFreshSounds();
    expect(() => playClip({ clip: WIN_CLIP })).not.toThrow();

    // Turning sound off and on again gets another chance.
    FakeAudioContext.isUnavailable = false;
    loadSounds();
    await settle();
    playClip({ clip: WIN_CLIP });
    expect(startedClips(FakeAudioContext.instances.at(-1))).toBe(1);
  });

  it("plays the rest when a basic clip is missing, and gets it on the next try", async () => {
    fetchSpy.mockImplementation((url) =>
      String(url).endsWith(LOSE_CLIP)
        ? Promise.reject(new Error("offline"))
        : Promise.resolve(new Response(new Blob())),
    );
    const { loadSounds, playClip, WIN_CLIP } = await loadFreshSounds();
    const [context] = FakeAudioContext.instances;

    playClip({ clip: LOSE_CLIP });
    expect(startedClips(context)).toBe(0);
    playClip({ clip: WIN_CLIP });
    expect(startedClips(context)).toBe(1);

    // Back online: only what is missing is asked for, by the same context.
    fetchSpy.mockClear();
    fetchSpy.mockImplementation(() =>
      Promise.resolve(new Response(new Blob())),
    );
    loadSounds();
    await settle();
    playClip({ clip: LOSE_CLIP });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(FakeAudioContext.instances).toHaveLength(1);
    expect(startedClips(context)).toBe(2);
  });
});
