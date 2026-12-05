import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "900 dinners steamed in silence while you took credit for the recipe. Tonight the warm light blinks it in Morse: season. The. Rice. First.";

const MAX_CHARS = 140;

function validateEntry(text: string): number {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars > MAX_CHARS) {
    throw new Error(`Entry too long: ${chars} > ${MAX_CHARS} characters`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must not contain a newline");
  }
  return chars;
}

const chars = validateEntry(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
console.log(`Wrote ${chars} characters to ${outFile}`);
