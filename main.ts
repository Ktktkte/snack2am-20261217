// snack2am-20261217 — The 2 AM Three-Ingredient Snack Recipe Contest
// Program entry for make.fun: writes the final recipe text to entry.txt
// in $MAKEFUN_OUTPUT_DIR (fallback: /output). No input files are read;
// the recipe text is inline so the entry works from any working directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The contest requires a single snack recipe of at most 600 characters
// using exactly three ingredients. Keep the final entry text in one
// clearly named constant so its length is easy to audit and validate.
const MIN_ENTRY_LENGTH = 1;
const MAX_ENTRY_LENGTH = 600;

const SNACK_RECIPE_ENTRY_TEXT = `Crispy Cheese-Egg Tortilla
Exactly 3 ingredients:
1. 1 flour tortilla
2. 1 egg
3. A handful of shredded cheese
Steps: Beat the egg in a mug. Pour it into a hot dry pan, lay the tortilla on top, press 1 minute. Flip, scatter cheese, fold in half. Cook 1 more minute until the edges crackle and cheese pulls. Eat with your hands, straight from the pan. No extras, one pan, zero washing-up pile.`;

/**
 * Fail fast if the entry text ever drifts outside the contest limits,
 * instead of silently writing an ineligible entry.txt.
 */
function validateEntryText(text: string): void {
  if (text.length < MIN_ENTRY_LENGTH || text.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry text must be ${MIN_ENTRY_LENGTH}-${MAX_ENTRY_LENGTH} characters, got ${text.length}`,
    );
  }
}

function main(): void {
  validateEntryText(SNACK_RECIPE_ENTRY_TEXT);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim()
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
  // Create the output directory if needed; never delete it (the grader
  // may mount it read-only-managed / bind-mounted).
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, SNACK_RECIPE_ENTRY_TEXT, "utf8");
  console.log(
    `Wrote ${SNACK_RECIPE_ENTRY_TEXT.length} characters to ${outputPath}`,
  );
}

main();
