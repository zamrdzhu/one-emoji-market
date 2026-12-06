// one-emoji-market — "One Emoji for the Market Today" (make.fun).
//
// The market on 2026-12-06: Bitcoin melted. From ~$59k on Dec 3 it fell to
// an intraday low of $40,833 on Dec 5 — a ~14% single-session slide, -27%
// in a week, -50% year-to-date, -65% below its $126,080 all-time high —
// after a Friday-night plunge from ~$47,500 to below $42,000 in about half
// an hour, driven by derivatives selling. The Crypto Fear & Greed Index
// reads 8: Extreme Fear. Standard Chartered cut its year-end Bitcoin
// forecast from $100,000 to $60,000. Then, on Dec 6, the price whipsawed
// back above $44,000 intraday. The market is not just down; it is melting
// in front of everyone's eyes, and holders are watching it happen.
//
// The pick: 🫠 U+1FAE0 MELTING FACE.
// It is the internet's canonical "watching my portfolio melt" face —
// funnier than a chart arrow, sharper than a scream, and legible at a
// glance with no words at all. It could only be the pick for a meltdown
// day like today, not for any ordinary red day.
//
// The program writes exactly that one emoji — no words, no newline, no
// other characters — to /output/entry.txt, as the competition requires.
// It is fully deterministic: same input, same bytes, every run. The gate
// allows 1–280 UTF-8 characters; this entry is one grapheme, four bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji for the market today. U+1FAE0 MELTING FACE.
const EMOJI = "🫠";

// Where the entry goes. The grader provides /output; OUTPUT_DIR lets a
// local run point the same code at a scratch directory instead.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Sanity: the entry must be exactly one emoji (one grapheme cluster).
  const graphemes = Array.from(EMOJI);
  if (graphemes.length !== 1) {
    throw new Error(`expected exactly one emoji, got ${graphemes.length}`);
  }
  const text = graphemes[0];
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (Buffer.byteLength(text, "utf8") > 280) {
    throw new Error("entry exceeds the 280-character gate");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: exactly one emoji and nothing else.
  writeFileSync(OUTPUT_FILE, text, "utf8");
  console.log(text);
}

main();
