# Domain docs

How the engineering skills use this repo's domain documentation. Single-context.

## Before exploring, read these

- `MEMORY.md`, and `src/features/<game>/MEMORY.md` for the game you work on.
- `GLOSSARY.md` at the root, if it exists. `/domain-modeling` creates it when a
  term is first settled; don't flag that it's missing.
- The records in `docs/product/decisions/` that touch the area. Its `README.md` is the index.

## Decision records

Where a skill says "ADR" or `docs/adr/`, use `docs/product/decisions/`, and follow its `README.md`
over the skill's own ADR format. Never create `docs/adr/`.

- A changed rule overwrites its record; no new record supersedes an old one.
- Tooling and code structure go in a `MEMORY.md`, not in a record.

## Use the glossary's vocabulary

Name things as `GLOSSARY.md` does, in tickets, tests and code. If a term is missing, note it for
`/domain-modeling`.

## Conflicts with a record

Say so, citing its number: _"Contradicts 0003 (no clock while playing), because…"_. If the user asked
for the change, overwrite the record.
