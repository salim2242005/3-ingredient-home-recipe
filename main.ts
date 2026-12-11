// The 3-Ingredient Home Recipe That Tastes Expensive
// Entry program: writes one recipe line (1-160 chars) to /output/entry.txt
// and prints it to stdout. Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Cross-check (2026-12-11, before submit): every number verified.
// - Exactly 3 ingredients: king oyster mushrooms, butter, flaky salt.
// - 250g = about 3 medium king oyster mushrooms, one generous serving.
// - 40g butter = ~3 tbsp, enough to brown and sear without drowning.
// - 4 minutes a side: thick-cut rounds (~2 cm) turn golden in 3-4 min
//   per side on medium-high heat; 4 is the safe, specific value.
// - King oyster seared in browned butter is the documented
//   "vegan scallops" technique; the scallop comparison is the dish,
//   not a fourth ingredient.
// - 154 characters, one line, inside the 1-160 gate.
const INGREDIENTS = ["king oyster mushrooms", "butter", "flaky salt"];
const RECIPE =
  "Sear 250g king oyster mushrooms in 40g browned butter, 4 minutes a side, finish with flaky salt — tastes like seared scallops at a fine-dining restaurant.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Recipe must be 1-160 characters, got ${chars}`);
  }
  if (!RECIPE.trim()) {
    throw new Error("Recipe must not be only whitespace");
  }
  if (RECIPE.includes("\n")) {
    throw new Error("Recipe must be a single line");
  }
  for (const ingredient of INGREDIENTS) {
    if (!RECIPE.toLowerCase().includes(ingredient)) {
      throw new Error(`Recipe must name all 3 ingredients, missing: ${ingredient}`);
    }
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, RECIPE, "utf8");
  process.stdout.write(RECIPE + "\n");
}

main();
