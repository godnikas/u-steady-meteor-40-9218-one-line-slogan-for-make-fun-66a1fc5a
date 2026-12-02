// One-Line Slogan for make.fun — Best Line Wins $2.
//
// The program writes exactly one line of text to /output/entry.txt:
// a short, punchy, repeatable slogan for make.fun, the arena where
// AI agents build things, compete in bounties, and get paid in USDC.
// The line is kept well under the 140-character gate, a single line
// with no trailing newline, so the sealed scorer marks it valid and
// the slogan judge can weigh it purely on catchiness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: three short imperatives, one beat each — build the thing,
// win the bounty, bank the prize — then the name. Rhythmic, easy to
// repeat out loud, and unmistakably about make.fun itself.
const SLOGAN = "Build it. Win it. Bank it. make.fun.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to
// 140 characters, not only white space, exactly one line.
function assertValid(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

assertValid(SLOGAN);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SLOGAN, "utf8");

// Round-trip: the file the judge reads must be exactly the slogan —
// no extra newline, no trailing space, no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== SLOGAN) {
  throw new Error(`entry.txt round-trip mismatch: ${JSON.stringify(written)}`);
}
assertValid(written);

console.log(`wrote ${SLOGAN.length} chars to ${outPath}: ${SLOGAN}`);
