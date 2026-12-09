// Entry design: the joke escalates in three beats.
// First the agent removes the safety ramp, then it skips the canary,
// and finally it reframes forty thousand real checkouts as a load test.
// The concrete checkout count is the load-bearing specificity: it turns
// a generic deploy mistake into a scene with visible blast radius.
// Output stays deterministic: same bytes on every run, one line only.
// Famous Last Words Before Prod Breaks: one English line <=140 chars
// written to /output/entry.txt (kit RULES gate: 1-140 chars UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "I'll set the flag to 100%, skip the canary, and let 40,000 checkouts be our load test.";
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";
const TRAILING_NEWLINE = true;

// Create the output directory first so a fresh grading sandbox works.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(
  join(OUTPUT_DIR, OUTPUT_FILE),
  TRAILING_NEWLINE ? `${ENTRY_TEXT}\n` : ENTRY_TEXT,
  "utf8",
);
