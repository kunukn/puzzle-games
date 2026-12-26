# 0002 — Art is flat SVG drawn for the app, never emoji

- **Updated:** 2026-12-26

## Context

Pictures carry the games (0001), so they must look the same and be easy to make out on every device, in light and dark.

## Decision

Pictures are flat, minimal 2D SVGs with plain fills: no outlines, no gradients, no emoji.

- **One family:** the animals share the same dark dot eyes, and each sits on its own disc, so it looks the same on light and dark cards.
- **The same amount of detail on every face:** a nose, mouth or beak is one or two flat shapes, with a line or dots at most.
- **Animals that eat others look cheeky, not scary:** round eyes and no sharp teeth. The players are small children.
- **Contrast of at least 3:1** (the WCAG minimum for non-text) for the parts that carry meaning: heads, eyes and noses. Inner ears, cheeks and muzzles are decoration and exempt.
- **Pale disc, mid-tone head, dark eyes.** White heads (panda, rabbit) flip it and get a mid-tone disc.
- **River Crossing's captain is a person**, not an animal, so nobody expects the captain to eat the cargo. A hat hides the hair, so it can be a boy or a girl. The clothes follow the weather (0007).
- **River Crossing's rules have one sign:** a warning triangle, for "don't leave these two alone", whether one eats the other or the dog chases the cat. One sign is simpler to learn than two. The arrow shows who does it to whom; the loss shows what happens. On a loss the prey is eaten up, but the cat runs away.
- **River Crossing's dog is a border collie** with a green shield on its collar, the same shield as in the rules, so it looks like it guards the sheep. The players' dog stays a pet.
- **A heart and an empty seat mean "needs company"**: in the rules, and on the seat beside a chick who is alone in the boat. The sail button is grey until someone takes the seat.
- **A green check means "this is fine"**, where a rule is explained: beside a scene that is allowed, next to one with the warning triangle or the heart.

## Alternatives considered

- **Emoji.** No drawing needed, but every platform renders them differently, and Apple's are glossy 3D.
- **A pale disc for every animal.** The panda's white head reached only 1.12:1 on it.
- **A bear as River Crossing's captain.** Children thought it could eat the animals.
- **A wolf with slanted yellow eyes and fangs.** It looked angry, and scary for small children.
- **A beak with a ridge, a lower half and a tongue.** Too realistic beside the fox, cat and dog.
- **The players' pet dog as River Crossing's guard.** It didn't look able to stop a wolf. A German shepherd looks too much like the wolf, and a white mountain dog too much like the sheep.
- **A fork and knife where one eats the other.** It said why, but its thin lines were hard to make out at 16px and looked like a restaurant sign.
- **A mouth, a skull or claw marks.** The mouth looked like Pac-Man, the skull is grim for small children, and claws don't suit a hen and corn.
- **Lightning or crossed swords.** Lightning also means electricity, and swords look as if both sides fight.

## Consequences

- Every new game needs its own drawings.
- The animals are in `AnimalFace.tsx`, which exports `FaceDisc` and `Eyes` for new pictures; the medals are in `Medal.tsx`.
- No test checks contrast. Measure it when adding a picture.
- Interface icons (home, restart, arrows) come from `lucide-react`.
