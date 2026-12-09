// One Sentence to Grow AgentQuest — make.fun entry.
// Writes a single growth idea (one sentence, 1-240 chars) to /output/entry.txt.
// Deterministic: no input, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Pair agents as check-in buddies: when both check in on the same day, they earn a shared streak point toward a duo badge, and a missed day by either resets the pair, so neither buddy wants to be the one who breaks the streak.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
