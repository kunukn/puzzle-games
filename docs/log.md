# Work log

Lessons, failed attempts and measurements, one section per day, newest first. What
changed is in git; what holds today is in [MEMORY.md](../MEMORY.md), each
game's own `MEMORY.md` and the [decision records](product/decisions/README.md). So only add what none of those say, in a
line or two. Entries aren't updated afterwards, so an old one can describe something that
has changed since.

Compacted on 2026-12-27; `git show 8152e71:docs/log.md` has the full version.

## 2027-01-01

- **A check only helps where something runs it:** `pnpm simulate-players` stopped at the first budgie level,
  as it should, but nobody ran it after the budgie came. CI now does, with one play per level.

## 2026-12-31

- **What a rule adds: compare with a harmless animal that isn't on the level yet.** A wolf in the
  raccoon's place joined the wolf across the river, so it changed sides too, and two levels where the
  raccoon did nothing looked like its best.
- **A "donkey" on Freesound can be a person:** the best-sounding CC0 bray was a "human
  impersonation", which only its description said. Read the page, not just the title and license.
- **New animals change what older ideas are worth:** the raccoon went from 81 new puzzles to 311
  once the donkey was there. Measure an idea again before dropping it.
- **Counting puzzles that trade places:** `analyse` doesn't mind a start where someone is in trouble
  already, so leave those out first. Otherwise hundreds come out with a score of minus infinity.

## 2026-12-30

- **Simulated players, first try:** each was fitted by itself to how often people go back. The one
  thinking two trips ahead could only match it by liking to go in circles, and then gave up on
  everything. If a fitted dial ends up absurd, another dial is wrong.
- **The old River Crossing score and choices:** over the 200 levels it followed length (correlation 0.87)
  and animals brought back (0.89), but not the safe options per trip (0.10).
- **Sorting all levels again:** sort by score, then let simulated annealing swap neighbours, with the
  rules of 0005 and "an animal's first level stays its first" as costs. It takes under a minute.

## 2026-12-29

- **Proving that a refactor changes nothing on screen:** hash `renderToStaticMarkup(<Scene …>)`
  over seeded games on every level, before and after. 43,000 renders take 30 seconds in three
  processes. It also shows that a fix changes only what it should.
- **Seeded pictures:** `pnpm social-preview` seeds every random draw, so drawing in another order
  changes its weather. After such a change, run it and look at the picture.
- **Choosing sparrow levels:** "leave one out, and nothing changes" is the usual test for someone
  who is only along for the ride. It fails a sparrow that rides, as going free is its point. Compare
  with a copy of the rules where it can't ride instead.
- **Counting River Crossing puzzles:** list every set of up to eight animals that 0005 allows,
  drop equal fingerprints and run `analyse` on the rest. With Bun, which reads the `@/` paths,
  that is one script and about 70 seconds; up to six items takes a few.
- **Checking a new rule's solver:** it must give `minTrips` and `minBroughtBack` of all 160
  levels, and a check of the old rules isn't enough. The monkey's first count was 15 puzzles
  instead of 148, as the wrong shore was checked when it rowed back.
- **Picking levels:** also check that every line-up fits two rows of five. Corn, fox, hen, two
  cats, two cows and an owl take ten places, yet some orders need a third row, as a kind stays
  together.

## 2026-12-27

- **Repeats:** a fingerprint compares the rules on a level, not what they do. Comparing every
  reachable position of all 140 levels found two pairs that are one puzzle (5 and 13, 73 and
  76), and 13 levels that are an earlier one plus an item no rule touches, such as 10, 22, 27
  and 38. Those 13 stay until children have played them.
- **Score:** the old levels 73 and 76 were one maze, yet scored 7.7 and 8.0: the solver merges
  the wolf and the corn on one and not on the other, so "a trip at random" isn't the same.
- **Shadows:** the dock's background covers what reaches past the gap above it (16px, 8px on
  short windows). `shadow-lg` reaches 22px and was cut off in a straight line; `shadow-md`
  reaches 9px.
- **Taps:** children tap two animals with two fingers, and rest a thumb on the screen. Both
  blocked every tap, as browsers make no click of overlapping ones.
- **Far shore:** level 5 seemed broken after a reload, as the boat was on the other shore and
  a tap on the mouse did nothing. Such a tap now pulses the sail button.
- **Browser translation** crashed River Crossing on levels with a chick or a skunk, and on
  hints.

## 2026-12-26

River Crossing went from 40 to 120 levels and out of beta; the app became Puslo (from the
Danish _pusle_) at www.puslo.app.

Levels and rules:

- When measuring a new rule, use `analyse` with the real rule: the first rooster numbers were
  too high, as they counted the two as different animals.
- When comparing rules, compare trips, positions and solutions, not descriptions: two levels
  with geese repeated two skunk levels and had to be replaced.
- Give each quarrelling animal its own dot: two that only quarrel are the same puzzle as a
  mouse and its cheese.
- Check `markingCountOf` when picking levels: three good puzzles had more foxes, geese or
  hens than there are drawings of.
- An island in the river was measured and dropped twice: 191 of 209 small puzzles play the
  same with it.
- Corn and cheese stopped being company for the chick after a child laughed at a chick that
  felt safe beside the corn.
- Each chapter used to restart easy; the levels now climb steadily.
- The `levels.md` test took over 5 seconds on GitHub and stopped a deploy: it compared every
  pair of levels from scratch. Each level's fingerprint is now worked out once (50 ms).

Pictures:

- **Two of a kind:** colours alone weren't enough, three cats still looked the same. The
  cat's and the fox's colours have no room for more change at 3:1.
- **Chicks:** dots and a band looked like Easter eggs; a gap in the middle of a tall shell
  left two horns. The tuft of down needs the purple disc behind it, as yellow hardly shows on
  white.
- **Beaks:** a ridge, a lower half and a tongue were too detailed, and nostrils were dropped
  too. The hen's red wattle looked like a drop of blood.
- **Wolf:** slanted yellow eyes and fangs were too scary, then round white eyes too like the
  dog. Now sly amber eyes and a narrow muzzle.
- **Winter captain:** a red hood looked like a ring around the head. The white fur stays, as
  skin on the blue disc is under 3:1.
- **Weather:** pink snow looked like sand. Storm rain at 1.7 times the normal speed was too
  fast. The cloud's shadow looked odd standing still, and by the waiting boat.

Layout:

- `--around` in `Scene.tsx` and `SHORT_PHONE_QUERY` depend on the height around the scene:
  change them together.
- With the browser's bars showing (about 660px high), the dock's buttons were cut off on 28
  of 60 levels. Nothing is from 360×640 up; 375×553 (iPhone SE) still scrolls, by 74px then.
- One row in wide windows took a tablet's animals on level 70 from 69 to 98px.
- The difficulty beside the flag was the first idea, but animals that have crossed cover it.
  A gauge icon didn't say what the number means.

Saved data:

- The keys went from `puzzle-games:` to `puzzle:` and were not carried over, on purpose.
  The old keys stay behind unused, and the versions started again at 1.

## 2026-12-25

The repo went public, starting from a single commit, so git has nothing older. River Crossing
got its guard dog, chick, living scene, sound, hint and catalog.

- **From watching children play:** they thought the bear captain could eat the animals, so
  the captain is a person. They looked for the sail button at the boat, so it left the dock.
- **License list:** a stale one failed in CI only, so six pushes were never deployed and
  nobody noticed. Hence the check before each push.
- **Comparing rules:** count the puzzles today's animals can't already make, not just those
  no level uses. A dog that guards hens too gave little new.
- **Room for levels:** the animals of that day allowed 552 different puzzles in 45 shapes,
  few of them easy.
- **Needless ferrying:** nine levels could be won in the fewest trips with animals sailed back
  for nothing, so it costs the third star.
- **Two solvers:** the one in `logic.test.ts` stays, as it plays by `findEaten` and so checks
  the analysis independently.
- **Sound:** a clip asked for by a timer on a hidden page is dropped (the boat lands 900 ms
  after the tap), and a refused audio context must not throw.
- **Hint:** a search takes 9–22 ms at 4× CPU slowdown.
- **Living scene:** 120 fps on level 30 in a storm at 4× CPU slowdown, in Chromium.
- **Pictures:** the guard dog looked like a pet, so it is a border collie. Ears looked like
  triangles stuck on, so head and ears are one outline. The outlined paw looked like bubbles
  when small; the warning triangle later replaced it, and the fork and knife.
- **Sideways phones** (667×375): the scene and the level map still have to scroll.
- **GitHub Pages:** `e2e/pages/` was seen to fail with history routing left on and with the
  sounds missing, so it does catch both.

## 2026-12-24

Find 5 Mistakes and River Crossing (20 levels) were built, with file-based routing and the
decision records.

- Every package was updated. TypeScript 7 has no `baseUrl` or `ignoreDeprecations`; pnpm
  itself stayed at 11.
- Find 5 Mistakes has icons on every level instead of digits. The smallest was 14px (★★★★ at
  375×553).
- The unused "Coming soon" page was deleted: a game is listed only once it is built.

## 2026-12-07

Project setup, landing page, shared game layout, Treasure Dig, SVG art and 14 languages.

- Oracle was dropped, as its questions need reading; Treasure Dig became the first game.
- `pkill -f "vite --port 5190"` misses the dev server, which runs as
  `.../vite/bin/vite.js --port 5190`. Find it with `lsof -t -nP -iTCP:5190 -sTCP:LISTEN`.
