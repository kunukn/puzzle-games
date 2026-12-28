# 0011 — What a player meets often comes in several variants; what carries a meaning never changes

- **Updated:** 2026-12-28

## Context

A child plays many levels in a row and meets the same animals and sounds hundreds of times. The same picture or sound over and over gets dull, and a sound gets annoying, also for the adults nearby.

## Decision

Anything a player meets often has at least three variants, and the same one doesn't come twice in a row.

- **Characters:** several looks for each animal (0002).
- **Sounds:** three or more clips for each animal's voice, and three for what happens on every trip (0006).
- **The scene:** another weather for each level (0007).
- **Signals stay the same:** the warning sign, the heart, the buttons, and the tunes for a win and a loss. A child learns them once.
- **A variant is still the same thing.** Each dog looks and sounds like a dog, and no variant is a clue.
- **Looks stay, sounds take turns.** An animal keeps its look for the whole level, so a child knows who is who. Its voice changes each time.

## Alternatives considered

- **One good version of everything.** Less to draw, find and download, but it wears out.
- **Pure chance.** The same variant can come several times in a row, which is what this avoids.
- **Only changing the pitch or the shade.** Too small a difference on its own: three grey cats still looked the same (0002).

## Consequences

- A new animal needs at least three looks and three voices. Fewer is fine until good ones are found.
- More files to download for offline play (0010), so clips are short.
- `/_debug/river-crossing/icons` and `/_debug/river-crossing/sounds` show every variant.
