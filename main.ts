// Sell Ice to a Penguin in One Line — make.fun entry (program/v1).
// Writes the pitch line to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (falls back to ./output/entry.txt for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You stand on the free stuff all day — but you drink the good stuff. One cube of single-vintage glacier: it chills your drink and never waters it down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
