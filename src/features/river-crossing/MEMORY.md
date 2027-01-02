# River Crossing

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision records 0005 (levels and
animals), 0007 (the living scene) and 0008 (the hint).
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/river-crossing`: ferry everyone over; a shore the boat leaves is checked for eating pairs.
A _level_ is a _puzzle_ (who is there, the seats, who starts across) with a number, its fewest trips and a
score (`GLOSSARY.md`). The rules take a puzzle, never a level number, so a rule's test names its own animals.
The machine, the saved game and the progress keep the number.

In `engine/`: `cast.ts` (who there is, their traits, who eats whom), `logic.ts` (the rules), `levels.ts` (261 levels), `rules.ts` (which
rules a puzzle has, to show them), `machine.ts` (playing → sailing → playing | won, or
playing → lost), `hint.ts`, `sceneModel.ts` (what there is to show), and `analysis.ts` with
`levelsDoc.ts`, which measure the levels. Beside it: `progress.ts` (saved progress), the looks,
the sounds and the UI.

**Made to be ported** (the owner's wish, 2026-12-29): another project should be able to take the rules,
levels and flow, and draw them its own way, in 2D or 3D, also with another theme such as a
logistics company. For that:

- Copy `engine/`, and `random.ts`, `difficulty.ts` and `seededRandom.ts` (only for tests) from
  `game-shell/`. It needs `xstate` and nothing else. A lint rule (`oxlint.config.mts`) stops it from
  importing more.
- A UI sends the machine's events and draws `sceneModelOf`: who is where, and each item's part in a
  loss (`lossRole`). The model never holds a picture, a place in the window, a text or a time.
- An item's kind is only an id to the engine, so "wolf" can be drawn as anything. To have other
  rules too, change the traits and pairs in `cast.ts`, the only place in the engine that knows who
  is who, and then `LEVELS`: the solver tests give each its new `minTrips` and `score`.
- So a new fact about the game goes in the model. `movement.ts` turns the model into cells: where
  everyone goes, which way they face and when, without React or CSS. `Scene.tsx` draws that.
- Easy to take and adapt is enough, not perfectly portable (the owner, 2026-12-29). So these stay:
  the loss timings are worked out in both `useLossStage.ts` and `useRiverCrossingSounds.ts`, and
  `RuleStrip` sits inside `Scene`.

## Rules and play

- 261 fixed levels, all open from the start (0005). `logic.test.ts`
  solves every level, so `minTrips`, `minBroughtBack` and `minCarried` (so the stars) are
  exact: 3 stars for the fewest trips with the fewest carried (0003), 2 for
  the fewest trips anyway, or up to two more with at most one more brought back, else 1.
- **Progress** is the best win: trips, items brought back, items carried and time (`progress.ts`).
  Older wins have no `carried` and are judged by who was brought back.
  `playedMs` is null for a game saved before time was kept, so it gets none.
- The game in play survives a reload (0009): `savedGame.ts` keeps one game
  (`puzzle:river-crossing-game`, by level id), saved while `playing`, dropped on a
  win or loss, and given to the machine as `input.game`. A new context field that
  should survive goes in `GameInProgress` (`machine.ts`).
- `/river-crossing?level=100` opens that level, also a locked one (0014): `levelLinkOf` and `linkedLevel` in
  `game-shell/levels.ts`. Each level on `/_debug/river-crossing/levels` is such a link. It is read only as the page opens.
- Everyone gets off by themselves on landing. A loss restarts the level:
  no undo (decided 2026-12-24).
- On levels with `startAcross` (ids `trade-…`) the two sides trade places (0005). A win is
  `isEveryoneHome`, never "everyone across", and the boat may end on either shore. Ask
  `isHomeShore` where someone belongs. `returns` has a number per trip: who was taken from home.
  `HomeSpot.tsx` draws the empty places, faint, on both shores (0002). `SwapArrow.tsx` teaches it
  on the first such level, `SWAP_LESSON_LEVEL` in `levels.ts`, until that is won (0001).
- On levels with `startHome` (ids `home-…`) some start across and belong there: helpers to fetch (0005). Only
  `itemsStartingAcross` and `analysis.ts` know of them; for the rest the level is like any other, without faded pictures.
  `analysis.test.ts` checks that the fewest trips need their help.
- A loss is a `Loss` (`findLoss` in `logic.ts`): a pair (`findEaten`), or a crowd that wakes
  the owl (`fearsCrowds`). Check a shore with `findLoss`, never with `findEaten` alone. The
  owl sleeps until it flies off (0002), also from the lion: `startled`, then `fliesOff`.
  Until then it only nods as it is tapped in or out of the boat (`nod.ts`, 0007).
  Whoever has `flies` in `cast.ts` (the owl, the sparrow) does that where others flee; `Wings.tsx`.
- The animals' own rules (0005) in code: `guard` on a pair in `EATING_PAIRS` (the
  dog for the sheep, a goose for another goose), `isTheft` (the raccoon: any other animal is a guard), `isChase` (the cat, one of
  two roosters, and the elephant, scared by a mouse, run out of the scene on a loss), `isQuarrel` (a pair of one kind
  takes two of it), and `needsCompany` (chick; only animals are company,
  `isCompany`), `shunsCompany` (skunk, which sails with food only) and `needsFood` (donkey), which make
  `whyStuck` grey out the sail button. The donkey's wish is a seat with corn in it (`CornSeat.tsx`), or, once the
  boat is full, a small one on the donkey. The picture is always corn, so a donkey level has no other food (tested).
- The sparrow rides on the cow or the elephant in the boat (0005, `rideOf`), so `seatsTaken` is only
  for the boat; a shore counts places with `placesTaken`. `placeOf` in `movement.ts` puts it on the
  back (`RIDER_SPOTS`, one for each), and `boatMotionOf` makes the two rock as one. The rules show
  `RidingSparrow.tsx` with the one on the level. Another `Carrier` needs a spot
  there and a text in `riverCrossing.rides`, or the typecheck fails.
- The kangaroo hides a small animal ashore (0005, `hideOf` in `logic.ts`, asked by `findLoss`): it follows from who
  stands on a shore the boat has left, so nothing is saved. In the scene model its `carrier` is the kangaroo, with no
  `seat`, from the boat's leaving to its landing (a little sooner on the screen: `useIsLanding.ts`). The scene draws it on top, without its disc and cut off along the
  pouch's rim (`IN_POUCH` in `Pouched.tsx`, `POUCH_SPOT`): change them together with the pouch in `pictures/kangaroo.tsx`.
  The jump (0007) is split: the button's transition goes there and shrinks, so a tap in the air can send it elsewhere,
  and `pouch-jump` (`index.css`) on the span inside adds the arc, the disc that fades and the rim. Its last shape is `IN_POUCH`.
  `usePouchJumps.ts` says who jumps just now. `/_debug/river-crossing/animations` plays it, and finds its levels itself.
  `analysis.ts` has the rule too, in its own way. A new small animal only needs `isSmall` in `cast.ts`.
  The catalog's list of them (`SmallAnimals`) follows from it.
- The budgie flies to the other shore by itself (0005, `flyersFrom` in `logic.ts`; `findLoss` leaves it out). `depart` in the
  machine moves it in `crossed` at once, and `flown` names it until the boat lands, for the scene (`isFlyingAcross`)
  and the sound. So a trip can't always be undone by sailing back: `hint.ts` looks for who flew (of several, some may have been there before), `analysis.ts` has the
  rule in its own way, and a test checks that no budgie level can leave a player stuck.
- A tap that isn't allowed is kept as `refusedTap` in the machine (not saved) until the
  next move; a second one on the same item, or on the grey sail button, shakes it (0001, `shake.ts`).
- The hint (0008): `hint.ts` works out the best next trip from any position,
  and `pointersFor` what to tap for it. The machine only keeps whether a hint
  is earned (`isHintOffered`) and shown. The choice in Settings (`hintMode`) isn't in it: `RiverCrossing.tsx`
  draws `shownContext`, where that choice decides on the light bulb, but saves `context`. Its orange ring is a fixed `amber-600`, not `warning`,
  which is yellow in dark mode while the scene keeps its colours.

## Levels and difficulty

- Which levels, in what order and with whom: 0005. `analysis.test.ts` and
  `logic.test.ts` check most of its rules. A kind has no maximum (0005), but
  a level with more of one than it has markings (`markingCountOf`, tested) needs new ones drawn first.
- No level has more than five of a kind yet. `placeLineUp` (`shoreLayout.ts`) keeps a kind in one row, so six
  are wider than an upright phone's shore: let a kind wrap first. With two kangaroos both would move as one catches (`Scene.tsx`).
- The `score` (0005: choice, trips and who is brought back) is stored in `LEVELS` and checked by `analysis.test.ts`. The recommended
  age follows from it (`minAgeOf` in `levels.ts`) and is only in the "?" help. 5+ and 8+ come
  from similar puzzles, 6+ (from a score of 4) is the owner's choice, 10+ and 12+ are a guess.
- Difficulty (0005): `analysis.ts` measures a level, `levelsDoc.ts` writes
  `docs/river-crossing/levels.md`; the maths is in `theory.md` beside it, and a test of the order with
  simulated players in `simulation.md`.
  After changing a level: `pnpm test:run analysis -u`. Neither file is in
  the app's bundle.
- Cabbage is corn by another look, on 14 levels where only the sheep or the goat eats (0005). To swap a food,
  change `items` in place: a saved game keeps items by index. A new food needs no sound (`isFood`).
- The goat is the sheep by another look and voice, on 19 levels (0005), on 51, 54, 61 and 135 beside one
  sheep, where each rule they share takes two signs. Swapping
  one for the other changes no score, but a level's id may name the sheep, and tests and
  `scripts/generate-social-preview.ts` tap by name.
- With two seats and no food a cow plays like a skunk, so `analysis.ts` treats whoever fills
  the boat as sailing alone, but for a cow or an elephant with a sparrow. Without corn, two roosters play like a mouse and
  its cheese, which the fingerprint doesn't see.
- `mazeOf` (`analysis.ts`) does: it compares the positions and safe trips of two puzzles,
  whatever their rules, and `analysis.test.ts` allows no two levels the same maze but 5 and 12.
- No level has a `number` of its own now. The
  level map can still show open places (0014), for a last level that gets one.
- **Adding levels:** never wait for anyone to play or approve them, and reorder levels freely (0005). Pick for variety: few best
  solutions, several kinds that come back, no shape there already and no twin of another level. What
  is unused is counted in `theory.md` ("What is left for more levels"). Trading places does best.
  The number of levels is also in `README.md` (twice), `src/app/seo.ts`, 0005 and the root `MEMORY.md`,
  and a removed id goes on the list in 0005.
- A new level moves the ones after it: `e2e/river-crossing-one-row.spec.ts` has
  two level numbers to update, `river-crossing-run.spec.ts`, `river-crossing-trade.spec.ts`, `river-crossing-refused.spec.ts`,
  `river-crossing-sparrow.spec.ts`, `river-crossing-owl.spec.ts` and `river-crossing-hop.spec.ts` one.

## The board

- Who eats whom is the same on every level. A shore is two rows
  of five, or in a landscape window one row of up to nine (0005, `ONE_ROW_QUERY` in
  `Scene.tsx`). A short upright phone has six columns (`SHORT_PHONE_QUERY`).
- The line-up is drawn at every start (`drawLineUp`, 0005), one kind side by
  side. The machine keeps only the order; `placeLineUp` (`shoreLayout.ts`) makes rows of it for
  the window. Items keep their index in the level.
- Sizes in the scene are in cells (`cells()`, `--cell`), never in bare `cqw`:
  the scene's width in cells follows from the window (`sceneColumns`). The
  boat and the items stand in a centred box of `columns` cells, so only the
  scenery stretches.
- A cell's size is capped by window height (`--cell` in `Scene.tsx`), so the whole
  page fits from 360×640 up; gaps tighten below 688px (`short:`). It counts on
  the rule strip taking one line: the signs shrink on crowded levels
  (`RuleStrip.tsx`). `e2e/river-crossing-fit.spec.ts` checks every level.
- The sail button (0001, `SailButton.tsx`) is on the water ahead of the
  boat, not in the dock. It pulses once the boat is full, and after a tap on someone on the
  far shore (`isBoatCalled`). It is hidden, not
  removed, while sailing, so it keeps keyboard focus. Its picture is the scene's
  own boat in one colour (0002, `BoatIcon.tsx`).
- The dock isn't sticky while playing (`isDockSticky`): it covered the sail
  button on 12 levels at 375×553. It sticks once a level ends.
- Level 1 teaches the controls until it is won (`isTeaching` in `RiverCrossing.tsx`, 0001): `TapFinger.tsx` taps what
  `pointersFor` says, and the sail button isn't there until the sheep is aboard. So a browser test that opens the
  game as a new player should wait for the sheep, not for the sail button.
- Touches on the items and the sail button (0001) get their click from `useTouchTaps` (`src/utils/`) as the finger lifts, as
  browsers only click for a lone finger that holds still. It needs their `touch-none`: otherwise the
  browser takes a slide for scrolling, and cancels it. Two fingers are faster:
  the "?" help says so where `canTwoSail` (`logic.ts`) and the device has a touchscreen (CSS only).
- Items are one button each, moved by CSS transitions, so they keep
  keyboard focus. The boat and its passengers must share one duration.
- **Which rules a level has**, in what order, and which one a loss broke: `rulesOf` and `isBrokenBy` in
  `engine/rules.ts`. The strip, the "?" help, the explanations, the catalog and the result all draw that
  list; `ruleTexts.ts` has the words. A new type of rule fails the typecheck until it has a sign, a text and an
  explanation. Only `levelsDoc.ts` has to be remembered.
- In the explanations, a picture of a shore gets its tick or warning from the game's own rules
  (`ShoreSituation`). Those of the boat are set by hand, as a heart is a wish.
- A sign in the rule strip opens its explanation (`RuleExplanation.tsx`,
  0001). The strip inside the "?" help is only a picture, so that no popover
  opens from another.
- The trip dots in the dock open `TripsExplanation` in the same way: what a
  dot is, and the two things that turn one orange. The "?" help has one row.
  A trip too many is orange at once, a needless passenger only in the result's dots
  (`WonTrips`, 0003): `needlessTrips` in `hint.ts` finds the trip from the context's `loads`.
  Below 390px a level of more than 13 trips has smaller dots, so that its target fits one row;
  15 is the most that fits like that.
- The catalog (`CharacterCatalog.tsx`, 0001): a book beside the name, in
  `GameLayout`'s `catalog` slot, shown once any level is won.
  Its cards follow from `EATING_PAIRS` (`pairsOf`), so a new pair or animal
  shows up by itself.

## Pictures and movement

- The scene is alive (0007). `scenery.ts` draws a look per level (`useLooks.ts`
  keeps it on a restart; the machine knows nothing of it); `Landscape.tsx`, `Decorations.tsx`,
  `VisitorPicture.tsx` and `Weather.tsx` show it. Keyframes are in
  `src/index.css`.
- Small creatures that cross the goal's shore share `ShoreWalker`, and what floats by shares
  `Drifters` (`VisitorPicture.tsx`). A look's `landmark` (`Snowman.tsx`) is drawn at most once
  per scene. Its scarf, the flowers, the grass, the stones, the mushrooms, the fish and the butterfly have a shade between two colours, like a coat (`coats.ts`). `WaterLilies.tsx` has fixed places, clear of the boat and the sail button.
- Which duck comes by follows from the weather (0007, `DuckPicture.tsx`): four of one outline.
- `/_debug/river-crossing/scenery` shows what varies in the scene, close up. A new duck must be added to its list.
- The duck dives for the boat (0007): `duckDive.ts` works out when, from the clock of its CSS
  animation, so its numbers must match `swim-past` in `index.css`.
- A loss plays out in stages (0007, `useLossStage.ts`): waiting for the boat, the warning
  sign on the eater (`AlertSign.tsx`), the strike. Only the scene knows them: the machine
  is in `lost` at once, so nothing waits. Move things on a loss by `strike`, not `loss`.
- `findLossSetups` (`src/debug/riverLosses.ts`) lists who does what to whom, 41 losses, for
  `/_debug/river-crossing/losses` and the tests of how a loss looks (`riverLosses.test.tsx`,
  `e2e/river-crossing-losses.spec.ts`). A new animal joins by itself; a new way to leave needs a rule there.
- The lion's roar (0007) is `roaring` in `index.css`, on the picture and its `mane` and `mouth`
  parts. Its breath must last as long as `ROAR_DELAY_MS` (`machine.ts`), which the sound waits.
- The boat's roof (`Roof.tsx`) shows when the look has a `fall`. It shares one
  rocking element with the hull; the sail button comes after both.
- The post beside the captain (0002) shows with a dangerous animal aboard: `DANGEROUS_KINDS` in `Scene.tsx`.
  It only changes the picture, so it isn't in `cast.ts`. A new animal that looks dangerous goes on that list.
- One transform per element: the button moves between shore and boat, the
  span inside rocks (`afloat`), the picture hops, `data-part` groups in the
  drawing tilt and blink (only inside `alive`).
- Seats, passengers and hull rock as one because they start together. Items
  ashore run the same animation at zero strength for that reason.
- Move whole elements, not shapes inside an SVG: Safari left white marks
  beside the flag. The faces are the exception, checked on iOS.
- The captain is a person (0002). The help says "the boat sails away", which
  needs no gendered word for the captain in any language. The three outfits
  are in `OUTFITS` (`Captain.tsx`); the look's `fall` picks one (0007).
- The wolf's eyes are white while a dog is with it (0002): `isWatched` in the model, `--wolf-eyes` in
  the drawing. The rules' small scenes do the same. The raccoon turns sly while it is alone
  ashore with food, and the donkey's ears go back while it is ashore with corn: `isTempted`, `SLY_FACE`.
- An animal drawn from the side needs `looksTowards` in its picture, so that it turns to run
  forwards on a loss (0002). `movement.test.ts` checks it on every loss, and has its own list of who is drawn so.
- Two of a kind differ in markings, and a little in colour (0002). `drawCoats`
  (`scenery.ts`) draws both as numbers per item: `coats.ts` turns the shade
  into `--coat`, which the drawings use with the usual colour as fallback, and
  `ItemPicture` counts the marking around the kind's `markings`.
- The budgie's four looks differ in every colour, so the signs and the help show the one in the game (0002): the
  page gives its marking in `BudgieMarkingContext`, which `ItemPicture` and `SideWing` fall back on.
- In snow the elephant has a winter look (0007): the scene passes the captain's `outfit`, and `elephant.tsx`
  picks from `ELEPHANT_WINTER_LOOKS` by the same `marking` as the ear, so nothing more is saved.
  Keep their number without a common factor with its seven markings, or some pairs never come.
  The same goes for the cow's `COW_BEANIES` and its two markings. In rain the cow has a hat
  (`COW_RAIN_HATS`) and the cat is grumpy (`GRUMPY_EYES`).
- `sortKinds.ts` puts a list of kinds in order: by seats, then by weight, with the food first,
  an eater after everyone it eats (the wolf after the sheep) and the lion (`scaresOthers`) last of those with one seat. The
  catalog and the debug pages of icons and levels use it. A new animal needs a weight there, or the typecheck fails.
- **One file per kind** in `components/pictures/`: a `Picture` (`picture.ts`) has its markings, the way it
  looks if drawn from the side, and `draw`. It is told what is true of the item (`Facts`: `isTempted`,
  `lossRole`, the `outfit` for the weather) and picks its own face. A new fact goes in `Facts` and through `ItemPicture`.
- An animal here is never one that has only a face (0002): `CAST` and `ANIMALS` share no
  key (tested).

## Sound and README

- `useRiverCrossingSounds.ts` plays them (0006). A restart must cancel all of a loss
  (`lossSounds`), which waits for the warning sign (0007, `ALERT_DELAY_MS`).
- A new animal needs an entry in `VOICE_CLIPS`, or the typecheck fails.
  `/_debug/river-crossing/sounds` plays every clip.
- `pnpm everyone-picture` retakes `everyone.png` in the README (`docs/river-crossing/images/`) from
  the catalog: run it after a new animal or a visible change to one. `pnpm readme-screenshots`
  retakes the other four: run it when the page, or a level in them (58, 116 and 221), looks different.
  A new animal also needs a name in the `alt` of `everyone.png`, and a line in the README's list if it has
  a rule of its own. Who eats whom isn't listed there (the owner, 2027-01-02: a wall of text).

## Next up

- [ ] Once a second game has sound: move this game's clips out of `game-shell/sound.ts`, which then only plays.
- [ ] Only if there is free access: read Jeffries, Polson, Razran and Atwood (1977) and set the simulated
      players' dials by it. Its abstract is used already. Don't look for more papers.
