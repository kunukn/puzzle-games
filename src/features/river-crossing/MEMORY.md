# River Crossing

How this game is built and what is next for it. What all games share is in the
root `MEMORY.md`; why the game is as it is, in decision records 0005 (levels and
animals), 0007 (the living scene) and 0008 (the hint).
Update this file at the end of a session that worked on the game. Paths start at
the repo root, or in this folder.

`/river-crossing`: ferry everyone over; a shore the boat leaves is checked for eating pairs.
In `engine/`: `cast.ts` (who there is, their traits, who eats whom), `logic.ts` (rules, 200 levels), `machine.ts` (playing → sailing → playing | won, or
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
- So a new fact about the game goes in the model, and how it looks in `Scene.tsx`, which turns
  the model into cells (`shoreLayout.ts`, `geometry.ts`) and CSS.
- Easy to take and adapt is enough, not perfectly portable (the owner, 2026-12-29). So these stay:
  the loss timings are worked out in both `useLossStage.ts` and `useRiverCrossingSounds.ts`, and
  `RuleStrip` sits inside `Scene`.

## Rules and play

- 200 fixed levels, all open from the start (0005). `logic.test.ts`
  solves every level, so `minTrips` and `minBroughtBack` (so the stars) are
  exact: 3 stars for the fewest trips with no needless ferrying (0003), 2 for
  the fewest trips anyway, or up to two more with at most one more brought back, else 1.
- **Progress** is the best win: trips, items brought back and time (`progress.ts`).
  `playedMs` is null for a game saved before time was kept, so it gets none.
- The game in play survives a reload (0009): `savedGame.ts` keeps one game
  (`puzzle:river-crossing-game`, by level id), saved while `playing`, dropped on a
  win or loss, and given to the machine as `input.game`. A new context field that
  should survive goes in `GameInProgress` (`machine.ts`).
- Everyone gets off by themselves on landing. A loss restarts the level:
  no undo (decided 2026-12-24).
- On levels with `startAcross` (ids `trade-…`) the two sides trade places (0005). A win is
  `isEveryoneHome`, never "everyone across", and the boat may end on either shore. Ask
  `isHomeShore` where someone belongs. `returns` has a number per trip: who was taken from home.
  `HomeSpot.tsx` draws the empty places, faint, on both shores (0002). `SwapArrow.tsx` teaches it
  on the first such level, `SWAP_LESSON_LEVEL`, until that is won (0001).
- A loss is a `Loss` (`findLoss` in `logic.ts`): a pair (`findEaten`), or a crowd that wakes
  the owl (`fearsCrowds`). Check a shore with `findLoss`, never with `findEaten` alone. The
  owl sleeps until it flies off (0002), also from the lion: `startled`, then `fliesOff`.
  Whoever has `flies` in `cast.ts` (the owl, the sparrow) does that where others flee; `Wings.tsx`.
- The animals' own rules (0005) in code: `guard` on a pair in `EATING_PAIRS` (the
  dog for the sheep, a goose for another goose), `isChase` (the cat, one of
  two roosters, and the elephant, scared by a mouse, run out of the scene on a loss), `isQuarrel` (a pair of one kind
  takes two of it), and `needsCompany` (chick; only animals are company,
  `isCompany`) and `shunsCompany` (skunk, which sails with food only), which make `whyStuck` grey out the sail
  button.
- The sparrow rides on the cow or the elephant in the boat (0005, `rideOf`), so `seatsTaken` is only
  for the boat; a shore counts places with `placesTaken`. `positionOf` in `Scene.tsx` puts it on the
  back (`RIDER_SPOTS`, one for each), and `boatMotionOf` makes the two rock as one. The rules show
  `RidingSparrow.tsx` with the one on the level (`carrierOnLevel`). Another `Carrier` needs a spot
  there and a text in `riverCrossing.rides`, or the typecheck fails.
- A tap that isn't allowed is kept as `refusedItem` in the machine (not saved) until the
  next move; a second one on the same item shakes it (0001, `shake` in `Scene.tsx`).
- The hint (0008): `hint.ts` works out the best next trip from any position,
  and `pointersFor` what to tap for it. The machine only keeps whether a hint
  is earned (`isHintOffered`) and shown. The choice in Settings (`hintMode`) isn't in it: `RiverCrossing.tsx`
  draws `shownContext`, where that choice decides on the light bulb, but saves `context`. Its orange ring is a fixed `amber-600`, not `warning`,
  which is yellow in dark mode while the scene keeps its colours.

## Levels and difficulty

- Which levels, in what order and with whom: 0005. `analysis.test.ts` and
  `logic.test.ts` check most of its rules. A level has at most as many of a kind
  as there are markings (`markingCountOf`).
- The `score` (0005: choice, trips and who is brought back) is stored in `LEVELS` and checked by `analysis.test.ts`. The recommended
  age follows from it (`minAgeOf` in `logic.ts`) and is only in the "?" help. 5+ and 8+ come
  from similar puzzles, 6+ (from a score of 4) is the owner's choice, 10+ and 12+ are a guess.
- Difficulty (0005): `analysis.ts` measures a level, `levelsDoc.ts` writes
  `docs/river-crossing/levels.md`; the maths is in `theory.md` beside it.
  After changing a level: `pnpm test:run analysis -u`. Neither file is in
  the app's bundle.
- Cabbage is corn by another look, on 13 levels where only the sheep or the goat eats (0005). To swap a food,
  change `items` in place: a saved game keeps items by index. A new food needs no sound (`isFood`).
- The goat is the sheep by another look and voice, on 19 levels (0005), on 43, 45, 51 and 106 beside one
  sheep, where each rule they share takes two signs. Swapping
  one for the other changes no score, but a level's id may name the sheep, and tests and
  `scripts/generate-social-preview.ts` tap by name.
- With two seats and no food a cow plays like a skunk, so `analysis.ts` treats whoever fills
  the boat as sailing alone, but for a cow or an elephant with a sparrow. Without corn, two roosters play like a mouse and
  its cheese, which the fingerprint doesn't see.
- `mazeOf` (`analysis.ts`) does: it compares the positions and safe trips of two puzzles,
  whatever their rules, and `analysis.test.ts` allows no two levels the same maze but 5 and 12.
- The places before 200 are filled since 2026-12-30, so no level has a `number` of its own now. The
  level map can still show open places (0014), for a last level that gets one.
- A new level moves the ones after it: `e2e/river-crossing-one-row.spec.ts` has
  two level numbers to update, `river-crossing-run.spec.ts`, `river-crossing-trade.spec.ts` and
  `river-crossing-sparrow.spec.ts` one.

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
- Overlapping taps on the items (0001) get their click from `useOverlappingTaps`
  (`src/utils/`), as browsers only click for a lone finger. It needs the items'
  `touch-pan-x touch-pan-y`: with pinch-zoom allowed, the browser cancels drifting fingers.
  The sail button doesn't have it.
  The "?" help says so where `canTwoSail` (`logic.ts`) and the device has a touchscreen (CSS only).
- Items are one button each, moved by CSS transitions, so they keep
  keyboard focus. The boat and its passengers must share one duration.
- A sign in the rule strip opens its explanation (`RuleExplanation.tsx`,
  0001). The strip inside the "?" help is only a picture, so that no popover
  opens from another.
- The trip dots in the dock open `TripsExplanation` in the same way: what a
  dot is, and the two things that turn one orange. The "?" help has one row.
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
  per scene. `WaterLilies.tsx` has fixed places, clear of the boat and the sail button.
- The duck dives for the boat (0007): `duckDive.ts` works out when, from the clock of its CSS
  animation, so its numbers must match `swim-past` in `index.css`.
- A loss plays out in stages (0007, `useLossStage.ts`): waiting for the boat, the warning
  sign on the eater (`AlertSign.tsx`), the strike. Only the scene knows them: the machine
  is in `lost` at once, so nothing waits. Move things on a loss by `strike`, not `loss`.
- `findLossSetups` (`src/debug/riverLosses.ts`) lists who does what to whom, 36 losses, for
  `/_debug/river-crossing/losses` and the tests of how a loss looks (`riverLosses.test.tsx`,
  `e2e/river-crossing-losses.spec.ts`). A new animal joins by itself; a new way to leave needs a rule there.
- The lion's roar (0007) is `roaring` in `index.css`, on the picture and its `mane` and `mouth`
  parts. Its breath must last as long as `ROAR_DELAY_MS` (`machine.ts`), which the sound waits.
- The boat's roof (`Roof.tsx`) shows when the look has a `fall`. It shares one
  rocking element with the hull; the sail button comes after both.
- One transform per element: the button moves between shore and boat, the
  span inside rocks (`afloat`), the picture hops, `data-part` groups in the
  drawing tilt and blink (only inside `alive`).
- Seats, passengers and hull rock as one because they start together. Items
  ashore run the same animation at zero strength for that reason.
- Move whole elements, not shapes inside an SVG: Safari left white marks
  beside the flag. The faces are the exception, checked on iOS.
- The captain is a person (0002). The help says "the boat sails away", which
  needs no gendered word for the captain in any language. The three outfits
  are in `OUTFITS` (`ItemPicture.tsx`); the look's `fall` picks one (0007).
- The wolf's eyes are white while a dog is with it (0002): `isWatched` in the model, `--wolf-eyes` in
  the drawing. The rules' small scenes do the same.
- An animal drawn from the side needs an entry in `LOOKS_TOWARDS` (`ItemPicture.tsx`), so
  that it turns to run forwards on a loss (0002).
- Two of a kind differ in markings, and a little in colour (0002). `drawCoats`
  (`scenery.ts`) draws both as numbers per item: `coats.ts` turns the shade
  into `--coat`, which the drawings use with the usual colour as fallback, and
  `ItemPicture` counts the marking around the kind's `markings`.
- In snow the elephant has a winter look (0007): the scene passes the captain's `outfit`, and `ItemPicture`
  picks from `ELEPHANT_WINTER_LOOKS` by the same `marking` as the ear, so nothing more is saved.
  Keep their number without a common factor with its seven markings, or some pairs never come.
  The same goes for the cow's `COW_BEANIES` and its two markings. In rain the cow has a hat
  (`COW_RAIN_HATS`) and the cat is grumpy (`GRUMPY_EYES`).
- An animal here is never one that has only a face (0002): `CAST` and `ANIMALS` share no
  key (tested).

## Sound and README

- `useRiverCrossingSounds.ts` plays them (0006). A restart must cancel all of a loss
  (`lossSounds`), which waits for the warning sign (0007, `ALERT_DELAY_MS`).
- A new animal needs an entry in `VOICE_CLIPS`, or the typecheck fails.
  `/_debug/river-crossing/sounds` plays every clip.
- `pnpm everyone-picture` retakes `everyone.png` in the README (`docs/river-crossing/images/`) from
  the catalog: run it after a new animal or a visible change to one. `pnpm readme-screenshots`
  retakes the other four: run it when the page, or a level in them (49, 92 and 164), looks different.
  A new animal or rule also needs a line in the README's list, and a new animal a name in the
  `alt` of `everyone.png`.

## Next up

- [ ] The wolf's white eyes beside a dog (2026-12-30) are a trial, first on level 7: does the owner
      keep them, and do children see that the wolf is harmless then?
- [ ] Watch children meet the cabbage, first on level 48: do they see that only the food is new? If
      they like it, the hen could eat it too, which opens 26 more levels (16 with a sheep, 10 without).
- [ ] Watch children meet the goat (2026-12-30), first on level 36: do they see that it plays like the
      sheep? It has nobody else new beside it there. Then the classic (49): wolf, goat and cabbage.
- [ ] Play 43, 45, 51 and 106 with one sheep and one goat (2026-12-30): is the variety worth the extra sign?
      No other level gets one of each (0005).
- [ ] Listen to the goat's three bleats (`/_debug/river-crossing/sounds`) beside the sheep's, on a
      phone: the owner picked them by ear, but on a computer.
- [ ] Play the ten sparrow levels, only measured so far, and swap the dull ones: 19, 30, 42, 68, 79,
      107, 142, 161, 169 and 176 (ids `sparrow-…`). Level 19 now comes four after the first lion (15).
- [ ] Watch children meet the sparrow on level 19: do they expect the cow to keep the cat away
      ashore? That it rides for free they understand (the owner, 2026-12-29).
- [ ] Play the five levels where the sparrow rides on the elephant (2026-12-29), only measured so
      far, and swap the dull ones: 61, 63, 84, 94 and 153 (ids `sparrow-elephant-…`). Do children see
      on 61 that the elephant carries it too?
- [ ] Listen to the heavy knock of a cow or an elephant, and the steps of whoever runs away
      (`/_debug/river-crossing/losses` with sound): too much with the voice on top? Picked by measuring.
- [ ] Listen to the sparrow's four chirps (`/_debug/river-crossing/sounds`): picked by measuring,
      nobody has heard them. And look at it on the cow, and flying from the lion, in Safari on an iPhone, only seen in Chromium.
- [ ] The lion, step two. It is built, with its sounds (three grunts for boarding and five roars,
      `ROAR_CLIPS`, for a loss), and it stays, the owner decided. It is on 30 levels, all with an
      id that starts with `lion-`: 15, 20, 25, 27, 33, 34, 38, 46, 50, 53, 56, 58, 60, 74, 80,
      81, 83, 90, 95, 101, 103, 108, 111, 115, 117, 121, 123, 129, 131 and 147. The owner plays them, more
      than once, and the dull ones go. Played and fun: 15, 34, 39 and 56. Then: 0002 and `theory.md`.
- [ ] Check the recommended ages (0005): note each child's age and the first level they
      can't solve alone. 10+ and 12+ need it most.
- [ ] Look at River Crossing on a real phone: the pictures, every weather, the rule and trip
      popovers, the catalog, the level map. Mostly only seen in Chromium.
- [ ] Watch children use the hint: do they notice the light bulb, and are three
      losses (four from a score of 6, five from 10) the right moment?
- [ ] Watch children meet the chick, now on level 4: is the heart on the empty
      seat enough? Note where they get stuck and compare it with the
      "Difficulty" number: the score is a guess until then (0005), and it orders
      the levels.
- [ ] Watch children play the new order (2026-12-30): are levels 1–63, all easy, too slow? Does
      the classic work on level 49?
- [ ] Play the two levels new since the score of 2026-12-30: 171 (`trade-chick-and-elephant`) and
      197 (`dog-cow-skunk-owl`). Then compare 169 (`sparrow-wolf-skunk`, many options) with 114
      (`geese-and-owl`, mostly forced): the old score had them equal, the new one says the first is
      much harder. If that is wrong, change the weights in `analysis.ts` (0005).
- [ ] Test the score with simulated players (the owner said yes on 2026-12-30, but later). A script
      outside the app that changes no level or score. It only tests the score against what we assume
      about people, so a little real play is still needed.
  - **Players** make human mistakes, each with a dial: how many trips they look ahead (0 to 2), greed
    (they like to bring many over, and dislike taking one back), memory (the last few positions) and slips
    (they miss that a trip loses). Dials for a young child, an older child and an adult. First read
    the research on how people solve these: Jeffries, Polson and others (1970s, river crossings),
    and Pelánek (Sokoban, Sudoku). Both are named from memory, so check them.
  - **Measure** per level, over about 1,000 plays each: losses before the first win, extra trips, and
    how many give up. That also sees what the score can't: long detours, and the surprise of taking one back.
  - **Compare** the order with the score's, and list the 10 to 20 levels furthest apart. Then
    move the dials a little: a level whose place jumps has an uncertain rating.
  - **Then real play:** about 20 pairs of levels, asking the owner and 3 to 5 new players which was
    harder. Tune the weights on some pairs and check them on the rest.
  - **Start from** `search` in `analysis.ts`, which has every safe position and the trips between
    them. Losing trips are only counted there, and slips need them kept.
  - **No language model as a player:** it may know the classic by heart, and fails for other reasons than a child.
- [ ] Watch children play the later levels. The owner has played the 130 before the owl and finds
      them fun (2026-12-26), so what is open is about children: is bringing five
      animals back too much? Do levels 28 and 40 explain the skunk, and 42 that
      food may join it, without words, 9 and 11 the geese, 12 and 16 the roosters, 14
      and 18 the elephant, and 10 and 17 the owl?
- [ ] Play the other nine owl levels (10, 17, 45, 76, 98, 114, 160, 164, 185): they were added after
      measuring only, against 0005. Swap the dull ones. (89 is played, and fun.)
- [ ] Play the other 17 levels of 2026-12-29, only measured so far, and swap the dull ones. Trading
      places: 22, 35, 72, 77, 104, 113, 140 and 143 (37 is played, and good). Hard ones: 124, 182, 184, 187, 193, 195, 198, 199 and 200.
- [ ] Play level 55 (`trade-dog-and-cat`, 2026-12-30), only measured so far: is leaving empty twice
      as good as on 37?
- [ ] Play the four levels of 2026-12-30, only measured so far, and swap the dull ones: 188
      (`roosters-hens-skunk`), 192 (`trade-lion-and-sparrow`), 196 (`trade-lion-and-elephant`) and 189
      (`trade-geese-and-skunk`). Is trading places fun this late, or too much to keep in mind?
- [ ] Play 179, 187, 193 and 199 first of the old hard ones: in their best solution one animal comes back
      five or six times, which 0005 now warns about. Swap those that feel like work.
- [ ] Play level 179 (`lion-geese-cows`, 2026-12-29), only measured so far: the first with 15 trips.
      Is it fun, or only long? Longer ones, up to 19 trips, are in `theory.md`.
- [ ] Watch children meet level 22, the first where two sides trade places: does the
      arrow to the faded sheep explain it?
- [ ] Later, more levels: what is left at every score, the ceiling (20.3) and standout puzzles
      are in `docs/river-crossing/theory.md` ("What is left for more levels"). Don't count again
      unless a rule or animal changed.
- [ ] Later, new characters, after the sparrow (built 2026-12-29). One at a time; how each was measured is in 0005 ("Picked for later").
  - **Monkey** that can row while the captain keeps watch: 601 puzzles, none easy, 180 only
    solvable with it. The biggest change in play and the most work: the machine, the hint and the
    scene all count on the captain being with the boat.
  - **Duck** that swims beside the boat: 589, 173 easy. Skip: it plays like a free seat.
  - **Panda** that keeps the peace on its shore: 194, 37 easy. Skip: it only makes levels
    easier, none above 9.
- [ ] Watch whether the time on won levels makes children rush (0003). If so, take it off the
      win panel first.
- [ ] Watch whether children, and the adults beside them, tire of the animals' voices, or
      whether the skunk, the wolf or the long rooster sounds wrong. Clips are easy to swap.
- [ ] Watch whether children like the elephant's and the cow's winter looks, or take them for a
      clue. If they like them, the cow could get horn socks and a blanket too (0007).
- [ ] Watch whether children take the grumpy cat in the rain for a clue, or find it angry. If not, 0007
      has more ideas for rain, such as a goose with swimming goggles.
- [ ] Later: a water sound for sailing (0006). Small, and separate from the rest.
- [ ] Watch River Crossing's scene on a real iPhone: smoothness and battery, and the new
      fading waves (2026-12-28, only seen in Chromium). The owl flying off
      (level 10, sail with nobody aboard) looks right in the simulator's Safari.
- [ ] Watch the lion's roar in Safari on an iPhone (level 25, sail with nobody aboard): the mane is
      a shape that moves inside an SVG, which has left white marks there. Only seen in Chromium.
- [ ] Tap two animals at once on a real iPhone and iPad: do both board, once each? Only
      tested in Chromium; the simulator can't do two fingers.
- [ ] Listen to the sounds on a real iPhone (Safari and installed). With the phone at its
      loudest, is 10% volume quiet enough, and are the animals still heard (0006)? If too
      faint, try a power of 1.75 in `volumeGain` (`sound.ts`).
