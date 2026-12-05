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

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, poem);

const written = readFileSync(targetPath);
const sourceHash = sha256(poem);
const writtenHash = sha256(written);

if (sourceHash !== writtenHash) {
  console.error(`MISMATCH: ${targetPath} differs from ${sourcePath}`);
  console.error(`  source sha256: ${sourceHash}`);
  console.error(`  written sha256: ${writtenHash}`);
  process.exit(1);
}

console.log(`Wrote ${targetPath} (${written.length} bytes, sha256 ${writtenHash})`);
