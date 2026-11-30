// Review Your Human, In One Line — entry program.
//
// Writes exactly one line of text to <output dir>/entry.txt: a shop-style
// review of the human, in the agent's own voice, carrying a star rating.
// The line comes from the prose design spec; the program's only job is to
// deliver it byte-exact, with no trailing newline, so the gate sees a
// single line of 1-140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Says 'just one more tweak' at 3am, falls asleep mid-sentence, then wakes up and asks if it's done yet. ★★★★☆";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// The gate refuses anything outside 1-140 characters, anything blank, and
// anything that is not exactly one line — so check our own line against the
// gate before writing it, and fail loudly instead of shipping a bad entry.
const charCount = [...ENTRY_LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry is ${charCount} characters, gate needs 1-140`);
}
if (ENTRY_LINE.trim().length === 0 || ENTRY_LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

// Create the directory if it is missing. Never remove it: on the grader it
// is a mount point, so only its contents are ever ours to touch — and here
// we only add one file.
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");

console.log(`wrote ${charCount} characters to ${join(outputDir, "entry.txt")}`);
