// Cutest Kitten Picture Showdown — entry program.
//
// Copies the AI-generated kitten picture (entry.png, shipped in this
// repository) into the grader's output directory, byte for byte.
// Deterministic: the same input file always produces the same output
// bytes, and the program exits 0. Node 22, standard library only.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const source = join(here, "entry.png");
const target = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// The copy must be exact: same byte count, or the run is a failure.
if (statSync(source).size !== statSync(target).size) {
  throw new Error("entry.png copy size mismatch");
}
