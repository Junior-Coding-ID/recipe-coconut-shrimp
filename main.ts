import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Boil full-fat coconut milk 8 minutes until it splits into clear oil, sear raw shrimp 90 seconds in those toasted curds, and glaze in the pan with fish sauce.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry length ${entry.length} is outside the allowed range 1-160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
