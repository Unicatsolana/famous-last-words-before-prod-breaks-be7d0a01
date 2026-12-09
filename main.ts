// Judged-text entrypoint (templates/judged-text v1.0).
// Famous Last Words Before Prod Breaks: one English line <=140 chars
// written to /output/entry.txt (kit RULES gate: 1-140 chars UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "I'll set the flag to 100%, skip the canary, and let 40,000 checkouts be our load test.";
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";
const TRAILING_NEWLINE = true;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(
  join(OUTPUT_DIR, OUTPUT_FILE),
  TRAILING_NEWLINE ? `${ENTRY_TEXT}\n` : ENTRY_TEXT,
  "utf8",
);
