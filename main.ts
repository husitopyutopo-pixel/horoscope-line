import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must be UTF-8, non-blank, 1 to 140 characters.
// Task cap: the line must also be at most 20 words, on a single line.
// Determinism: one fixed string literal; no arguments, files, env, clock,
// network, or randomness, so every run writes identical bytes.
// Horoscope scope: a forecast for next week for a crypto wallet.

// One fixed horoscope line for next week, written for this entry.
const LINE =
  "Next week, Mercury enters your gas fees: you will pay $14 to move $3, then call it research.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
