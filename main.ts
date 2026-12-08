// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Recalculating… and honestly, at this point I'm just as lost as you are — I just say it in a calmer voice, in traffic, while we both pretend this shortcut exists.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
