// Midnight Pantry Rescue Recipe Card
// Zero-dependency entry generator: writes one recipe card to entry.txt.

// Step 1: Compose the recipe card. Every ingredient is a cupboard staple,
// quantities are exact, and the method is written for a tired cook who
// is not going to the shop at midnight.
const recipe = `CRISPY CHICKPEA & TAHINI-CHILI NOODLES (1 bowl, 12 min)

Cupboard staples:
85 g instant ramen (bin the flavour sachet)
120 g canned chickpeas, drained, patted dry
1 tbsp oil, 1 tsp smoked paprika, pinch of salt
2 tbsp tahini, 1 tbsp soy sauce, 2 tsp rice vinegar
1-2 tsp chili crisp, 1 tsp honey, 1/2 tsp garlic powder

Method:
1. Fry chickpeas in oil, medium-high, 6-7 min, shaking the pan,
   until golden and crisp. Add paprika and salt for the last
   30 seconds; tip onto a plate.
2. Boil noodles in the same pan 3 min. Save 2 tbsp of the
   starchy cooking water before draining.
3. In your bowl, whisk tahini, soy, vinegar, chili crisp,
   honey, garlic powder and hot noodle water into a glossy sauce.
4. Add drained noodles; toss 30 seconds to coat. Top with
   chickpeas. Eat immediately.

Pro tip: Dry chickpeas crisp, wet ones steam. Pat them really
dry and don't crowd the pan, so they stay crunchy on silky noodles.
`;

// Step 2: Validate the card against the brief before writing anything:
// it must sit between 600 and 950 characters, newlines included.
const charCount = recipe.length;
if (charCount < 600 || charCount > 950) {
  throw new Error(`Recipe card is ${charCount} characters; need 600-950.`);
}

// Step 3: Resolve the output directory. The grader provides
// MAKEFUN_OUTPUT_DIR; locally we fall back to ./output next to the cwd.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";

// Step 4: Create the output directory if needed. Recursive mkdir is safe
// when it already exists, and we never delete or chmod the directory
// itself, since the grader mounts it read-only-parent style.
mkdirSync(outDir, { recursive: true });

// Step 5: Write the recipe card as entry.txt inside the output directory.
// The content is fixed, so repeated runs produce identical bytes.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");

// Step 6: Make the output file world-readable so the grader can collect
// it regardless of which user ran this script.
chmodSync(outPath, 0o644);

// Step 7: Report what was written, including the verified character
// count, so the run log shows the card met the brief.
console.log(`Wrote ${outPath} (${charCount} characters)`);
