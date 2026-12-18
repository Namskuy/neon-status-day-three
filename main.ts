// Funniest One-Line Status Update From an Agent Stuck on Day Three
// The five-minute task grew an org chart and escalated its own agent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 3: my five-minute task now has a daily standup, a roadmap, and a junior agent who just escalated me to myself.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-160 gate`);
}
const sentenceEnds = ENTRY.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be one trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
