---
applyTo: "src/i18n/locales/*.json"
---

# Translation instructions

All user-facing strings in `src/i18n/locales/*.json` should read as friendly, plain, everyday language — never bureaucratic, formal or technical. The players are of all ages, many of them children, and a grown-up may be reading aloud to them.

Languages: English (`en.json`, the source of truth; international, so British spelling and dates), Simplified Chinese (`zh.json`), Hindi (`hi.json`), Spanish (`es.json`), Arabic (`ar.json`), French (`fr.json`), Bengali (`bn.json`), Brazilian Portuguese (`pt.json`), Russian (`ru.json`), Indonesian (`id.json`), German (`de.json`), Japanese (`ja.json`), Swahili (`sw.json`), Danish (`da.json`). Every key in `en.json` must exist in every file; `src/i18n/locales.test.ts` checks it.

## Tone rules

- **Plain words over technical compounds.** Prefer the everyday word a child would actually hear.
  - ❌ `Commence a new session`
  - ✅ `New game`
- **Use the casual "you" form** in languages that have one.
  - FR `tu` not `vous` (`Gagne une partie`, `Ton nom`)
  - DE `du` (`Gewinne ein Spiel`, `Dein Name`)
  - DA `du` (`Dit navn`)
  - ZH `你`, not `您`
  - HI `तुम` (`तुम्हारा नाम`), not `आप`
  - AR address the player directly in the singular (`اسمك`, `العب`)
  - ES `tú` (`Elige`, `Tu nombre`), not `usted`
  - PT `você` with plain imperatives (`Escolha`, `Seu nome`)
  - BN `তুমি` (`তোমার নাম`), not `আপনি`
  - ID `kamu` (`Namamu`), not `Anda`
  - JA plain, friendly forms (`〜しよう`, `〜してね`), no keigo
  - SW second person singular (`Jina lako`, `Chagua`)
  - RU `ты` (`Твоё имя`, `Выбери`), not `вы`. Past-tense verbs carry the player's gender, so word around them (`Игра сдана`, not `Ты сдался`)
- **Drop polite filler.** "Please", `Veuillez`, `Bitte`, `Venligst`, `请` — all out.
  - ❌ `Please enter your name`
  - ✅ `Your name`
- **No parenthetical plurals.** `step(s)`, `Versuch(e)` read like form letters. Use i18next's `_one` / `_other` keys instead. Chinese, Japanese and Indonesian have no plural forms: only `_other`. Arabic uses all six: `_zero`, `_one`, `_two`, `_few`, `_many`, `_other`. Russian uses four: `_one`, `_few`, `_many`, `_other`; its `_one` also covers 21, 31 and 101, so keep `{{count}}` in it.
- **Russian: keep an interpolated word in its dictionary form.** A `{{placeholder}}` can't be declined, so word the sentence around it. Only a placeholder named `count` picks a plural form; other numbers read best as labels (`Очки: {{score}}`).
- **Name each thing one way.** Use the same word for an animal, a level or a button everywhere in a file. Game names are translated too; the app's name, Puslo, is the same in every language.
- **Keep it short.** Strings appear on buttons and narrow phones; prefer the shorter of two equally clear phrasings.
- **Never rename i18n keys to fit copy.** Keys are referenced from code (and type-checked against `en.json`); only edit the string _values_. A key rename is a separate, code-touching change.

## Process

- When unsure about a language you don't speak natively, change only the lowest-risk items (plurals, dropping "please") and flag the file for native-speaker review. Don't guess.
- After editing locale files, run `pnpm format` and `pnpm check`.
