// Solana 24h low prediction — single-line entry writer.
// The call is baked in: SOL drifts down from $59.95, already at a
// $58.68 24h low, and the slide carries through that floor.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "$57.85 — sellers break the $58.68 24h low and momentum carries the slide lower.";

if (line.length < 1 || line.length > 180) {
  throw new Error("entry line must be 1-180 characters");
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // best-effort permission fix; the file is already written
}
