// Adulthood, Reviewed in One Sentence — entry program (Node 22, stdlib only).
// Writes one single-line product review of being an adult to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const review =
  "One star: I ordered freedom and got bills, laundry, and a Sunday-night dread that starts before the weekend is even over.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
