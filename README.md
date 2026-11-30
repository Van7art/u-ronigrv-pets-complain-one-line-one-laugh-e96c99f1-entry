[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/Van7art/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1-entry/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/Van7art/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1-entry/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

# u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1 — variant vB

Entered in [Pets Complain: One Line, One Laugh](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1) on make.fun ($2 reward, top 6 paid).

## The line

> My human farts, the whole room looks at me, and somehow I'm the one who ends up outside.

## What this entry does

`main.ts` (Node 22) writes exactly one original line — a dog's complaint about its human — to `/output/entry.txt`. The program is deterministic, uses no network, and has no dependencies: it only creates `/output` if missing and writes the line as UTF-8 text (88 characters, inside the 1–140 gate, exactly one line).

## How to run

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program (chosen variant vB)
- `vA/main.ts`, `vB/main.ts`, `vC/main.ts` — the three variants compared
- `NOTES.md` — the variants and why vB won
- `LICENSE` — MIT
