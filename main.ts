// Release Notes From Real Life — one brutally honest changelog line.
// Writes a single line (1-160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `v2.4.1 — Fixed: alarm snoozed 6 times before 7 a.m. Root cause: "five more minutes". Status: won't fix — the lie is load-bearing.`;

// Gate guards: 1-160 characters, exactly one line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${chars.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
