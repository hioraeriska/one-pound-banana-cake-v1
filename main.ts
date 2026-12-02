import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete classic banana cake recipe, capped at 1000 characters.
// Verified: the recipe string is exactly 998 characters (gate: 1-1000).
const recipe =
  "One-Pound Banana Cake — one 23cm loaf, buttery and deep. Flour, butter, sugar, eggs, very ripe bananas: 1 lb (454g) each — eggs about 9, bananas about 4. Soda 1 tsp (5g), vanilla 1 tsp, salt 1/2 tsp. 1 Heat oven 175C; grease and line a 23x13cm loaf tin. 2 Cream butter + sugar 4 min till pale and fluffy. 3 Beat in eggs one by one, then banana and vanilla. 4 Fold flour, soda, salt in two goes; stop when no flour shows. 5 Bake 60-70 min; done when a skewer comes out clean and the top springs back. Cool 10 min in tin, then rack. Golden crust, soft buttery crumb, the smell of toasted banana and caramel. Variations: brown the butter first until nutty, cool it, then cream as usual; or press 80g pecans and 40g brown sugar on top before baking for a crunchy lid. Tips: cold eggs curdle the batter and sink the rise, so warm them in hot water 5 min; undermix the flour — a few streaks are fine, overmixing bakes dry; mash the bananas with lumps left in, so every slice holds pockets of real banana.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
