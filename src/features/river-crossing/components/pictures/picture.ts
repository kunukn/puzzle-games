import type { LossRole } from "@/features/river-crossing/engine/sceneModel";
import type { ReactElement, ReactNode, SVGProps } from "react";
import type { Outfit } from "../Captain";

/*
 * What is true of an item right now. It never says how that looks: each picture
 * picks its own face, and most of them mind few of these or none.
 */
export type Facts = {
  /* On someone's back in the boat. */
  isRiding?: boolean;
  /* With someone who calms it, if it scares others. */
  isCalmed?: boolean;
  /* With someone who guards its prey against it. */
  isWatched?: boolean;
  /* With food it would eat. */
  isTempted?: boolean;
  /* On its way to the other shore by itself. */
  isFlyingAcross?: boolean;
  /* Its part in a loss. */
  lossRole?: LossRole["type"];
  /* What the weather makes the captain wear (0007). */
  outfit?: Outfit;
};

type Looks = Facts & {
  /* The one of its `markings` to draw. */
  marking: ReactNode;
  /* Which one, still counting on: for a hat that varies with it. */
  markingNumber: number;
};

/*
 * One of the items, in the same style and to the same contrast rule as the
 * faces players pick from (see AnimalFace), and never one of those (0002).
 * Pointed ears are part of the head's outline: as shapes of their own they look
 * stuck on.
 */
export type Picture = {
  /*
   * They tell two of a kind apart (0002). The first is the usual one, and there
   * are at least as many as a level has of the kind.
   */
  markings: readonly ReactNode[];
  /* Only for those drawn from the side; the rest face the front. */
  looksTowards?: "left" | "right";
  /* The whole drawing, with a marking between the coat and the face. */
  draw: (looks: Looks, svg: SVGProps<SVGSVGElement>) => ReactElement;
};
