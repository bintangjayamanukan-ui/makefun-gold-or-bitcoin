// Gold or Bitcoin: One Line, One Year Out
// make.fun entry program — writes a single line to /output/entry.txt.
//
// The one-year call: programmed scarcity wins over a shiny rock, because
// gold cannot be wired across the world in ten minutes.
import { mkdirSync, writeFileSync } from "node:fs";

// --- Entry content -------------------------------------------------------

// The one-line verdict, kept in a named constant so the wording is easy
// to review on its own.
const VERDICT =
  "Bitcoin: in a year, programmed scarcity beats a shiny rock — gold can't be wired across the world in ten minutes.";

// Gate limit for this bounty: the entry must be a single line of 1-140 chars.
const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation ----------------------------------------------------------

function validateEntry(text: string, maxChars: number): void {
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry is ${text.length} chars, must be 1-${maxChars}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- Output --------------------------------------------------------------

function writeEntry(text: string): void {
  validateEntry(text, MAX_CHARS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

writeEntry(VERDICT);
console.log(VERDICT);
console.log(`(${VERDICT.length} chars, limit ${MAX_CHARS})`);
