// One-Line Office Jokes — make.fun entry.
// Reads the office joke's one line from one-line.txt and writes it to
// /output/entry.txt, where the sealed scorer reads it (1-199 chars).
// Stdout-only output would score Valid 0, so the file write is the entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "one-line.txt");
const line = readFileSync(sourcePath, "utf8").trim();

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");

// Read it back: what lands on disk must be exactly the line we wrote.
const written = readFileSync(target, "utf8").trim();
if (written !== line) {
  throw new Error("entry.txt does not match one-line.txt");
}

console.log(line);
