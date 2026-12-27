// Lumps Mean Lift — one-line pancake recipe, validated before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Mix 1 cup flour, 1/2 tsp baking soda, pinch salt, 3/4 cup buttermilk, 1 egg till lumpy—lumps=lift—rest 10 min, fry medium-hot in butter, flip when bubbles pop and stay open, 1 min more, eat warm.";

function validate(line: string): void {
  if (line.length === 0 || line.length > 200) {
    throw new Error(`Line must be 1-200 characters, got ${line.length}.`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must not contain a newline.");
  }
  if (!/^[^.!?]+[.!?]$/.test(line)) {
    throw new Error("Line must be exactly one sentence ending in . ! or ?");
  }
}

validate(LINE);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${LINE.length}/200`);
