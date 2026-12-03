// Wallet Horoscopes for Next Week — make.fun entry
// Writes the entry line to /output/entry.txt after enforcing the gate:
// 1-140 chars, at most 20 words, a single non-whitespace line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week your $4.12 airdrop finally lands, and the $38 gas to claim it whispers: 'See you in 2027.'";

function gate(line: string): void {
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, must be 1-140`);
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const words = line.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 20) {
    throw new Error(`entry is ${words.length} words, must be at most 20`);
  }
}

gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, ${ENTRY.trim().split(/\s+/).length} words)`);
