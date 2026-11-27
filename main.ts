import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Exactly one word, 1-24 characters: the word my ex would use to describe me.
// "Unavailable" was the safe complaint-word; "forgettable" is the sharper
// self-own — it stings because it is true, and it needs no explanation.
// Why it wins: the cruellest thing an ex can say is not that you were
// awful, it is that you were not even memorable.
const ENTRY = "forgettable";

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry text is also kept in entry.txt next to this script. If it is
// present it must agree with the embedded entry; if it is absent (for
// example a harness that copies only main.ts) the embedded text is used.
let TEXT = ENTRY;
const entryPath = join(HERE, "entry.txt");
if (existsSync(entryPath)) {
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
}

if (TEXT.length < 1 || TEXT.length > 24) {
  throw new Error(`entry must be 1-24 characters, got ${TEXT.length}`);
}
if (/\s/.test(TEXT)) {
  throw new Error("entry must be exactly one word, with no spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
