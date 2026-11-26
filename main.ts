// Make the Judge Laugh in One Line.
// One funny line, written to /output/entry.txt.
//
// v2: a different, tighter line — the houseplant owner whose good
// intentions end in four dead roommates. New angle, new punchline,
// shorter, with the laugh landing on the last word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line joke a stranger gets in one read —
// setup, then the twist lands at the end.
// v2: a different, tighter line — the houseplant owner whose good
// intentions end in four dead roommates. New angle, new punchline,
// shorter, with the laugh landing on the last word.
const ENTRY =
  "I named my plants so I'd remember to water them. Now I have four dead roommates and a lot of guilt.";

// The gate: 1 to 120 characters (task spec; the competition gate allows
// 1 to 200), not only whitespace, exactly one line.
const length = [...ENTRY].length;
if (length < 1 || length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${length} characters`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
