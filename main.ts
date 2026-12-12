// The 3-Ingredient Home Recipe That Tastes Restaurant-Level
// make.fun bounty: u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// Clean-room entry writer. Node only (node:fs / node:path), zero
// dependencies, no network, no randomness — the same bytes come out
// on every run.
//
// Recipe logic, in one line: three ingredients only — full-fat
// coconut milk, raw shrimp, fish sauce. Boiling the coconut milk
// until it splits yields its own clear oil plus toasted curds, so
// the shrimp sears in coconut fat (no added oil) and picks up the
// browned curds; the fish-sauce glaze then seasons and shines it
// in the same pan. Technique does the work a longer ingredient
// list would normally do.
//
// Output contract: write the exact entry text, with no trailing
// newline, to /output/entry.txt. All self-checks run BEFORE the
// write, so a failed gate can never leave a partial or wrong file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself. Exactly 157 characters, inside the 160 gate.
const ENTRY =
  "Boil full-fat coconut milk 8 minutes until it splits into clear oil, sear raw shrimp 90 seconds in those toasted curds, and glaze in the pan with fish sauce.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 160;
const EXPECTED_LENGTH = 157;

function fail(message: string): never {
  throw new Error(`Self-check failed: ${message}`);
}

function selfCheck(entry: string): void {
  // Gate 1: non-blank. An empty or whitespace-only entry is never valid.
  if (entry.trim().length === 0) {
    fail("entry is blank");
  }

  // Gate 2: length. Must sit inside the bounty gate and match the
  // exact expected length, catching any accidental edit.
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    fail(`length ${entry.length} is outside ${MIN_LENGTH}-${MAX_LENGTH}`);
  }
  if (entry.length !== EXPECTED_LENGTH) {
    fail(`length ${entry.length} !== expected ${EXPECTED_LENGTH}`);
  }

  // Gate 3: single line. No newline or carriage return anywhere,
  // and no leading/trailing whitespace padding the line.
  if (entry.includes("\n") || entry.includes("\r")) {
    fail("entry is not a single line");
  }
  if (entry !== entry.trim()) {
    fail("entry has leading or trailing whitespace");
  }

  // Gate 4: exact text. Pin the opening and closing words so a
  // silent substitution cannot slip through the length checks.
  if (!entry.startsWith("Boil full-fat coconut milk")) {
    fail("entry opening does not match the locked text");
  }
  if (!entry.endsWith("glaze in the pan with fish sauce.")) {
    fail("entry closing does not match the locked text");
  }
}

function main(): void {
  selfCheck(ENTRY);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(
    `OK: wrote ${ENTRY.length} chars (single line, gates passed) to ${OUTPUT_PATH}`,
  );
}

main();
