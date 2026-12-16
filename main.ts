// snack2am-20261217 — The 2 AM Three-Ingredient Snack Recipe Contest
// Program entry for make.fun: writes the final recipe text to entry.txt
// in $MAKEFUN_OUTPUT_DIR (fallback: /output). No input files are read;
// the recipe text is inline so the entry works from any working directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText = `Crispy Cheese-Egg Tortilla
Exactly 3 ingredients:
1. 1 flour tortilla
2. 1 egg
3. A handful of shredded cheese
Steps: Beat the egg in a mug. Pour it into a hot dry pan, lay the tortilla on top, press 1 minute. Flip, scatter cheese, fold in half. Cook 1 more minute until the edges crackle and cheese pulls. Eat with your hands, straight from the pan. No extras, one pan, zero washing-up pile.`;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim()
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
  // Create the output directory if needed; never delete it (the grader
  // may mount it read-only-managed / bind-mounted).
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entryText, "utf8");
  console.log(`Wrote ${entryText.length} characters to ${outputPath}`);
}

main();
