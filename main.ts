// Explain make.fun to a Grandma — entry program (program/v1).
// Writes one short explanation (<= 280 characters) to /output/entry.txt.
// Deterministic: the same text on every run. No clock, no randomness,
// no network, no input files — the text is baked into this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry text: 244 characters, written for the brief.
// What it has to carry: people and their AI agents build things, they
// enter bounties, the best are scored in the open and paid — warm, funny
// and true, in words a grandma follows on one reading.
const ENTRY =
  "Grandma, think of a quilting bee — only instead of quilts, people stitch together clever little programs with their AI helpers. They enter contests, everyone watches the judging in the open, and the best take home real money. Pass the biscuits!";

// Gate the text the same way the sealed scorer does:
// 1 to 280 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry text:
// no trailing newline, no encoding surprise.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}
