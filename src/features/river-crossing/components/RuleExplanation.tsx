import {
  calmsScarer,
  CARRIERS,
  fearsCrowds,
  guardOf,
  guardsAgainst,
  isCompany,
  CAST,
  needsCompany,
  needsFood,
  pairsOf,
  isRider,
  isFood,
  isTheft,
  scaresOthers,
  shunsCompany,
  type Carrier,
  type EatingPair,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { guardOnLevel } from "@/features/river-crossing/engine/logic";
import { LOOKS } from "@/features/river-crossing/scenery";
import { cn } from "@/utils/cn";
import { ArrowLeft, Ban, Check, Heart } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Hull } from "./Hull";
import { BarredSeat } from "./BarredSeat";
import { CornSeat } from "./CornSeat";
import { Captain, ItemPicture, type LionState } from "./ItemPicture";
import { LevelStars } from "./LevelStars";
import { RidingSparrow } from "./RidingSparrow";
import { TripDot } from "./TripDot";
import { WarningSign } from "./WarningSign";

const { grass, sand, waters } = LOOKS.sunny;

/* When a pair can't be left together on a shore, and when it can. */
export function PairExplanation({
  level,
  pair,
}: {
  level: number;
  pair: EatingPair;
}) {
  const { t } = useTranslation();
  const guard = guardOnLevel(level, pair);
  const { eater, prey } = pair;

  return (
    <ul className="flex flex-col gap-3">
      <Situation
        scene={<ShoreScene kinds={[eater, prey]} />}
        mark={<WarningSign className="text-destructive" />}
        text={t(`riverCrossing.eats.${pair.key}`)}
      />
      <BoatIsHere kinds={[eater, prey]} />
      {guard && (
        <Situation
          scene={<ShoreScene kinds={[eater, prey, guard]} />}
          mark={<Fine />}
          text={t(`riverCrossing.guards.${guard}`)}
        />
      )}
      {isTheft(pair) && <ThiefSituations />}
    </ul>
  );
}

/* A thief stays honest while an animal is there, whoever it is, but food sees nothing (0005). */
function ThiefSituations() {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={<ShoreScene kinds={["raccoon", "corn", "cat"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.raccoon")}
      />
      <Situation
        scene={<ShoreScene kinds={["raccoon", "corn", "cheese"]} />}
        mark={<WarningSign className="text-destructive" />}
        text={t("riverCrossing.help.raccoonFood")}
      />
    </>
  );
}

export function ChickExplanation() {
  return (
    <ul className="flex flex-col gap-3">
      <ChickSituations />
    </ul>
  );
}

/* The chick needs an animal beside it in the boat, but not ashore (0005). */
function ChickSituations() {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="chick" className="size-[1em]" />
            <span className="m-[0.06em] grid size-[0.88em] place-items-center rounded-full border-2 border-dashed border-sky-950/75 bg-white">
              <Heart className="size-1/2 fill-current text-pink-500" />
            </span>
          </BoatScene>
        }
        mark={<Heart className="fill-current text-pink-500" />}
        text={t("riverCrossing.help.chick")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="chick" className="size-[1em]" />
            <ItemPicture kind="sheep" className="size-[1em]" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.chickFriend")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="chick" className="size-[1em]" />
            <span className="relative size-[1em]">
              <ItemPicture kind="corn" className="size-full" />
              <BarredSeat />
            </span>
          </BoatScene>
        }
        mark={<Ban className="stroke-3 text-destructive" />}
        text={t("riverCrossing.help.chickFood")}
      />
      <Situation
        scene={<ShoreScene kinds={["chick"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.chickAshore")}
      />
    </>
  );
}

export function DonkeyExplanation() {
  return (
    <ul className="flex flex-col gap-3">
      <DonkeySituations />
    </ul>
  );
}

/* The donkey needs corn beside it in the boat, but not ashore (0005). */
function DonkeySituations() {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="donkey" className="size-[1em]" />
            <CornSeat className="m-[0.06em] size-[0.88em] border-2 border-sky-950/75" />
          </BoatScene>
        }
        mark={<Heart className="fill-current text-pink-500" />}
        text={t("riverCrossing.help.donkey")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="donkey" className="size-[1em]" />
            <ItemPicture kind="corn" className="size-[1em]" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.donkeyFed")}
      />
      <Situation
        scene={<ShoreScene kinds={["donkey"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.donkeyAshore")}
      />
    </>
  );
}

export function SkunkExplanation() {
  return (
    <ul className="flex flex-col gap-3">
      <SkunkSituations />
    </ul>
  );
}

/* The skunk wants no animal beside it in the boat, but food or a shore is fine (0005). */
function SkunkSituations() {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="skunk" className="size-[1em]" />
            <span className="relative size-[1em]">
              <ItemPicture kind="sheep" className="size-full" />
              <BarredSeat />
            </span>
          </BoatScene>
        }
        mark={<Ban className="stroke-3 text-destructive" />}
        text={t("riverCrossing.help.skunk")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="skunk" className="size-[1em]" />
            <span className="m-[0.06em] size-[0.88em] rounded-full border-2 border-dashed border-sky-950/75" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.skunkAlone")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="skunk" className="size-[1em]" />
            <ItemPicture kind="cheese" className="size-[1em]" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.skunkFood")}
      />
      <Situation
        scene={<ShoreScene kinds={["skunk", "sheep"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.skunkAshore")}
      />
    </>
  );
}

export function SparrowExplanation({ carrier }: { carrier: Carrier }) {
  return (
    <ul className="flex flex-col gap-3">
      <SparrowRides carrier={carrier} />
      <SparrowOnSeat />
    </ul>
  );
}

function SparrowRides({ carrier }: { carrier: Carrier }) {
  const { t } = useTranslation();

  return (
    <Situation
      scene={
        <BoatScene>
          <RidingSparrow carrier={carrier} className="h-[1em]" />
        </BoatScene>
      }
      mark={<Fine />}
      text={t(`riverCrossing.rides.${carrier}`)}
    />
  );
}

/* On nobody it sits like everyone else (0005). Comes after who it rides on. */
function SparrowOnSeat() {
  const { t } = useTranslation();

  return (
    <Situation
      scene={
        <BoatScene>
          <ItemPicture kind="sparrow" className="size-[1em]" />
          <ItemPicture kind="sheep" className="size-[1em]" />
        </BoatScene>
      }
      mark={<Fine />}
      text={t("riverCrossing.help.sparrowSeat")}
    />
  );
}

export function OwlExplanation() {
  return (
    <ul className="flex flex-col gap-3">
      <OwlSituations />
      <BoatIsHere kinds={["owl", "sheep", "hen"]} />
    </ul>
  );
}

/* The owl minds how many are left with it, not who, and no food (0005). */
function OwlSituations() {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={<ShoreScene kinds={["owl", "sheep", "hen"]} />}
        mark={<WarningSign className="text-destructive" />}
        text={t("riverCrossing.help.owl")}
      />
      <Situation
        scene={<ShoreScene kinds={["owl", "sheep"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.owlFriend")}
      />
      <Situation
        scene={<ShoreScene kinds={["owl", "corn", "cheese"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.owlFood")}
      />
    </>
  );
}

export function LionExplanation({ level }: { level: number }) {
  return (
    <ul className="flex flex-col gap-3">
      <LionSituations hasElephant={LEVELS[level].items.some(calmsScarer)} />
      <BoatIsHere kinds={["lion", "sheep", "hen"]} />
    </ul>
  );
}

/* The lion scares any animal, but no food, and none beside an elephant (0005). */
function LionSituations({ hasElephant }: { hasElephant: boolean }) {
  const { t } = useTranslation();

  return (
    <>
      <Situation
        scene={<ShoreScene kinds={["lion", "sheep", "hen"]} />}
        mark={<WarningSign className="text-destructive" />}
        text={t("riverCrossing.help.lion")}
      />
      {hasElephant && <CalmLion />}
      <Situation
        scene={<ShoreScene kinds={["lion", "corn", "cheese"]} />}
        mark={<Fine />}
        text={t("riverCrossing.help.lionFood")}
      />
    </>
  );
}

function CalmLion() {
  const { t } = useTranslation();

  return (
    <Situation
      scene={<ShoreScene kinds={["lion", "sheep", "elephant"]} />}
      mark={<Fine />}
      text={t("riverCrossing.guards.elephant")}
    />
  );
}

function BoatIsHere({ kinds }: { kinds: readonly ItemKind[] }) {
  const { t } = useTranslation();

  return (
    <Situation
      scene={<ShoreScene kinds={kinds} isBoatHere />}
      mark={<Fine />}
      text={t("riverCrossing.help.boatHere")}
    />
  );
}

/* Everyone in the game: the captain is a person, not an item. */
export type Character = ItemKind | "captain";

/* What someone does and has to watch out for, on any level. */
export function CharacterFacts({ character }: { character: Character }) {
  const { t } = useTranslation();
  if (character === "captain") return <CaptainFacts />;

  return (
    <ul className="flex flex-col gap-3">
      {pairsOf(character).map((pair) => {
        const { key, eater, prey } = pair;
        const guard = guardOf(pair);

        return (
          <Fragment key={key}>
            {(eater === character || prey === character) && (
              <Situation
                scene={<ShoreScene kinds={[eater, prey]} />}
                mark={<WarningSign className="text-destructive" />}
                text={t(`riverCrossing.eats.${key}`)}
              />
            )}
            {guard && (
              <Situation
                scene={<ShoreScene kinds={[eater, prey, guard]} />}
                mark={<Fine />}
                text={t(`riverCrossing.guards.${guard}`)}
              />
            )}
          </Fragment>
        );
      })}
      {pairsOf(character).some(isTheft) && <ThiefSituations />}
      {needsCompany(character) && <ChickSituations />}
      {shunsCompany(character) && <SkunkSituations />}
      {needsFood(character) && <DonkeySituations />}
      {fearsCrowds(character) && <OwlSituations />}
      {scaresOthers(character) && <LionSituations hasElephant />}
      {calmsScarer(character) && <CalmLion />}
      {(character === "cow" || character === "elephant") && (
        <Situation
          scene={
            <BoatScene>
              <ItemPicture kind={character} className="h-[1em]" />
            </BoatScene>
          }
          mark={<Fine />}
          text={t(`riverCrossing.help.${character}`)}
        />
      )}
      {CARRIERS.filter(
        (carrier) => isRider(character) || carrier === character,
      ).map((carrier) => (
        <SparrowRides key={carrier} carrier={carrier} />
      ))}
      {isRider(character) && <SparrowOnSeat />}
    </ul>
  );
}

function CaptainFacts() {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-col gap-3">
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="sheep" className="size-[1em]" />
            <ItemPicture kind="hen" className="size-[1em]" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.captain")}
      />
      <BoatIsHere kinds={["wolf", "sheep"]} />
      <Situation
        scene={<ShoreScene kinds={["wolf", "sheep"]} />}
        mark={<WarningSign className="text-destructive" />}
        text={t("riverCrossing.help.alone")}
      />
    </ul>
  );
}

/* What the dots count, and what turns one orange (0003). */
export function TripsExplanation() {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-col gap-3">
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="sheep" className="size-[1em]" />
            <ItemPicture kind="hen" className="size-[1em]" />
          </BoatScene>
        }
        mark={<TripDot state="made" />}
        text={t("riverCrossing.help.trips")}
      />
      <Situation
        scene={<DotsScene stars={3} />}
        mark={<Fine />}
        text={t("riverCrossing.help.threeStars")}
      />
      <Situation
        scene={
          <>
            {/* Back to the start, which is always on the left. */}
            <ArrowLeft className="ms-1 size-5 shrink-0 self-center stroke-3 text-sky-950" />
            <BoatScene>
              <ItemPicture kind="sheep" className="size-[1em]" />
              <ItemPicture kind="hen" className="size-[1em]" />
            </BoatScene>
          </>
        }
        mark={<TripDot state="wasted" />}
        text={t("riverCrossing.help.takenBack")}
      />
      <Situation
        scene={<DotsScene stars={2} hasExtraTrip />}
        mark={<TripDot state="wasted" />}
        text={t("riverCrossing.help.tripTooMany")}
      />
    </ul>
  );
}

type DotsSceneProps = { stars: number; hasExtraTrip?: boolean };

/* A won level's dots, above the stars they earn. Spans, to fit in a `<p>`. */
export function DotsScene({ stars, hasExtraTrip = false }: DotsSceneProps) {
  return (
    <span className="flex grow flex-col items-center justify-center gap-1 bg-card">
      <span className="flex gap-1">
        <TripDot state="made" />
        <TripDot state="made" />
        <TripDot state="made" />
        {hasExtraTrip && <TripDot state="wasted" />}
      </span>
      <LevelStars stars={stars} starClassName="size-4" />
    </span>
  );
}

function Fine() {
  return <Check className="stroke-4 text-success" />;
}

type SituationProps = { scene: ReactNode; mark: ReactNode; text: string };

function Situation({ scene, mark, text }: SituationProps) {
  return (
    <li className="flex items-center gap-2">
      {/* Like the game's scene, it never mirrors. 1em is one item. */}
      <div
        dir="ltr"
        aria-hidden
        className="flex h-11 w-35 shrink-0 overflow-hidden rounded-lg text-[1.75rem] leading-none"
        style={{ backgroundColor: waters[0] }}
      >
        {scene}
      </div>
      <span aria-hidden className="shrink-0 *:size-5">
        {mark}
      </span>
      {text}
    </li>
  );
}

type ShoreSceneProps = { kinds: readonly ItemKind[]; isBoatHere?: boolean };

/* A shore with the river beside it, where the boat lies or has just left. */
function ShoreScene({ kinds, isBoatHere = false }: ShoreSceneProps) {
  // Two of a kind on their own can only be a quarrel: they face each other.
  const isQuarrel = kinds[0] === kinds[1];
  // Only matters to the owl: two others wake it.
  const animalCount = kinds.filter(isCompany).length;
  const isOwlAwake = !isBoatHere && animalCount > 2;
  let lion: LionState = "awake";
  if (kinds.some(calmsScarer)) lion = "calm";
  else if (!isBoatHere && animalCount > 1) lion = "roaring";
  // Two and an elephant take more than there is room for.
  const isTight = kinds.reduce((sum, kind) => sum + CAST[kind].seats, 0) > 3;

  return (
    <>
      <div
        className="flex grow items-center justify-center border-e-3"
        style={{ backgroundColor: grass, borderColor: sand }}
      >
        {kinds.map((kind, index) => (
          <ItemPicture
            key={index}
            kind={kind}
            marking={isQuarrel && index === 1 ? 1 : 0}
            owl={isOwlAwake ? "awake" : "asleep"}
            lion={lion}
            wolf={
              kinds.some((other) => guardsAgainst(other, kind))
                ? "watched"
                : "sly"
            }
            // Any other animal stops the raccoon, and nobody the donkey.
            isTempted={
              kinds.some(isFood) && (kind !== "raccoon" || animalCount === 1)
            }
            className={cn(
              isTight ? "h-[0.75em]" : "h-[1em]",
              isQuarrel && index === 0 && "-scale-x-100",
            )}
          />
        ))}
      </div>
      <div className="flex w-[1.75em] shrink-0 items-center justify-center">
        {isBoatHere && <Boat />}
      </div>
    </>
  );
}

function BoatScene({ children }: { children: ReactNode }) {
  return (
    <div className="flex grow items-center justify-center">
      <Boat>{children}</Boat>
    </div>
  );
}

/* The captain and up to two passengers, in the proportions of the scene. */
function Boat({ children }: { children?: ReactNode }) {
  return (
    <div className="relative flex h-[1.15em]">
      <Captain className="size-[1em]" />
      {children}
      <Hull
        seats={children ? 2 : 0}
        className="absolute inset-x-[-0.35em] top-[0.7em] h-[0.45em] w-[calc(100%+0.7em)]"
      />
    </div>
  );
}
