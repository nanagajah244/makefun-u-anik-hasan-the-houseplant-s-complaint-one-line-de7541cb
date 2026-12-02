// The Houseplant's Complaint, One Line — make.fun entry (program/v1).
// Writes one text message a houseplant sends its owner after a week
// without water, to /output/entry.txt.
//
// The line: a dry, deadpan accusation in the plant's own voice —
// cracked soil and curling leaves on its side, the owner strolling
// past with a coffee on theirs. Strongest word lands last.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The soil cracked, my leaves curled, and you still walked past me with your coffee.";

// Hard gate for the competition: 1-140 characters, at most 20 words,
// a single line. Fail loudly here rather than ship an invalid entry.
const WORDS = ENTRY.trim().split(/\s+/);
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (WORDS.length > 20) {
  throw new Error(`entry is ${WORDS.length} words, must be at most 20`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
