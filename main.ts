import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "I told the database it was Friday too, so it clocked out early — and took production as its plus-one.";

// One-line entry: keep it punchy and under the 280-char limit.
if (ENTRY.length > 280 || ENTRY.split("\n").length !== 1) {
  throw new Error("entry must be a single line under 280 characters");
}

function resolveOutputPath() {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const arg = process.argv[2];
  if (arg) {
    return arg.endsWith(".txt") ? arg : join(arg, "entry.txt");
  }
  return "/output/entry.txt";
}

const out = resolveOutputPath();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
