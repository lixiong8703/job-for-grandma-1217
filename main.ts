// Explain Your Job to Grandma in One Line — make.fun entry. Writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, deterministic.
// Writer notes: gate and word limit are re-checked before writing,
// so an over-long edit fails here instead of at grading time.
// MAKEFUN_OUTPUT_DIR lets local two-run tests stay byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

const MAX_CHARS = 200;
const MAX_WORDS = 25;
const chars = [...entry].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry length ${chars} outside 1-${MAX_CHARS}`);
const words = entry.trim().split(/\s+/).length;
if (words > MAX_WORDS) throw new Error(`entry ${words} words over ${MAX_WORDS}`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain links");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
