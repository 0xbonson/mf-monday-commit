// Writes the entry sentence the Monday-morning grader reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "fix: drop the health check timeout to zero, so it finally stops timing out";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), sentence + "\n", "utf8");
