// Indonesia in One Line — entry for u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes a single promotional line about Indonesia to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node 22+ stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Climb Mount Bromo before dawn \u2014 2,329 metres up, the crater smoking below you \u2014 and for $10 a jeep ride you'll watch thirty volcanoes catch fire at sunrise and never see a morning the same way again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: 1-280 characters (code points), exactly one line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Self-check: the written file round-trips byte-identical.
const roundTrip = readFileSync(outFile, "utf8");
if (roundTrip !== LINE) {
  throw new Error("written file did not round-trip byte-identical");
}

console.log(`Wrote ${outFile}: ${chars.length} characters`);
console.log(LINE);
