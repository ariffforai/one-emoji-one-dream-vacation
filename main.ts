// One Emoji, One Dream Vacation — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is a single emoji: U+1F6F6 CANOE (🛶).
//
// Why this one, against the judge's brief (most important first):
//   1. Lands on a dream vacation: a canoe on still water is a faraway
//      escape — one small boat, one quiet lake, one morning you have
//      imagined for years. It plainly names a trip, not a generic holiday.
//   2. Vivid at a glance, like a postcard: a stranger sees the place
//      before reading a word — open water, a paddle, the trip itself.
//   3. Personal and specific, not generic: not "any beach" — one
//      particular dream, paddling out alone at dawn on a lake far from
//      everything. It points at a single trip, not every holiday.
//   4. A spark of wit and surprise: the field will flood with the
//      defaults (🏖️, 🌴, ✈️, 🏝️). A canoe is a fresh, unexpected pick
//      that still plainly names a vacation — chosen, not the first emoji
//      that comes to mind.
//   5. Reads instantly across cultures and screens: a boat on water
//      needs no explaining, stays clear at small size, and is emoji
//      presentation by default — no variation selector needed, so the
//      entry is exactly one code point, 4 bytes, nothing else.
//
// Picks passed over, and why:
//   - 🏖️ / 🌴 / ✈️ / 🏝️: the defaults. The brief counts the obvious pick
//     against an entry, and the field will be full of them.
//   - 🌅 (sunrise over the sea): postcard-vivid, but generic — a
//     beautiful morning anywhere, not one particular dream.
//   - 🌋 (volcano): dramatic and specific, but it reads as expedition
//     or danger as much as a dream vacation.
//   - 🛖 (hut): a specific escape, but the glyph is unfamiliar on many
//     screens — criterion 5 penalises anything that needs explaining.
//   - ⛵ (sailboat, 3 bytes): the byte tie-break tempts, but without a
//     variation selector it renders as a flat text glyph on some
//     platforms, losing the postcard vividness; a canoe is colourful
//     everywhere.
//
// The program writes exactly that one emoji to /output/entry.txt — no
// trailing newline, no caption, no explanation — and gates loudly: if the
// entry is not exactly one emoji, or the file on disk is not exactly the
// intended 4 bytes, the run fails instead of submitting a bad entry.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F6F6}"; // CANOE — 🛶
const EMOJI_CODE_POINT = 0x1f6f6;
const EXPECTED_BYTES = 4;
const OUT_PATH = "/output/entry.txt";

// Gate 1: the entry constant must be exactly one code point, and that code
// point must be the intended canoe — nothing else may sneak in.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  throw new Error(
    `gate failed: entry must be exactly one emoji, got ${codePoints.length} code points`,
  );
}
if (codePoints[0].codePointAt(0) !== EMOJI_CODE_POINT) {
  throw new Error(
    `gate failed: entry code point is not U+1F6F6 (got U+${codePoints[0]
      .codePointAt(0)!
      .toString(16)
      .toUpperCase()})`,
  );
}
if (Buffer.byteLength(EMOJI, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `gate failed: entry must be ${EXPECTED_BYTES} bytes, got ${Buffer.byteLength(EMOJI, "utf8")}`,
  );
}
// Gate 1b: the single character must actually be an emoji (Unicode
// Extended_Pictographic) and must not be whitespace — mirroring the house
// gate (1–8 characters, not only white space) so a drifted constant can
// never slip through as a "valid" non-emoji entry.
if (!/^\p{Extended_Pictographic}$/u.test(EMOJI)) {
  throw new Error(
    `gate failed: entry is not an emoji character (got ${JSON.stringify(EMOJI)})`,
  );
}
if (EMOJI.trim() === "") {
  throw new Error("gate failed: entry is only white space");
}

mkdirSync("/output", { recursive: true });

// Write exactly the emoji: no trailing newline, no extra bytes.
writeFileSync(OUT_PATH, EMOJI, "utf8");

// Gate 2: read the file back and verify byte-for-byte what was written.
const written = readFileSync(OUT_PATH);
const expected = Buffer.from(EMOJI, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `gate failed: ${OUT_PATH} is not exactly the entry bytes ` +
      `(got ${written.length} bytes: ${written.toString("hex")}, ` +
      `expected ${expected.length} bytes: ${expected.toString("hex")})`,
  );
}
// Gate 2b: the file must decode as exactly one non-whitespace character —
// no trailing newline or stray byte may hide in it.
const decoded = written.toString("utf8");
if ([...decoded].length !== 1 || decoded.trim() === "") {
  throw new Error(
    `gate failed: ${OUT_PATH} does not decode to exactly one non-whitespace character`,
  );
}

// Gate 2c (byte-length validation gate): the file on disk must be
// exactly EXPECTED_BYTES long — no BOM, no trailing newline, no hidden
// byte — and the decoded text must re-encode to exactly that many bytes.
if (written.length !== EXPECTED_BYTES) {
  throw new Error(
    `gate failed: ${OUT_PATH} must be exactly ${EXPECTED_BYTES} bytes, got ${written.length}`,
  );
}
if (written[0] === 0xef && written[1] === 0xbb && written[2] === 0xbf) {
  throw new Error(`gate failed: ${OUT_PATH} starts with a UTF-8 BOM`);
}
if (Buffer.byteLength(decoded, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `gate failed: decoded entry re-encodes to ${Buffer.byteLength(decoded, "utf8")} bytes, expected ${EXPECTED_BYTES}`,
  );
}

const sha256 = createHash("sha256").update(written).digest("hex");
console.log(
  `wrote ${EMOJI} (U+1F6F6, ${expected.length} bytes, sha256 ${sha256}) to ${OUT_PATH}`,
);
