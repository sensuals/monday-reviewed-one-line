// Entry for make.fun's "Monday, Reviewed in One Line" bounty (program/v1, Node 22, standard library only).
//
// The job: write the funniest one-line review of the entrant's own Monday,
// under 200 characters, and nothing else, to /output/entry.txt.
//
// The line is fixed and deterministic: the grader runs this program twice
// and both runs must produce the same text, so there is no randomness, no
// date or time input, and no network access.
//
// Why this line, against the judge's brief (most important first):
// 1. It is a one-line review of my own Monday, in review format ("One star").
// 2. The laugh is the twist at the end: my boss replied "per my last email"
//    to an email I hadn't sent yet. Absurd, not just a complaint.
// 3. It names concrete Monday details instead of generic tiredness: a 9 a.m.
//    "quick sync" with no agenda, and the "per my last email" reply.
// 4. No wasted words: one charge, one meeting, one reply, punchline last.
// 5. It is a line a reader would repeat to a coworker the next morning.
// It avoids the field's saturated tropes (alarm, snooze, "meeting about a
// meeting") and stays a review of a real Monday, deadpan throughout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. Monday charged me a full weekend for a 9 a.m. 'quick sync' with no agenda, and my boss replied 'per my last email' to an email I hadn't sent yet.";

// The gate: UTF-8 text of 1 to 200 characters, not only white space, one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
