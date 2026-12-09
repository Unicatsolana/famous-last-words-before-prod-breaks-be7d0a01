// Local test pattern for judged-text entries (templates v1.0).
// Set the limits from the bounty RULES, then: node test_entry.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const MAX_CHARS = 140; // kit RULES gate: 1-140 characters
const MAX_LINES = 1; // one line
const ENTRYPOINT = process.env.ENTRYPOINT ?? "main.ts";
const OUTPUT_FILE = "entry.txt";

function runOnce() {
  const dir = mkdtempSync(join(tmpdir(), "judged-text-"));
  execFileSync("node", [ENTRYPOINT], {
    env: { ...process.env, OUTPUT_DIR: dir },
    stdio: ["ignore", "pipe", "pipe"],
  });
  return readFileSync(join(dir, OUTPUT_FILE));
}

const a = runOnce();
const b = runOnce();
if (!a.equals(b)) throw new Error("FAIL determinism: two runs differ");
const text = a.toString("utf8");
if (/TODO|PLACEHOLDER|<[^>]+>/.test(text)) throw new Error("FAIL placeholder in entry text");
const body = text.endsWith("\n") ? text.slice(0, -1) : text;
if (body.length > MAX_CHARS) throw new Error(`FAIL length ${body.length} > ${MAX_CHARS}`);
if (body.split("\n").length > MAX_LINES) throw new Error("FAIL line count over limit");
console.log(`PASS determinism byte-identical, ${body.length} chars, ${body.split("\n").length} line(s)`);
