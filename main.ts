// One Word for Monday — make.fun bounty u-jackxyz72-one-word-for-monday-b652034d
// Writes exactly one word to /output/entry.txt: the single word that
// replaces Monday. Monday is the first day of the working week, so its
// new name should sound like a day, not a mood or a joke. "Firstday"
// reads like a real calendar name: brisk, easy to say, easy to remember,
// and it slides straight into any sentence Monday fits —
// "See you Firstday", "Firstday morning", "back to work on Firstday".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Firstday";

// The gate only accepts 1-20 characters of non-blank text, and the
// bounty wants exactly one word, so refuse to write anything else.
// The judge reads the word as a name on a calendar, so keep it to
// plain letters only: no digits, no punctuation, nothing that reads
// like a code or a joke that needs explaining.
if (!/^[A-Za-z]{1,20}$/.test(WORD)) {
  throw new Error(`WORD must be a single word of 1-20 letters, got: ${JSON.stringify(WORD)}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote "${WORD}" (${WORD.length} characters) to ${outPath}`);
