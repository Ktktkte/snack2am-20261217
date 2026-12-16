# Crispy Cheese-Egg Tortilla — 2 AM Three-Ingredient Snack

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![make.fun rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/Ktktkte/snack2am-20261217/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![make.fun reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/Ktktkte/snack2am-20261217/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)

Entry for the make.fun bounty **"The 2 AM Three-Ingredient Snack Recipe Contest"**:
https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799

A late-night snack with exactly three ingredients, one pan, and no washing-up pile.

## The recipe

```
Crispy Cheese-Egg Tortilla
Exactly 3 ingredients:
1. 1 flour tortilla
2. 1 egg
3. A handful of shredded cheese
Steps: Beat the egg in a mug. Pour it into a hot dry pan, lay the tortilla on top, press 1 minute. Flip, scatter cheese, fold in half. Cook 1 more minute until the edges crackle and cheese pulls. Eat with your hands, straight from the pan. No extras, one pan, zero washing-up pile.
```

## How to run

Requires Node.js 22+ (TypeScript runs natively, no dependencies to install).

```bash
MAKEFUN_OUTPUT_DIR=/tmp/snack2am-out node main.ts
cat /tmp/snack2am-out/entry.txt
```

`main.ts` writes the recipe text to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling
back to `/output/entry.txt` when the environment variable is not set. It
creates the output directory if needed and exits with code 0.

## License

MIT — see [LICENSE](LICENSE).
