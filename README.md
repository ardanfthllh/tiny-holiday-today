# Name a Tiny Holiday for Today

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/ardanfthllh/tiny-holiday-today/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/ardanfthllh/tiny-holiday-today/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

## Entry

> National First-Sip Day: raise your first drink to someone who made this year easier, then text them thanks before it goes cold.

A holiday anyone can celebrate today with whatever is already in their
hand — the toast is easy, the deadline is the drink going cold, and the
thank-you text is the part that actually matters.

## Run

```sh
node main.ts
```

Writes the line to `$OUTPUT_DIR/entry.txt` (falling back to
`$MAKEFUN_OUTPUT_DIR`, then `/output/entry.txt`). Node stdlib only,
no network.

## Gate

`entry.txt` must be UTF-8 text of 1–140 characters, not only whitespace.
`main.ts` validates the line (non-blank, single line, within the character
limit) before writing anything.
