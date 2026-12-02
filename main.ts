// Entry program for the make.fun bounty u-hamsyh-send-x-to-hammsyyh-257cec1c.
// Runs on Node 22 with the standard library only.
//
// The entry itself is the X post, not this program: all this program does is hand
// the gate the post's address, by copying POST.json from the repository into the
// output directory. It reads nothing else, reaches no network, and writes the same
// bytes on every run, so the two grading runs agree.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POST.json");
const target = join(outputDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy POST.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
