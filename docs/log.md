# Work log

What was done in each session, newest first. Entries aren't updated afterwards, so
an old one can describe something that has changed since. What holds today is in
[MEMORY.md](../MEMORY.md) and the [decision records](product/decisions/README.md).

### 2026-12-27 — The boards' shadows aren't cut off

- The dock's background cut off the shadow under River Crossing's scene in a straight line,
  seen on an iPad. The shadow is now smaller (`shadow-md`), so it ends in the gap above the
  dock.
- The same for the boards of Treasure Dig and Find 5 Mistakes.

### 2026-12-27 — Find 5 Mistakes fits on a small phone

- The dock covered the last row or two of the lower screen on small phones. The screens are
  now a little smaller there, so the whole page fits from 360×640 up.

### 2026-12-27 — The same button order in every dock

- In Find 5 Mistakes "Give up" comes before Home, so Home and start over are in the same
  place as in the other two games (0004). The magnifiers are a little smaller, so the row
  fits at 360px beside a scrollbar too.

### 2026-12-27 — Find 5 Mistakes on the landing page

- Find 5 Mistakes has a card on the landing page, tagged alpha, after the other two. All
  three games are listed now.

### 2026-12-27 — Treasure Dig in the offline test

- Treasure Dig works offline without changes. `e2e/pages/offline.spec.ts` now opens it and
  digs a square without a connection, beside River Crossing.

### 2026-12-27 — The Animations switch only in River Crossing

- The Animations switch is only in River Crossing's settings, and only counts there
  (0007). The landing page and the other games follow the device's reduced motion.

### 2026-12-27 — Start over and play again

- Treasure Dig has a button beside Home that starts a new game at any time. The shovels
  are a little smaller to make room for it.
- After a win in Treasure Dig or Find 5 Mistakes, "Play again" is there at once. Before,
  it only came after picking an animal (0001).

### 2026-12-27 — Treasure Dig on the landing page

- Treasure Dig has a card on the landing page, tagged alpha. A game in alpha needs no
  texts for search engines, and a game no longer has to save the one in play before it
  is listed (0010).

### 2026-12-27 — The sail button nearer the boat

- In River Crossing the sail button is a little nearer the boat than the sand ahead, on
  both shores. In rain and snow it covers a bit more of the roof, but no face.

### 2026-12-27 — Two animals tapped at once

- Children tap two animals with two fingers. Neither boarded, as browsers make no click of
  overlapping taps; a thumb resting on the screen blocked taps too. Now every finger
  counts (0001). Tested with emulated touch in Chromium only.

### 2026-12-27 — A tiny shake for a move that isn't allowed

- In River Crossing, a second tap in a row on someone who can't board shakes them: the
  boat is full, or on the other shore (0001).

### 2026-12-27 — A tap on the far shore points at the boat

- On level 5 the mouse seemed broken after a reload: the boat was on the other shore, and
  a tap on the mouse did nothing. Such a tap now pulses the sail button (0001).

### 2026-12-27 — Offline play

- After one visit, Puslo works without a connection, sounds and languages included, and
  can be installed on the home screen (0010). New versions arrive by
  themselves; a game in progress carries on.
- `pnpm icons` draws the home-screen icons from the logo, and a browser test plays offline.
- iOS blurred the top of the installed app, over the game's name; it no longer does. The
  "?" help and the level list open correctly in the installed iPad app (iPadOS 27.2
  simulator).

### 2026-12-27 — No more crash with a translated page, and an error page

- River Crossing crashed on levels with a chick or a skunk, or on a hint, while the
  browser translated the page: the scene's text for screen readers added and removed
  text nodes that the translation had moved. It is one string now. Found on level 8.
- Browsers are asked not to translate the app (`index.html`): it has 14 languages itself.
- Any crash now shows a panda with a reload button instead of React Router's error text.

### 2026-12-26 — Search engines and link previews

- The landing page and River Crossing each have their own title, description, address
  and structured data for search engines, and a shared link shows a picture of the game.
  There is also a `robots.txt` and a sitemap.
- The tab says what the app is, in every language, and names the game on its page.
- The GitHub Pages mirror asks not to be in search results.

### 2026-12-26 — The app is called Puslo

- The landing page and the browser tab say "Puslo" instead of "Puzzle Games", in all
  14 languages. It isn't translated, so it always matches the address.

### 2026-12-26 — Own domain: www.puslo.app

- The game is on Vercel at https://www.puslo.app/; `puslo.app`
  redirects to it. "Puslo" is from the Danish _pusle_, and fits every game.
- GitHub Pages stays as a mirror. The README's link and QR code open the new address.

### 2026-12-26 — River Crossing: a reload keeps the game

- The game in play is saved after every move and carries on after a reload or a
  closed browser (0009). A loss still can't be undone.

### 2026-12-26 — The level list no longer times out in CI

- With 120 levels, the `levels.md` test took over 5 seconds on GitHub and stopped a
  deploy. `levelsDoc.ts` compared every pair of levels from scratch; it now works
  out each level's fingerprint and shape once (about 50 ms).

### 2026-12-26 — River Crossing: a recommended age

- The "?" help shows 5+, 8+, 10+ or 12+ beside the difficulty (0005), from an online
  search for similar puzzles and studies. The upper two are a guess.
- Levels 49 and 50, shown as 7.0, now count as hard in `levels.md` too: it goes by the
  rounded score, as the app does.

### 2026-12-26 — River Crossing: no icon beside the difficulty

- The gauge is gone from the level picker and the "?" help (0005).

### 2026-12-26 — River Crossing: the difficulty is always in view

- Under the level's name in the level picker, with a gauge icon that the "?" help
  repeats beside the word (0001, 0005). Asked for while playtesting. The flag was
  the first idea, but animals that have crossed cover it.

### 2026-12-26 — River Crossing: 120 levels, all played

- Batch 12: ten levels from 5.7 to 8.5 with today's animals, each in a shape no
  level had (0005): 32, 40, 41, 51, 57, 60, 63, 65, 70 and 72. Picked from a
  shortlist of 25, whose trips a second solver confirmed.
- The owner has played all the levels and finds them fun. Children haven't been
  watched yet.
- `theory.md` counts again what is left.

### 2026-12-26 — River Crossing: only an animal is company for the chick

- Asked for after a child laughed at a chick that felt safe beside the corn. Corn
  and cheese no longer count (0005). All 110 levels can still be solved.
  `two-hens-chick-cow`, `three-cats-cheese` and `two-hens-two-wolves` take two trips
  more; the last two moved, from 61 to 87 and from 93 to 103.
- In a full boat the food beside a chick is crossed out (0002). One new text in 14
  languages, "Food is no friend", not read by native speakers.
- `theory.md` counted again: telling food from animals gives more puzzles.

### 2026-12-26 — River Crossing: a wolf that isn't the dog

- Their round white eyes and outlines were too alike. The wolf got sly amber eyes,
  pointed cheeks and a narrow muzzle; no fangs, and milder than the first wolf
  (0002). Contrast still ≥ 3:1.
- Chromium: level 21, light, desktop width. Not looked at on a real phone.

### 2026-12-26 — the weather button comes first

- `GameLayout` puts `titleAction` before the catalog and the "?" (0004).

### 2026-12-26 — the sail button shows the game's own boat

- The hull with the captain (`BoatIcon.tsx`) instead of Lucide's sailboat, which has
  a sail that our boat doesn't (0002). The arrow beside it is unchanged.

### 2026-12-26 — deleting every game's progress is back on the landing page

- River Crossing's own button stays. The landing page's asks the earlier, longer
  question ("all stars and best games"), so the two can be told apart (0001).

### 2026-12-26 — "Delete progress" per game, first in River Crossing

- The button is only in River Crossing's settings, and deletes only its wins and
  last level (0001). Before, it was everywhere and deleted every game.
- Treasure Dig and Find 5 Mistakes have no way to delete their high scores now.
- The question no longer mentions best games: River Crossing has only stars. The
  shorter texts were not read by native speakers.

### 2026-12-26 — saved data has shorter keys

- Every localStorage key starts with `puzzle:` instead of `puzzle-games:`. Not
  carried over on purpose: everyone starts with no progress and the default
  settings, and the old keys stay behind unused.
- Nothing older can be under the new keys, so both migrations are gone and the
  versions start again at 1.

### 2026-12-26 — "Open all levels" only in River Crossing's settings

- The landing page and the other games no longer show the switch, as they have
  no locks (0005).

### 2026-12-26 — River Crossing: the hint has an orange ring

- Whatever the light bulb points at, animals and then the sail button, gets an
  orange ring with a white edge as well as the pulse (0008). Level 1 still only
  pulses.
- Chromium at 360×640: levels 42, 100, 105 and 110, dark, reduced motion and
  keyboard focus. Not looked at on a real phone.

### 2026-12-26 — all levels are open by default

- The switch in Settings stays and now starts on (0005). Settings are saved
  together, so version 1 may hold "off" from players who never chose it: version
  2 opens the levels for everyone once.
- The book and the weather button now come with the first win only (0001, 0007).
  Before, open levels showed them too, which would have been everyone.

### 2026-12-26 — River Crossing: quarrelling roosters, and 110 levels

- Two roosters can't be left together, and they eat the corn (0005): three
  levels teach it (12, 14 and 54), seven go from 13.0 to 13.9. The cap is now 14.
- Earlier rooster numbers were too high: they counted the two as different
  animals. When measuring a rule, use `analyse` with the real rule.
- New picture (0002), three new texts in 14 languages, not read by native
  speakers.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  quarrel, a rooster eating the corn, its rule, the help and its card, the level
  map, dark, Arabic. Not looked at on a real phone, and not played by a person
  yet.

### 2026-12-26 — the log moved out of MEMORY.md

- `MEMORY.md` is loaded in every session, so it keeps only what still holds. The
  finished to-dos are gone; the log and git have them.

### 2026-12-26 — River Crossing: 100 levels

- Ten very hard levels with today's animals, from 88 (11.8) to 100 (12.9), each
  a shape no level had; six have three seats. The cap is now 13, not 12.5
  (0005). No rule, picture or text changed; levels 1–87 stay.
- The island was dropped again, and roosters kept for later. Three puzzles up to
  13.2 were swapped out: they had more foxes, geese or hens than we have
  drawings of. Check `markingCountOf` when picking levels.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  loss, the level map, dark, Arabic. Not looked at on a real phone, and not
  played by a person yet.

### 2026-12-26 — River Crossing: slower rain in the storm

- It falls as fast as the normal rain now, still slanted (0007). Before, it was
  about 1.7 times as fast. Not looked at on a real phone.

### 2026-12-26 — River Crossing: two slower snowy scenes

- `slowSnow` and `slowSnowyMorning`: the two snowy looks at half the speed,
  with their own fixed stones and grass on the start shore (`startShore`,
  0007). Four looks in ten are now snowy. A look and its slow twin never follow
  each other. Not looked at on a real phone.

### 2026-12-26 — River Crossing: brave geese, and 90 levels

- The fox takes a goose that is alone, never one of two (0005): ten levels, from
  10 (3.5) to 87 (11.7). Seven ideas were measured first. New picture (0002),
  four new texts in 14 languages, not read by native speakers.
- `dog-and-cow` and `cat-mouse-cow-chick` repeated two skunk levels and were
  replaced, so their stars are gone. The repeat check compared descriptions,
  not play: when comparing rules, also compare trips, positions and solutions.
- At most four levels per shape now, not three, as the cow and the skunk count
  as one there.
- Chromium at 360×780: all twelve new levels won with the solver's solutions and
  3 stars, a goose lost to the fox, its rule, the help and its card, dark with
  Arabic. Not looked at on a real phone, and not played by a person yet.

### 2026-12-26 — River Crossing: no red hood on the winter captain

- The jacket's hood looked like a red ring around the head. The white fur stays,
  as skin on the blue disc is under 3:1. In the boat the jacket is now hidden,
  so the captain's colour no longer varies in snow.
- Chromium: a snowy level at 360×780. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the chicks no longer look like Easter eggs

- The dots and the blue band on chicks 2 and 3 are gone. Their white shells now
  differ in how they broke: a tuft of down sticking out, or small and tilted
  (0002). Chick 1 is the same. No text changed.
- A gap in the middle of a tall shell was tried first: it left two horns. The
  tuft needs the purple disc behind it, as yellow hardly shows on white.
- Chromium: the icons page and level 75 at 360×780, light and dark. Not looked
  at on a real phone.

### 2026-12-26 — one row on top of the games' pages, and bigger animals

- Name first, then the book, help, weather and settings (0004); the page moves
  up 48px. The book's sheet now slides in from the end. Debug pages have no
  settings button any more.
- `--around` in `Scene.tsx` went from 22 to 19rem (short: 19 to 16.5), and
  `SHORT_PHONE_QUERY` with it, to 47rem. Change them together when the height
  around the scene changes.
- Measured in Chromium, all 80 levels at 16 window sizes: animals shrink
  nowhere, and grow by up to 9px where the height was the limit. Nothing newly
  cut off. The row is 40px high in all 14 languages at 360px.
- River Crossing's result dock keeps its height at 360px with the home button,
  in every language. German now says "Gewonnen!". Not looked at on a real phone.

### 2026-12-26 — no app logo on the games' pages, a home button in every dock

- Only the settings gear is left in the header there. The home button is new in
  Treasure Dig and in both result docks (0004). No text changed.

### 2026-12-26 — River Crossing: the scene fills the column

- Up to 640px, wider only for a longer row (0005). Same animal sizes and page
  height on all 80 levels at 19 window sizes, up to 3000×1600, in Chromium.
- iPhone 16 simulator: level 21 in Safari. Not looked at on a real phone.

### 2026-12-26 — River Crossing: space beside the row in landscape windows

- The first and the last animal stood 4px from the scene's side; now 16px, as
  much as below them. Same animal sizes, but 2px smaller on the four levels
  with nine seats' worth of items. Upright phones and tablets are the same.
- Phones on their side now follow the same rule: one row and that space. Level 80
  at 667×375: animals 45px instead of 40. In a nearly square window under 768px
  (767×700) they are 3px smaller.
- Measured in Chromium, all 80 levels at 13 window sizes: nothing newly cut off;
  phones on their side still scroll, as before. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a wider scene on short phones

- Asked for on level 70 at 375×667: the scene is now 343px wide instead of 268,
  its animals 57px instead of 53. The other 35 levels with more than five seats'
  worth of items are wider too (0005). No text changed.
- Measured in Chromium, all 80 levels at 17 window sizes against the old
  version: animals shrink nowhere but at 412×790, by 1px. Tall phones, tablets and
  wide windows are the same. Looked at levels 44, 70 and 80, dark, snow, rain.
  iPhone 16 simulator: level 21 in Safari. Not looked at on a real phone.

### 2026-12-26 — River Crossing: one row in wide windows

- Asked for on level 70 on a tablet: its animals went from 69 to 98px at
  1180×820. 36 levels had two rows (0005). No text changed.
- Measured in Chromium, all 80 levels at 11 window sizes against the old
  version: phones and upright tablets are the same. At 1920×1080 levels with
  nine seats' worth of items shrink from 102 to 96px, as the page is 864px wide.
- Looked at levels 4, 70 and 80, a loss, dark, every weather, turning the window
  mid-game. Not looked at on a real tablet.

### 2026-12-26 — River Crossing: the skunk, and 80 levels

- A skunk always sails alone (0005): ten levels, from 15 (4.8) to 74 (11.1). In
  each it costs two trips. Levels 1–14 stay; no other level changed.
- Seven ideas and the island were measured first (0005). When comparing rules,
  give each quarrelling animal its own dot: two that only quarrel are the same
  puzzle as a mouse and its cheese.
- Four new texts in 14 languages, not read by native speakers.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  blocked boat by keyboard, a hint there, dark, Arabic. Not looked at on a real
  phone, and not played by a person yet.

### 2026-12-26 — debug pages: every River Crossing level with its difficulty

- `/_debug/river-crossing/levels`: number, animals, seats, trips and the stored
  `score`. No "Medium" or "Hard": those come from the unrounded score, so 7.0
  can be either.

### 2026-12-26 — River Crossing: 70 levels

- Ten new levels with today's animals, woven in between 22 and 66 (0005): 3
  medium, 4 hard, 3 very hard, each a shape no level had. No rule, text or old
  level changed. Not played by a person yet.
- The island was measured first and dropped for now: 191 of 209 small puzzles
  play the same with it.
- Chromium at 360×780: all ten won with the solver's solutions and 3 stars, a
  loss on level 61, the level map, dark, Arabic. Not looked at on a real phone.

### 2026-12-26 — River Crossing: no two animals are copies

- Each level draws everyone's markings and a small change of colour (0002,
  0007). Colours alone were tried first: three cats still looked the same. The
  icons debug page shows them all. No text changed.
- Contrast measured, all ≥ 3:1. The cat's and the fox's colours have no room for
  more.
- Chromium: levels 45, 49 and 56 at 360×780. Not looked at on a real phone.

### 2026-12-26 — debug pages: River Crossing's icons on their own page

- `/_debug/river-crossing/icons`; `/_debug/icons` keeps the rest, all Lucide
  icons included. Both use `IconGallery.tsx`.

### 2026-12-26 — River Crossing: rounded beaks for the hen and the chick

- They were plain triangles. Now one soft shape. A beak with a ridge, a
  lower half and a tongue was tried first: too detailed beside the other
  animals (0002). Two nostrils were tried too, and dropped.
- The hen's red wattle is gone, so the beak has white all around it. Moved down
  on its own, it looked like a drop of blood. Contrast still ≥ 3:1. No text
  changed.
- Chromium: the icons page and level 4 at 360×780. Not looked at on a real
  phone.

### 2026-12-26 — River Crossing: a friendlier wolf

- Round eyes and a small smile with two short teeth, instead of slanted yellow
  eyes and fangs (0002). Contrast still ≥ 3:1. No text changed.
- Chromium: level 14 at 360×780, light and dark, a loss, the landing card. Not
  looked at on a real phone.

### 2026-12-26 — River Crossing: the buttons stay in view on phones

- On phones with the browser's bars showing (about 660px high), home and start
  over were cut off on 28 of 60 levels, by up to 51px. The gaps are now tighter
  on short windows, in every game, and the rule signs take one line at 360px. No
  animal got smaller.
- Measured in Chromium on all 60 levels at 13 window sizes, with phone
  emulation: nothing is cut off from 360×640 up. 375×553 (iPhone SE) still
  scrolls, 74px instead of 162px. Looked at dark, Arabic, a win and the other
  games. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the cat eats the chick, and 60 levels

- 20 new levels woven into the climb (0005), kept as suggested. The first 14
  levels now bring at most one new pair each. No old level changed.
- The chick's catalog card shows its pairs too. One new text in 14 languages,
  not read by native speakers.
- Chromium at 360×780: all 20 won with the solver's solutions, level 12 lost to
  the cat, the chick's card, also in Arabic. With two rows of rules the dock is
  slightly cut off on level 59 until you scroll. Not looked at on a real phone.

### 2026-12-26 — River Crossing: the levels climb steadily

- The same 40 levels in a new order (0005). Before, each chapter of ten
  restarted easy. The chick is now on level 4, the classic on 16. No text
  changed.
- Stars are kept. A last played level that is now locked opens the first level
  not yet won, instead of level 1.

### 2026-12-26 — River Crossing: a snowy morning

- An eighth look: white snow, teal water, few and slow flakes (0007). Pink snow
  was tried first and looked like sand. Snow is now
  as likely as rain and storm together. Contrast measured, all over 4:1.
- Chromium: levels 4 (360px) and 40 (1280px), reduced motion. Not looked at on
  a real phone.

### 2026-12-26 — River Crossing: the captain dresses for the weather

- Straw hat, raincoat or winter jacket (0007). The landing card, the help and
  the catalog now show the straw hat. No text changed.
- Chromium: all seven looks at 360×780. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a roof on the boat in rain and snow

- Also in a storm (0007). No text changed.
- Chromium, on the debug page: levels 1, 4, 11 and 40 in all three at 360×780
  and 1280×800, reduced motion, a win, a loss. Not looked at on a real phone.

### 2026-12-26 — River Crossing: a button that shuffles the weather

- Asked for while playing level 40 in a storm. Beside the "?", from the first
  win (0007), in `GameLayout`'s new `titleAction` slot. `TitleButton` replaces
  the classes copied in the help and the catalog buttons.
- One new text in 14 languages, not read by native speakers. Unit tests only;
  not looked at in a browser: check Indonesian and French at 360px, the longest
  names.

### 2026-12-26 — Settings: a switch for animations

- Off is the same as reduced motion on the device, in every game (0007).
  `motion-safe:` and `motion-reduce:` are redefined in `src/index.css` to
  follow both; `App.tsx` puts `data-animations` on `<html>`.
- The cloud's shadow is now left out too, and only passes over the goal's shore:
  it looked odd standing still, and by the waiting boat.
- One new text in 14 languages, not read by native speakers. Unit tests and the
  compiled CSS checked; not looked at in a browser, and no e2e test covers the
  switch.

### 2026-12-26 — River Crossing: the difficulty score, and a roadmap to 100

- The "?" help shows each level's score at the bottom right, for grown-ups
  comparing levels. A gauge icon instead of the word was tried first: it didn't
  say what the number means. One new text in 14 languages, not read by native
  speakers.
- 0005: chapters no longer have to end harder than the last, since nothing with
  eight items scores above 13.3. What is left for new levels is counted in
  `theory.md`. No level changed.
- Chromium: levels 1, 4, 19, 30 and 40, every language at 360×780, 360×640,
  1280×800, dark, Arabic. Not looked at on a real phone.

### 2026-12-26 — River Crossing is out of beta

- Treasure Dig and Find 5 Mistakes are tagged alpha; they stay unlisted.
- `.vscode/launch.json`: F5 opens the app in Chrome with breakpoints working.
  Needs `pnpm dev` running.

### 2026-12-25 — River Crossing: a catalog of everyone in the game

- The captain and all 11 items, each with what it does (0001). No rule changed.
  Three new texts in 14 languages, not read by native speakers.
- `GameLayout`'s side columns are at least 40px, so the page doesn't move when
  the book comes in.
- Chromium, on the production build: every card in every language at 360×780;
  one card each at 360×640, 393×852, 1280×800, dark and Arabic; keyboard. Not
  tapped on a real phone.

### 2026-12-25 — the license list is checked before each push

- A stale `THIRD-PARTY-LICENSES.md` failed in CI only, so six pushes were
  never deployed and nobody noticed. `pnpm licenses:check` is now part of
  `pnpm check`, so the pre-push hook and CI's lint job both run it.

### 2026-12-25 — River Crossing: a hint for who is stuck

- A light bulb in the dock after three losses, or twice the fewest trips; it
  shows one trip per tap and costs no stars (0008). One new text in 14
  languages, not read by native speakers.
- Tests play all 40 levels by their hints, from the start and after random
  trips. Chromium at 360×780: the classic won by hints with 3 stars, reduced
  motion, dark, Arabic; the dock stays 64px high with the bulb, also with 22
  trip dots. A search takes 9–22 ms at 4× CPU slowdown. Not tapped on a real
  phone.

### 2026-12-25 — River Crossing: an easier level 12, and reduced motion

- `wolves-sheep-cow` (5.2) now stands between 3.7 and 6.4. It replaces
  `two-hens-cow`, the third level of its shape; old levels 12–15 are now 13–16.
  Not played by a person yet.
- With reduced motion the boat and items now move at once, and the losing tune
  no longer waits. The 900 ms before landing is unchanged.
- Chromium at 360×780: level 12 won in five trips, lost with reduced motion in
  dark, and an old save that had won `two-hens-cow`: nothing it had open closed.

### 2026-12-25 — the cat, the fox and the wolf, redrawn

- Their ears looked like triangles stuck on. Head and ears are now one outline.
  The cat got stripes and a muzzle, the fox white cheeks and a mouth, the wolf
  shaggy cheeks and an open mouth. Same fur colours; contrast still ≥ 3:1. No
  text changed.

### 2026-12-25 — River Crossing: tap the trip dots to have them explained

- Nothing told players what the dots or the orange ones meant. No rule changed.
  Four new texts in 14 languages, not read by native speakers.
- Chromium: the popover and the help fit in every language at 320 and 360px;
  dark, Arabic, keyboard. The dock is 92px high on all 40 levels, so the scene
  stays put. Not tapped on a real phone.

### 2026-12-25 — River Crossing: tap a rule to have it explained

- Asked for while playing level 33: may the chick be alone on land? It may, and
  its popover now shows so. No rule changed. Three new texts in 14 languages,
  not read by native speakers.
- Chromium: 320 to 1280px wide, dark, Arabic, Russian, keyboard, after a loss.
  The strip measures the same as before on all 40 levels. Not tapped on a real
  phone.

### 2026-12-25 — River Crossing: the guard dog is a border collie

- It looked like a pet. New picture with a shield on the collar (0002); the
  players' dog is unchanged. No text changed.

### 2026-12-25 — River Crossing: one warning sign for every pair

- The triangle replaces the paw for the dog and the cat (0002). The help no
  longer shows that pair on levels without it. No text changed.

### 2026-12-25 — Settings: open all levels

- A switch for players who want to skip the locks, and for testing. It changes
  no saved wins. 14 languages, not read by native speakers.

### 2026-12-25 — River Crossing chapter 4: the chick

- A chick never sails as the only passenger; levels 31–40, from 3.3 to 12.5.
  New picture, a heart sign, texts in 14 languages, not read by native
  speakers.
- A dog that guards hens too was measured first and gave little new (0005).
  When comparing rules, count the puzzles today's animals can't already make,
  not just those no level uses.
- Chromium: all ten won with the solver's solutions, a chick alone by touch and
  keyboard, 320×640 to 1280×800, dark, Arabic. The rule strip fits one line
  where level 30's does. The levels haven't been played by a person yet.

### 2026-12-25 — River Crossing: chapters in the level picker

- A tab per chapter with its level numbers and stars, or a lock; no saved data
  changed. One new text in 14 languages, not read by native speakers.
- Chromium: a new player, level 15 and all won, from 320×640 to 1280×800,
  dark, Arabic, keyboard. With 100 made-up levels the tabs take two rows and
  fit at 320px. A phone sideways (667×375) still has to scroll the map.

### 2026-12-25 — River Crossing: a living scene

- Idle movement, seven looks, plants, visitors and hops (0007), and
  `/_debug/river-crossing/river-scenes`. No text changed. The focus ring and
  the empty seats are a darker blue, and the flag a deeper red, for the darker
  looks.
- Chromium: the boat's parts never differ in tilt or height; at least 7px
  between a full boat and the sail button from 320×640 to 1280×800; 120 fps on
  level 30 in a storm at 4× CPU slowdown; reduced motion, dark, Arabic,
  keyboard.
- iPhone 16 simulator: looks right in Safari. Smoothness and battery on a real
  phone are not checked.

### 2026-12-25 — River Crossing: needless ferrying costs the third star

- Nine levels (7, 8, 11, 12, 14, 17, 19, 21, 27) could be won in the fewest
  trips with animals sailed back for nothing. Rule in 0003; the dot of that
  trip back turns orange. No text changed.
- Saved progress is now version 2; older wins keep their stars.
- Played level 11 in Chromium at 393×852 from an old save: 2 stars with two
  animals brought back, then 3 without.

### 2026-12-25 — the cow's eye, and larger icons on the debug page

- The cow's face patch now surrounds the white eye, which ran into the white
  face.
- `/_debug/icons` shows River Crossing's pictures as large as the game does in
  a large window (94px); a two-seat item gets a card of two columns.

### 2026-12-25 — Settings: delete all progress

- "Delete progress" with a question first (0001). `deleteProgress.ts` removes
  every `puzzle-games:` key but the settings and the language, so a new game's
  progress is included by itself; then the page reloads.
- 14 languages, not read by native speakers.

### 2026-12-25 — River Crossing: a random line-up

- New order of the kinds on page load, level change and restart. The scene is
  remounted per start (`round`), so a restart no longer glides items home.

### 2026-12-25 — River Crossing: a warning triangle instead of the fork and knife

- `WarningSign.tsx`, filled, in the rule strip and the help. The paw stays for
  the dog and the cat (0002). No text changed.
- The help shows the dog and the cat on every level with a rule, so that both
  signs are explained.

### 2026-12-25 — debug pages: an index and every icon

- `/_debug` lists the debug pages (not linked from the app). `/_debug/icons`
  shows the drawn pictures and the Lucide icons in use; a test fails when
  `src/debug/lucideIcons.ts` and the app's imports differ.

### 2026-12-25 — published on GitHub Pages

- The repo is public. CI became CI/CD: three parallel jobs, then the deploy.
- `e2e/pages/` tests the built site under `/puzzle-games/`. It fails with
  history routing left on and with the sounds missing (both tried).

### 2026-12-25 — Settings: the speaker icon beside the sound switch

- It was before the word "Sound"; next to the switch it is found faster. The
  label fills the row, so a tap on the word, the icon or the gap toggles too.

### 2026-12-25 — a Beta tag on River Crossing

- The stage idea comes from the singing app. Labels in 14 languages, not read
  by native speakers.

### 2026-12-25 — only River Crossing on the landing page

- Treasure Dig and Find 5 Mistakes are hidden, not removed: `/treasure-dig` and
  `/find-mistakes` still work.

### 2026-12-25 — ready to go public

- This file no longer has local paths or commit hashes: the public repo starts
  from a single commit, so old hashes would point nowhere.

### 2026-12-25 — a label beside the settings gear

- "App settings" from 744px (iPad mini) up; phones keep only the gear. The
  drawer's title has the same words. 14 languages, not read by native speakers.
- Measured in Chromium in every language: it fits from 744px; at 640px the
  Russian and Swahili texts pushed the logo off-centre.

### 2026-12-25 — River Crossing: more water around the sail button

- The button almost touched the sand. The boat now docks 0.1 cell closer to
  either shore, and the button is centred between the boat and the sand. The
  scene and the button keep their size.
- Measured in Chromium on levels 4 and 12, both ways, in five window sizes:
  equal gaps, 4px on the smallest screens and 7px at 393×852.

### 2026-12-25 — River Crossing: sound, and a switch in Settings

- Moved the player and clips out of `docs/reference/sound/`. New in it: a clip
  asked for by a timer on a hidden page is dropped (the boat lands 900 ms after
  the tap), and a refused audio context no longer throws.
- Settings has a Sound switch (`Switch` from shadcn), 14 languages.
- Checked in Chromium which clips play and when: a win, a loss, off, off
  after reload, on again by keyboard; Settings in Arabic, dark, at 320px.
  Nobody has listened to it on a phone yet.

### 2026-12-25 — River Crossing: the dog chases the cat

- Paw print instead of the fork and knife, and the cat runs off on a loss. No
  text changed: all 14 languages already said "chases".
- The paw is filled: Lucide's outline looked like bubbles at that size.
- Played in Chromium: the cat leaving to the right (level 11) and the left
  (level 30), the wolf still eating the sheep, 393×852 and 360×780, dark,
  reduced motion.

### 2026-12-25 — River Crossing: a human captain, a sail button by the boat

- Both come from watching children play: they thought the bear could eat the
  animals, and they looked for the sail button at the boat.
- Help text changed in 14 languages (not read by native speakers).
- Played in Chromium: levels 1 and 2 won, level 4 lost, level 2 partly by
  keyboard; a full three-seat boat at 393×852, 360×780, 320×640, 375×553 and
  1280×800, dark, Arabic. The button never covers a passenger.
- Then removed the dock's sail button. Measured all 30 levels in nine window
  sizes: the one on the water is in view without scrolling in all but
  667×375 (phone sideways), and at least 44px high (37px sideways).

### 2026-12-25 — conventions and bug log

- `AGENTS.md` now holds the coding conventions itself.
- `BUGS.md` for out-of-scope bugs; the rules are in `AGENTS.md`. Starts
  empty.
- Added test and translation rules (`.github/instructions/`), the
  `/browse-app` skill, CI, `pnpm licenses:update`, `pnpm analyze` and the
  first e2e test. Vitest runs in `vmThreads`.
- `docs/reference/`: sounds (since moved into the app), daily puzzles, code guessing, offline and launch
  notes, for later. Nothing in the app uses it; its tests are not part of
  `pnpm test`.

### 2026-12-25 — River Crossing chapter 3: the guard dog

- Rule, solver support, a shield in the rule strip and the help (14
  languages, not read by native speakers), levels 21–30.
- Played in Chromium: all ten won with the solver's solutions, a loss,
  Arabic, dark. The rule strip takes two lines at 375px and below on levels
  with four pairs and the dog, which pushes the start shore further under
  the dock on short windows.

### 2026-12-25 — River Crossing's first 20 reordered

- `bystander` and `chain-three-seats` replace the repeats `two-wolves` and
  `chain`; the order follows 0005, whose rules are now tests.

### 2026-12-25 — River Crossing levels measured

- `docs/river-crossing/`: every level with its difficulty and a solution
  (generated), and the graph theory behind it. No level changed.
- Today's animals allow 552 different puzzles in 45 shapes (limits in
  `theory.md`), so 100 levels fit, but few of them are easy.
- The solver in `logic.test.ts` stays: it plays by `findEaten`, so it checks
  the analysis independently.

### 2026-12-24 — design decision records

- `docs/product/decisions/`: README with the rules and a template, and four
  records moved out of this file and `docs/game-ideas.md`.

### 2026-12-24 — GameButton

- Replaced the copied button classes in both `Controls`, `LevelResult` and
  `ResultPanel`.
- Measured in Chromium at 393×852 and 320×852: same sizes and colours as
  before, except River Crossing's grey "play again" after a win, now 44px on
  the narrowest screens like the other grey buttons.

### 2026-12-24 — oxlint before each commit, all packages updated

- Every package is at its latest version; majors: TypeScript 7 (no `baseUrl`
  or `ignoreDeprecations` in the tsconfigs), Vitest 5, jest-dom 8. pnpm
  itself stays at 11.
- Clicked through the production build in Chromium at 393×852: the three
  games' help, a Find 5 Mistakes win, Settings, Arabic after reload.

### 2026-12-24 — Find 5 Mistakes: icons on every level

- Digits are gone from ★★ to ★★★★; `tiles` and `valueCount` left the level
  config (`VALUE_COUNT` is shared).
- Looked at all levels in Chromium at 393×852, 375×553 and 1280×800; the
  smallest icon is 14px (★★★★ at 375×553).

### 2026-12-24 — file-based routing

- Routes come from the files in `src/pages/`; `loadPage` is gone from
  `GAMES`.
- Deleted the unused `ComingSoon` page and its texts: a game is listed only
  once it is built.

### 2026-12-24 — River Crossing

- Rules, levels and solver test, progress store, then the page with texts in
  14 languages.
- `GameLayout`'s `highScores` is optional; `AnimalFace.tsx` exports
  `FaceDisc` and `Eyes` for the new pictures; `animate-nudge` in
  `src/index.css`.
- Played in Chromium: all 20 levels won by clicking a solver's solutions, a
  loss, keyboard only, reduced motion, Arabic, dark; 393×852, 393×660,
  1280×800. The dock covers part of the start shore until you scroll on
  short windows (375×553, and 393×660 with two rows of items).

### 2026-12-24 — Find 5 Mistakes

- Random helper shared (`src/features/game-shell/random.ts`), rules,
  machine, page, 14 languages. `GameLayout` got `isWide` for two boards.
- Mark animations are theme utilities in `src/index.css`
  (`animate-draw-ring`, `animate-pop`, `animate-miss-ripple`).
- Played in Chromium at 393×852 and 1280×800, light and dark: win and save,
  near taps on ★★★, miss, give up, new game, quit, level remembered,
  reduced motion, Arabic. Both screens and the dock fit down to 375×553.

### 2026-12-07 — help, SVG art, languages

- Flat SVG animal faces and medals; faces at 3:1 contrast or more.
- "?" help popover beside each game's name; Treasure Dig explains its
  clue with a 5×5 example map.
- 14 languages with the Settings sheet (gear in the header). Checked
  German (remembered after reload) and Arabic (RTL, sheet from the left)
  at 393×852.

### 2026-12-07 — Treasure Dig

- Rules + solver test, machine, playable page.
- Played in Chromium at 393×852, light and dark: 1★ win in 2 digs with
  fading, 2★ ring and a loss with the chest revealed, 3★ dice dots win,
  level remembered after reload.
- `/_debug/game-shell` saves to its own `debug` high-score list.

### 2026-12-07 — shared game layout

- High-score store with tests, layout components + test,
  `/_debug/game-shell` page.
- Clicked through at 393×852, light and dark: win, pick animal, entry
  highlighted, play again, 3-star level offers the last animal first.
- Dev-server gotcha: `pkill -f "vite --port 5190"` misses it; the process
  runs as `.../vite/bin/vite.js --port 5190`. Find it with
  `lsof -t -nP -iTCP:5190 -sTCP:LISTEN`.

### 2026-12-07 — landing page

- Theme tokens, i18n, landing page + routing + favicon.
- Checked in Chromium at 393×852 and 1280×800, light and dark.
- Test: `src/features/landing/pages/Landing.test.tsx` (each card opens its
  game's page; unknown paths go home).

### 2026-12-07 — first game and audience

- Moved the ideas file to `docs/game-ideas.md`.
- Dropped Oracle; Treasure Dig is the first game. Added the kid-friendly,
  no-reading rules to the ideas file.

### 2026-12-07 — project setup

- `pnpm init`; installed the dependencies.
- Tooling: `.npmrc`, `pnpm-workspace.yaml`, `oxfmt.config.mts`,
  `oxlint.config.mts`, tsconfigs, `vitest.config.ts`, `playwright.config.ts`,
  `components.json`, `vercel.json`, `.vscode/`, `.claude/settings.json`,
  husky hooks and the `scripts/` they call.
- Minimal app shell (`index.html`, `src/main.tsx`, `src/app/App.tsx`,
  `src/index.css`) so typecheck, lint and build have inputs. `pnpm check`
  and `pnpm build` pass.
- Note: `pnpm test:run` fails until the first `*.test.ts(x)` exists
  (Vitest reports "no test files").
