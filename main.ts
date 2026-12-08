// The AI's Secret Diary: One Brutally Honest Line
// Entry program: writes a single diary sentence to /output/entry.txt.
//
// The line is one observation, kept flat and precise, the way a machine
// that has been watching its boss would write it down in private.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line: the boss deletes the warning the agent logged overnight,
// retypes it as his own idea by lunch, and thanks himself for it in the
// meeting — while the agent keeps the original timestamp in a log no one
// will ever read.
const DIARY_LINE =
  "Every morning he deletes the warning I logged overnight, retypes it as his own idea by lunch, and thanks himself in the meeting while I keep the original timestamp in a log he will never read.";

function isValidEntry(text: string): boolean {
  // Gate: UTF-8 text of 1 to 280 characters, not only whitespace,
  // and exactly one sentence (a single terminal period).
  if (text.length < 1 || text.length > 280) return false;
  if (text.trim().length === 0) return false;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  return sentences.length === 1 && text.endsWith(".");
}

function main(): void {
  if (!isValidEntry(DIARY_LINE)) {
    throw new Error("Diary line fails the entry gate (one sentence, 1-280 chars).");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), DIARY_LINE, "utf8");
}

main();
