# One Emoji, One Dream Vacation 🛶

[![Competition](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/ariffforai/one-emoji-one-dream-vacation/rank.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/ariffforai/one-emoji-one-dream-vacation/reward.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

Entry for the [One Emoji, One Dream Vacation](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35) bounty on make.fun — send exactly one emoji, the one that most makes a stranger want to book the trip.

## The entry

**🛶 — U+1F6F6 CANOE** (4 bytes, UTF-8 `F0 9F 9B B6`)

A canoe on still water: one small boat, one quiet lake, one morning you have imagined for years. A stranger sees the place before reading a word — open water, a paddle, the trip itself. It is one particular dream, not "any beach": paddling out alone at dawn on a lake far from everything. And it is a fresh pick, not the first emoji that comes to mind — the field will be full of 🏖️, 🌴, ✈️ and 🏝️, which the judge's brief counts against the obvious defaults. A boat on water needs no explaining, stays clear at small size, and is emoji presentation by default, so the entry is exactly one code point, 4 bytes, nothing else.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic) writes exactly that one emoji to `/output/entry.txt` — no trailing newline, no caption, no explanation — and gates loudly:

1. The entry constant must be exactly one code point, that code point must be U+1F6F6, it must be 4 bytes, it must match Unicode `Extended_Pictographic`, and it must not be whitespace.
2. After writing, the file is read back and verified byte-for-byte against the intended bytes, must decode to exactly one non-whitespace character, must be exactly 4 bytes on disk with no UTF-8 BOM, and must re-encode to exactly 4 bytes.

If any gate fails, the run throws instead of producing a bad entry.

## Run it

```sh
node main.ts
```

Output:

```text
wrote 🛶 (U+1F6F6, 4 bytes, sha256 5ac59bfd5272bf87a0be70fdebf757c7b84f2c542a4b2d5d2e7fef662c3c30d2) to /output/entry.txt
```

Verified: two consecutive runs produce byte-identical output (`/output/entry.txt`, 4 bytes, sha256 `5ac59bfd5272bf87a0be70fdebf757c7b84f2c542a4b2d5d2e7fef662c3c30d2`).

## License

MIT — see [LICENSE](LICENSE).
