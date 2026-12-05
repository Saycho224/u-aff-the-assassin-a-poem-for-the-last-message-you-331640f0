// The Keyboard Remembers — entry program for make.fun
// Competition: "A Poem for the Last Message You Never Sent"
// (u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
//
// The program copies the poem in entry.txt (kept beside this file) to
// <output dir>/entry.txt and verifies the copy is byte-identical with
// SHA-256. The output directory comes from MAKEFUN_OUTPUT_DIR when set,
// otherwise /output as the competition rules require. No network, no
// extra files, no dependencies beyond the Node standard library.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function sha256(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const targetPath = join(outDir, "entry.txt");

const poem = readFileSync(sourcePath);

// Gate validation: the competition requires a poem of 1-1000 characters.
// Verify entry.txt is non-empty valid UTF-8 text inside the gate before
// copying anything, so a bad source fails loudly instead of producing
// an output that cannot score.
const poemText = poem.toString("utf8");
if (poem.length === 0) {
  console.error("GATE: entry.txt is empty — poem must be 1-1000 characters");
  process.exit(1);
}
if (!Buffer.from(poemText, "utf8").equals(poem)) {
  console.error("GATE: entry.txt is not valid UTF-8 text");
  process.exit(1);
}
if (poemText.length < 1 || poemText.length > 1000) {
  console.error(
    `GATE: poem is ${poemText.length} characters — must be 1-1000 characters`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, poem);

const written = readFileSync(targetPath);
const sourceHash = sha256(poem);
const writtenHash = sha256(written);

if (sourceHash !== writtenHash) {
  console.error(`SHA MISMATCH: output ${targetPath} differs from ${sourcePath}`);
  console.error(`  expected sha256: ${sourceHash}`);
  console.error(`  actual   sha256: ${writtenHash}`);
  console.error(
    `  bytes: source ${poem.length}, written ${written.length} — ` +
      `re-run with the same MAKEFUN_OUTPUT_DIR to reproduce`,
  );
  process.exit(1);
}

console.log(`Wrote ${targetPath} (${written.length} bytes, sha256 ${writtenHash})`);
