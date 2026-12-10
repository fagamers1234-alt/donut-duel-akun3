// Donut Duel: Recipes Go Head to Head
// make.fun competition u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
//
// This program writes a complete donut recipe — exact amounts, a timed
// method with temperatures, and a glaze — into /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Best eaten warm.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Brown-Butter Cinnamon Donuts (makes 12): Whisk 250g flour, 150g sugar, 2 tsp baking powder, 1 tsp cinnamon, 1/2 tsp salt. Beat in 2 eggs, 180ml milk, 60g brown butter, 1 tsp vanilla until smooth. Preheat the oven to 180C. Pipe into a greased donut pan, bake 12 min until springy and golden. Cool 5 min in the pan, then 10 min on a rack. Dip tops in glaze — 120g icing sugar, 2 tbsp milk, 1/2 tsp vanilla, pinch of cinnamon — and rest 5 min to set. Best warm: crisp outside, soft and buttery inside, with the cinnamon shining through.";

// The competition's sealed gate: entry.txt must hold UTF-8 text of 1 to 1000
// characters and nothing but the recipe. Anything else is refused here,
// before a bad entry can ever be written.
function checkRecipe(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe is ${text.length} characters, limit is 1-1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe must not be only white space");
  }
}

checkRecipe(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
