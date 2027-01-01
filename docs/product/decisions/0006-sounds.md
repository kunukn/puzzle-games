# 0006 — Actions sound like real objects, only a win or a loss gets music, and sound is on by default

- **Updated:** 2027-01-01

## Context

Sound can tell a child who can't read what just happened (0001). But many play in quiet places, next to other people.

## Decision

What happens on the board has a sound of its own, and only the end of a game gets a short tune. **Sound** in Settings covers every game and starts on.

- **Recorded, not synthesised.** Every clip is CC0, mostly from Kenney and Freesound (`public/sounds/LICENSE.md`).
- **River Crossing:** a tap for getting into the boat, the same tap lower and softer for getting out, a clack as the boat leaves, a soft stroke through water on the way and a thud as it lands. A cow or an elephant boards with a heavier knock, as it needs two seats. Then a rising tune for a win, or the same notes falling for a loss.
- **One Sound switch, and in River Crossing three more under it: Animals, Water and Tunes.** Each can be left out without the others, as what one player loves is what tires the next. All start on, as most players never open Settings. The basic sounds have no switch: the tap, the heavier knock, the clack, the thud and the knock for a tap that isn't allowed are heard whenever Sound is on. Sound off is silent in every game. It locks the three but keeps them as they were.
- **A group plays a sample when it is turned on,** so nobody has to read what it is.
- **A new sound joins the group it belongs to,** and the basic ones only when it answers a tap or tells what the boat does. A fourth group needs a reason: something heard often that some will want gone.
- **One volume for every game,** a slider under the sound choice, for when the device's own volume would turn down music or a video too. It starts at 50%, so there is room both ways, and ends at 10%, which is very quiet, though only Off is silent. That is for a phone kept at its loudest so that a call is heard. The steps grow towards the bottom (the value squared), so the quiet end has real choices. A tap sounds on letting go.
- **The water stays in the background.** It is heard on every trip, so it is much quieter than the clack, swells and fades instead of starting at once, and is over before the thud. The switch is for taste: if most find it tiring, make it quieter for all.
- **With Animals on, whoever boards also says something,** softly, on top of the tap. Getting out is only the tap. Food says nothing. The owl makes a small sound in its sleep (0002): its two faint, short hoots, a little under the other voices. Much softer, and the tap hides them.
- **With Animals on, a loss is told in sound:** the eater's voice with the warning sign, then what comes of it, then the tune. Whoever runs away is heard (only one of them when the lion scares off several, or it would be a din), with six quick steps that fade, on grass or in snow as the scene shows (none when only the owl or the sparrow leaves, as they fly), and corn or cheese is munched. With reduced motion nobody is seen running, so there are no steps. An animal that is eaten makes no sound, as that would be grim.
- **The owl is dramatic once it is awake.** It gives a loud hoot with the warning sign, and a higher, louder one as it takes off. These two hoots are never heard while it sleeps. When the lion scares it off, it is heard once, like anyone else.
- **The lion grunts when it boards and roars when it scares everyone off.** Its two sounds differ a lot, and the roar belongs to the big moment. It is heard as the mouth opens, just after the breath (0007). Every other animal but the owl has one voice for both.
- **A tap that isn't allowed is silent the first time.** The second one in a row on the same item, or on the grey sail button, knocks softly as it shakes (0001).
- **Sounds take turns** (0011): the voices, the munch, the knock, and the boat's clack, water and thud. The turn is per kind, so two dogs that board after each other differ.
- **Each item has its own tap and its own pitch,** and they stay the same.
- **Real animals, short and friendly.** A yip, not a snarl. The skunk is another small animal, and the kangaroo a person who clicks their tongue, as no free recording of either was found. The budgie is a real yellow one, in short bursts of chatter where the sparrow has single chirps, and is also heard as it takes off.
- **A sound waits for its picture.** Nothing of a loss is heard before the warning sign on the wolf (0007), not when the boat leaves.
- **Sound is never needed to play.** Everything heard can be seen too.

## Alternatives considered

- **Off by default.** Safe in quiet places, but most players never find a setting that starts off.
- **Sounds for menus and settings.** Heard on every tap: noise rather than feel.
- **A switch per game.** More to find and understand, for the same wish: quiet. The three groups only show in the game that has them.
- **A choice of three: Off, Simple or Animals,** as it was until 2026-12-31. Each step added to the one before, so it had no place for animals without the water.
- **Three tiles to tick** for the groups. Smaller, but they look like the tiles for Appearance and Hints, where only one can be chosen.
- **A volume for each group,** also for the animals alone. Too much to set, and if one is too loud beside the taps, that is for us to fix.
- **A page of its own for sound.** One more step, for three switches.
- **Starting without the animals,** as it was at first. Calmer, but most players would never find them.
- **Starting at 100%.** Sound comes unasked, so it should be modest, and nobody could turn it up.
- **Starting at 70%,** as it was until 2027-01-01. About 6 dB louder, for a sound that comes unasked.
- **Equal steps of 2.4 dB,** as it was at first. 10% was still too loud on a phone at its loudest, and a 5% below it would have sounded the same.
- **Low, medium and high** as buttons for the volume. One more row of three, beside Appearance and Hints.
- **A deep thump for the heavy animals.** Kenney's soft and heavy hits are nearly silent on a phone: about 12 dB under the tap once everything below 300 Hz is gone.
- **A voice that stays with each animal,** like its looks. A dog that goes back and forth would bark the same way all level.
- **The animal's own voice for a tap that isn't allowed.** It sounds as if boarding worked.
- **Voices on a win.** Several animals at once would blur the tune.
- **A silent owl,** as it was until 2027-01-01, because it sleeps. Next to the others it seemed forgotten.
- **A snoring owl,** after its hoot or instead of it, as it boards. Tried on 2027-01-01 with a cartoon snore, a cat's and a bulldog's, and it didn't work. Its head nods instead (0007).
- **Waves lapping at a shore** for the water, or a canoe on a stream. The one has more noise behind it, and the other was recorded so quietly that it would hiss.
- **Pixabay, Mixkit and the BBC's archive.** The first two limit passing the files on, and this repo is public; the BBC's are not for commercial use.
- **A sound switch in the game itself.** One more button beside the ones a child needs.

## Consequences

- Nothing plays before the first tap: browsers don't allow it. So the first tap in a game should make a sound.
- A game's machine emits what happened, and one hook per game plays it (`useRiverCrossingSounds`). The player (`game-shell/sound.ts`) and the switch (`game-shell/settings.ts`) are shared.
- The animals' clips are MP3, which every browser plays, at about 6 KB each. MP4 was hardly smaller. They load after the basic sounds. A clip that can't be loaded, of either kind, is only silent itself, and the game goes on.
- On iPhones, Safari and the installed app share one audio output. The player lets go of it while the page is hidden; the code around `interrupted` and its tests are there for that.
