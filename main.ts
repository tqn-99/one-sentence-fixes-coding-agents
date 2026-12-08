import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (146 characters, max 200): a system prompt line for AI
// coding agents that targets a real failure mode — hallucinated library
// calls. It names the exact behavior (verify against the installed
// version's docs) and closes the loop (say so instead of inventing).
const SENTENCE =
  "Before calling any library function, verify it exists in the installed version's docs; if you cannot verify it, say so and do not invent the call.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 200.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
