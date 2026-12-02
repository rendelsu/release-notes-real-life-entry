import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "v2.4.1: Patched the 3 a.m. wake-up bug; it now fires at 3:04 a.m. with full bladder support. Known issue: still no reason.";

if (entryLine.length > 160) {
  throw new Error("entry line exceeds 160 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
