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
- **A sign shows what happens.** River Crossing's rules have a fork and knife where one eats the other, and a paw print where the dog chases the cat. On a loss the prey is eaten up, but the cat runs away.

## Alternatives considered

- **Emoji.** No drawing needed, but every platform renders them differently, and Apple's are glossy 3D.
- **A pale disc for every animal.** The panda's white head reached only 1.12:1 on it.
- **A bear as River Crossing's captain.** Children thought it could eat the animals.
- **A fork and knife for dog and cat too.** Dogs don't eat cats.
- **One conflict sign for every pair**, such as lightning or crossed swords. It says "bad" but not why, and doesn't suit a mouse and cheese.

## Consequences

- Every new game needs its own drawings.
- The animals are in `AnimalFace.tsx`, which exports `FaceDisc` and `Eyes` for new pictures; the medals are in `Medal.tsx`.
- No test checks contrast. Measure it when adding a picture.
- Interface icons (home, restart, arrows) come from `lucide-react`.
