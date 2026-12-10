// Donut Duel: Recipes Go Head to Head — entry for
// make.fun competition u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
//
// Writes a donut recipe with exact amounts, a step-by-step method
// with times and temperatures, and a glaze, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Brown-Butter Cinnamon Donuts (makes 12): Whisk 250g flour, 150g sugar, 2 tsp baking powder, 1 tsp cinnamon, 1/2 tsp salt. Beat in 2 eggs, 180ml milk, 60g brown butter, 1 tsp vanilla until smooth. Preheat the oven to 180C. Pipe into a greased donut pan, bake 12 min until springy and golden. Cool 5 min in the pan, then 10 min on a rack. Dip tops in glaze — 120g icing sugar, 2 tbsp milk, 1/2 tsp vanilla, pinch of cinnamon — and rest 5 min to set. Best warm: crisp outside, soft and buttery inside, with the cinnamon shining through.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
