import {
  calmsScarer,
  carriesRider,
  CAST,
  guardOf,
  guardsAgainst,
  isRider,
  isSmall,
  isTheft,
  pairsOf,
  sendsAcross,
  type Carrier,
  type ItemKind,
  type KindWith,
} from "@/features/river-crossing/engine/cast";
import {
  culpritOf,
  findLoss,
  hideOf,
  isTempted,
  type Loss,
} from "@/features/river-crossing/engine/logic";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  isAboutShore,
  ruleKeyOf,
  rulesOf,
  type Rule,
} from "@/features/river-crossing/engine/rules";
import { LOOKS } from "@/features/river-crossing/scenery";
import { sortKinds } from "@/features/river-crossing/sortKinds";
import { getIntlLocale } from "@/i18n/languages";
import { cn } from "@/utils/cn";
import { ArrowLeft, Ban, Check, Heart, Shield } from "lucide-react";
import { Fragment, type ReactElement, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Hull } from "./Hull";
import { BarredSeat } from "./BarredSeat";
import { Captain } from "./Captain";
import { CornSeat } from "./CornSeat";
import { ItemPicture } from "./ItemPicture";
import { LevelStars } from "./LevelStars";
import { Pouched } from "./Pouched";
import { RidingSparrow } from "./RidingSparrow";
import { TripDot } from "./TripDot";
import { SideWing } from "./Wings";
import { WarningSign } from "./WarningSign";

const { grass, sand, waters } = LOOKS.sunny;

/* What a tap on a rule's sign opens: when it is broken, and when it isn't. */
export function RuleExplanation({ rule }: { rule: Rule }) {
  return (
    <ul className="flex flex-col gap-3">
      <RuleSituations rule={rule} />
      {/* A pair shows this itself, before who keeps it apart. */}
      {isAboutShore(rule) && rule.type !== "pair" && (
        <BoatIsHere kinds={[rule.kind, "sheep", "hen"]} />
      )}
      {rule.type === "fliesAcross" && (
        <BoatIsHere kinds={[rule.senders[0], rule.kind]} />
      )}
      {rule.type === "rides" && <SparrowOnSeat />}
    </ul>
  );
}

function RuleSituations({ rule }: { rule: Rule }): ReactElement {
  switch (rule.type) {
    case "pair":
      return <PairSituations rule={rule} />;
    case "needsCompany":
      return <ChickSituations />;
    case "shunsCompany":
      return <SkunkSituations />;
    case "needsFood":
      return <DonkeySituations />;
    case "rides":
      return <SparrowRides carrier={rule.carrier} />;
    case "hides":
      return <KangarooSituations small={rule.small} />;
    case "fliesAcross":
      return <BudgieFlies sender={rule.senders[0]} />;
    case "crowd":
      return <OwlSituations />;
    case "scare":
      return <LionSituations hasElephant={rule.calmer !== null} />;
  }
}

/* When a pair can't be left together on a shore, and when it can. */
function PairSituations({ rule }: { rule: Extract<Rule, { type: "pair" }> }) {
  const { t } = useTranslation();
  const { pair, guard } = rule;
  const { eater, prey } = pair;

  return (
    <>
      <ShoreSituation
        kinds={[eater, prey]}
        text={t(`riverCrossing.eats.${pair.key}`)}
      />
      <BoatIsHere kinds={[eater, prey]} />
      {guard && (
        <ShoreSituation
          kinds={[eater, prey, guard]}
          text={t(`riverCrossing.guards.${guard}`)}
        />
      )}
      {isTheft(pair) && <ThiefSituations />}
    </>
  );
}

/* A thief stays honest while an animal is there, whoever it is, but food sees nothing (0005). */
function ThiefSituations() {
  const { t } = useTranslation();

  return (
    <>
      <ShoreSituation
        kinds={["raccoon", "corn", "cat"]}
        text={t("riverCrossing.help.raccoon")}
      />
      <ShoreSituation
        kinds={["raccoon", "corn", "cheese"]}
        text={t("riverCrossing.help.raccoonFood")}
      />
    </>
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
      <ShoreSituation
        kinds={["chick"]}
        text={t("riverCrossing.help.chickAshore")}
      />
    </>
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
      <ShoreSituation
        kinds={["donkey"]}
        text={t("riverCrossing.help.donkeyAshore")}
      />
    </>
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
      <ShoreSituation
        kinds={["skunk", "sheep"]}
        text={t("riverCrossing.help.skunkAshore")}
      />
    </>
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

type HidesRule = Extract<Rule, { type: "hides" }>;

/* One small animal hides in the pouch ashore, but sits by itself in the boat (0005). */
function KangarooSituations({ small }: Pick<HidesRule, "small">) {
  const { t } = useTranslation();

  return (
    <>
      <ShoreSituation
        kinds={["cat", "mouse", "kangaroo"]}
        text={t("riverCrossing.help.kangaroo")}
      />
      {small.length > 1 && <SmallAnimals kinds={small} />}
      <ShoreSituation
        kinds={["cat", "mouse", "mouse", "kangaroo"]}
        text={t("riverCrossing.help.kangarooOne")}
      />
      <ShoreSituation
        kinds={["corn", "hen", "kangaroo"]}
        text={t("riverCrossing.help.kangarooFood")}
      />
      <Situation
        scene={
          <BoatScene>
            <ItemPicture kind="mouse" className="size-[1em]" />
            <ItemPicture kind="kangaroo" className="size-[1em]" />
          </BoatScene>
        }
        mark={<Fine />}
        text={t("riverCrossing.help.kangarooBoat")}
      />
    </>
  );
}

/* Who fits in the pouch, with the shield of the rule's sign (0002). */
function SmallAnimals({ kinds }: { kinds: readonly ItemKind[] }) {
  const { t, i18n } = useTranslation();
  const sorted = sortKinds(kinds);
  const names = sorted.map((kind) => t(`riverCrossing.items.${kind}`));

  return (
    <Situation
      scene={
        <div
          className="flex grow items-center justify-center"
          style={{ backgroundColor: grass }}
        >
          {sorted.map((kind) => (
            <ItemPicture key={kind} kind={kind} className="size-[1em]" />
          ))}
        </div>
      }
      mark={<Shield className="fill-success text-success" />}
      text={new Intl.ListFormat(getIntlLocale(i18n.language)).format(names)}
    />
  );
}

/* For one of the small ones, which the rest of its facts don't say it is. */
function HidesInPouch({ kind }: { kind: KindWith<"isSmall"> }) {
  const { t } = useTranslation();

  return (
    <ShoreSituation
      kinds={[kind, "kangaroo"]}
      text={t("riverCrossing.help.kangaroo")}
    />
  );
}

/* From whoever sends it over the river to the other shore, and all is well (0005). */
function BudgieFlies({ sender }: { sender: KindWith<"sendsAcross"> }) {
  const { t } = useTranslation();
  const shore = "flex w-[1.35em] shrink-0 items-center justify-center";

  return (
    <Situation
      scene={
        <>
          <div
            className={cn(shore, "border-e-3")}
            style={{ backgroundColor: grass, borderColor: sand }}
          >
            <ItemPicture kind={sender} className="size-[1em]" />
          </div>
          <div className="flex grow items-center justify-center">
            <span className="relative size-[1em]">
              <SideWing bird="budgie" isFar />
              <ItemPicture
                kind="budgie"
                isFlyingAcross
                className="relative size-full"
              />
              <SideWing bird="budgie" />
            </span>
          </div>
          <div
            className={cn(shore, "border-s-3")}
            style={{ backgroundColor: grass, borderColor: sand }}
          />
        </>
      }
      mark={<Fine />}
      text={t("riverCrossing.help.budgie")}
    />
  );
}

/* The owl minds how many are left with it, not who, and no food (0005). */
function OwlSituations() {
  const { t } = useTranslation();

  return (
    <>
      <ShoreSituation
        kinds={["owl", "sheep", "hen"]}
        text={t("riverCrossing.help.owl")}
      />
      <ShoreSituation
        kinds={["owl", "sheep"]}
        text={t("riverCrossing.help.owlFriend")}
      />
      <ShoreSituation
        kinds={["owl", "corn", "cheese"]}
        text={t("riverCrossing.help.owlFood")}
      />
    </>
  );
}

/* The lion scares any animal, but no food, and none beside an elephant (0005). */
function LionSituations({ hasElephant }: { hasElephant: boolean }) {
  const { t } = useTranslation();

  return (
    <>
      <ShoreSituation
        kinds={["lion", "sheep", "hen"]}
        text={t("riverCrossing.help.lion")}
      />
      {hasElephant && <CalmLion />}
      <ShoreSituation
        kinds={["lion", "corn", "cheese"]}
        text={t("riverCrossing.help.lionFood")}
      />
    </>
  );
}

function CalmLion() {
  const { t } = useTranslation();

  return (
    <ShoreSituation
      kinds={["lion", "sheep", "elephant"]}
      text={t("riverCrossing.guards.elephant")}
    />
  );
}

function BoatIsHere({ kinds }: { kinds: readonly ItemKind[] }) {
  const { t } = useTranslation();

  return (
    <ShoreSituation
      kinds={kinds}
      isBoatHere
      text={t("riverCrossing.help.boatHere")}
    />
  );
}

/* Every rule there is that isn't about a pair. */
const OWN_RULES = rulesOf({ items: Object.keys(CAST) as ItemKind[] }).filter(
  (rule) => rule.type !== "pair",
);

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
              <ShoreSituation
                kinds={[eater, prey]}
                text={t(`riverCrossing.eats.${key}`)}
              />
            )}
            {guard && (
              <ShoreSituation
                kinds={[eater, prey, guard]}
                text={t(`riverCrossing.guards.${guard}`)}
              />
            )}
          </Fragment>
        );
      })}
      {pairsOf(character).some(isTheft) && <ThiefSituations />}
      {OWN_RULES.filter(({ kind }) => kind === character).map((rule) => (
        <RuleSituations key={ruleKeyOf(rule)} rule={rule} />
      ))}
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
      {carriesRider(character) && <SparrowRides carrier={character} />}
      {isRider(character) && <SparrowOnSeat />}
      {sendsAcross(character) && <BudgieFlies sender={character} />}
      {isSmall(character) && <HidesInPouch kind={character} />}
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
      <ShoreSituation
        kinds={["wolf", "sheep"]}
        text={t("riverCrossing.help.alone")}
      />
    </ul>
  );
}

/* What the dots count, and what turns one orange (0003). */
export function TripsExplanation({ level }: { level: number }) {
  const { t } = useTranslation();
  const flight = rulesOf(LEVELS[level]).find(
    (rule) => rule.type === "fliesAcross",
  );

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
        text={t("riverCrossing.help.sailedForNothing")}
      />
      {flight && (
        <>
          <Situation
            scene={
              <BoatScene>
                <ItemPicture kind={flight.kind} className="size-[1em]" />
              </BoatScene>
            }
            mark={<TripDot state="wasted" />}
            text={t("riverCrossing.help.sailedForNothing")}
          />
          <BudgieFlies sender={flight.senders[0]} />
        </>
      )}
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

type ShoreProps = { kinds: readonly ItemKind[]; isBoatHere?: boolean };

/* These left on a shore. The game's own rules say whether that goes well. */
function ShoreSituation({
  kinds,
  isBoatHere = false,
  text,
}: ShoreProps & { text: string }) {
  const loss = isBoatHere
    ? null
    : findLoss({ items: kinds }, [...kinds.keys()]);

  return (
    <Situation
      scene={<ShoreScene kinds={kinds} isBoatHere={isBoatHere} loss={loss} />}
      mark={loss ? <WarningSign className="text-destructive" /> : <Fine />}
      text={text}
    />
  );
}

/* A shore with the river beside it, where the boat lies or has just left. */
function ShoreScene({
  kinds,
  isBoatHere,
  loss,
}: ShoreProps & { loss: Loss | null }) {
  // Two of a kind on their own can only be a quarrel: they face each other.
  const isQuarrel = kinds[0] === kinds[1];
  const hide = isBoatHere ? null : hideOf({ items: kinds }, [...kinds.keys()]);
  // Two and an elephant take more than there is room for.
  const isTight = kinds.reduce((sum, kind) => sum + CAST[kind].seats, 0) > 3;

  return (
    <>
      <div
        className="flex grow items-center justify-center border-e-3"
        style={{ backgroundColor: grass, borderColor: sand }}
      >
        {kinds.map((kind, index) => {
          if (index === hide?.hidden) return null;

          const size = isTight ? "h-[0.75em]" : "h-[1em]";
          if (hide && index === hide.hider) {
            return (
              <Pouched
                key={index}
                hider={kind}
                hidden={kinds[hide.hidden]}
                className={cn(size, "aspect-square")}
              />
            );
          }

          return (
            <ItemPicture
              key={index}
              kind={kind}
              marking={isQuarrel && index === 1 ? 1 : undefined}
              isCalmed={kinds.some(calmsScarer)}
              isWatched={kinds.some((other) => guardsAgainst(other, kind))}
              isTempted={isTempted({ items: kinds }, [...kinds.keys()], index)}
              lossRole={loss && culpritOf(loss) === index ? "warns" : undefined}
              className={cn(size, isQuarrel && index === 0 && "-scale-x-100")}
            />
          );
        })}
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
