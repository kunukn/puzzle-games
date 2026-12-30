import {
  CLACK_CLIPS,
  GRASS_STEP_CLIPS,
  loadAnimalSounds,
  LOSE_CLIP,
  MUNCH_CLIPS,
  NOPE_CLIPS,
  playClip,
  ROAR_CLIPS,
  SNOW_STEP_CLIPS,
  STOMP_CLIPS,
  THUD_CLIPS,
  VOICE_CLIPS,
  WATER_CLIPS,
  WIN_CLIP,
} from "@/features/game-shell/sound";
import { ItemPicture } from "@/features/river-crossing/components/ItemPicture";
import type { ItemKind } from "@/features/river-crossing/engine/cast";
import { useEffect } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

const VOICES = Object.entries(VOICE_CLIPS) as [ItemKind, string[]][];

const OTHERS: [string, string[]][] = [
  ["roar: the lion scares everyone off", ROAR_CLIPS],
  ["munch: food is eaten", MUNCH_CLIPS],
  ["no: a tap that isn't allowed, again", NOPE_CLIPS],
  ["steps on grass: someone runs away", GRASS_STEP_CLIPS],
  ["steps in snow", SNOW_STEP_CLIPS],
  ["stomp: a cow or an elephant boards", STOMP_CLIPS],
  ["clack: the boat leaves", CLACK_CLIPS],
  ["water: the boat is on its way", WATER_CLIPS],
  ["thud: the boat lands", THUD_CLIPS],
  ["win", [WIN_CLIP]],
  ["lose", [LOSE_CLIP]],
];

function ClipButtons({ name, clips }: { name: string; clips: string[] }) {
  return clips.map((clip, index) => (
    <button
      key={clip}
      type="button"
      aria-label={`Play ${name} ${index + 1}`}
      title={clip}
      onClick={() => playClip({ clip, gain: 0.8 })}
      className="size-11 cursor-pointer rounded-md bg-primary font-semibold text-primary-foreground"
    >
      {index + 1}
    </button>
  ));
}

/*
 * /_debug/river-crossing/sounds: every variant of every sound, all equally
 * loud. In the game a voice is softer on boarding than on a loss,
 * and the water is much softer.
 * Developer-only, so plain English.
 */
export function RiverSoundsPage() {
  useEffect(loadAnimalSounds, []);

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing sounds" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {VOICES.map(([kind, clips]) => (
          <li key={kind} className="flex flex-wrap items-center gap-2">
            <ItemPicture kind={kind} className="h-14" />
            <span className="w-20">{kind}</span>
            <ClipButtons name={kind} clips={clips} />
          </li>
        ))}
        {OTHERS.map(([name, clips]) => (
          <li key={name} className="flex flex-wrap items-center gap-2">
            <span className="w-full">{name}</span>
            <ClipButtons name={name} clips={clips} />
          </li>
        ))}
      </ul>
    </div>
  );
}
