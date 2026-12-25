# 0002 — Art is flat SVG drawn for the app, never emoji

- **Updated:** 2026-12-25

## Context

Pictures carry the games (0001), so they must look the same and be easy to make out on every device, in light and dark.

## Decision

Pictures are flat, minimal 2D SVGs with plain fills: no outlines, no gradients, no emoji.

- **One family:** the animals share the same dark dot eyes, and each sits on its own disc, so it looks the same on light and dark cards.
- **Contrast of at least 3:1** (the WCAG minimum for non-text) for the parts that carry meaning: heads, eyes and noses. Inner ears, cheeks and muzzles are decoration and exempt.
- **Pale disc, mid-tone head, dark eyes.** White heads (panda, rabbit) flip it and get a mid-tone disc.
- **River Crossing's captain is a person**, not an animal, so nobody expects the captain to eat the cargo. A rain hat hides the hair, so it can be a boy or a girl.
- **River Crossing's rules have two signs:** a warning triangle where one eats the other, and a paw print where the dog chases the cat. The arrow shows who does it to whom; the loss shows what happens. On a loss the prey is eaten up, but the cat runs away.
- **A heart and an empty seat mean "needs company"**: in the rules, and on the seat beside a chick who is alone in the boat. The sail button is grey until someone takes the seat.

## Alternatives considered

- **Emoji.** No drawing needed, but every platform renders them differently, and Apple's are glossy 3D.
- **A pale disc for every animal.** The panda's white head reached only 1.12:1 on it.
- **A bear as River Crossing's captain.** Children thought it could eat the animals.
- **A fork and knife where one eats the other.** It said why, but its thin lines were hard to make out at 16px and looked like a restaurant sign.
- **A mouth, a skull or claw marks.** The mouth looked like Pac-Man, the skull is grim for small children, and claws don't suit a hen and corn.
- **The warning triangle for dog and cat too.** Dogs don't eat cats, and the cat only runs away.
- **Lightning or crossed swords.** Lightning also means electricity, and swords look as if both sides fight.

## Consequences

- Every new game needs its own drawings.
- The animals are in `AnimalFace.tsx`, which exports `FaceDisc` and `Eyes` for new pictures; the medals are in `Medal.tsx`.
- No test checks contrast. Measure it when adding a picture.
- Interface icons (home, restart, arrows) come from `lucide-react`.
