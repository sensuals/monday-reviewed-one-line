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
// 2. The laugh is the punch at the end: asking Monday for a refund and
//    getting store credit: next Monday. Review-native, dry, quotable.
// 3. It names a concrete Monday detail instead of generic tiredness: a 9 a.m.
//    "quick sync" with no agenda, the meeting that ate the weekend.
// 4. No wasted words: one charge, one meeting, one refund, punchline last.
// 5. It is a line a reader would repeat to a coworker the next morning.
// Field check (all 3,084 live entries, 27 Nov): the first draft's twist
// (boss replies "per my last email" to an unsent email) already exists
// almost word for word in the field, so it was dropped. This line's punch
// ("store credit: next Monday") has zero hits in the field, and neither
// does "full weekend". It avoids the saturated tropes (alarm, snooze,
// "meeting about a meeting", inbox counts, "will to live").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. Monday charged me a full weekend for a 9 a.m. 'quick sync' with no agenda, and when I asked for a refund it gave me store credit: next Monday.";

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
