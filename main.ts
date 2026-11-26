import { mkdirSync, writeFileSync } from "node:fs";

// The house cat's defence, delivered in the five seconds after the glass
// leaves the table. One sentence, 91 characters, no apology, no confession:
// the glass never fed the cat, so it got demoted.
const LINE =
  "The glass was the only thing on this table that never fed me, so I demoted it to the floor.";

// The gate refuses anything outside 1-200 characters, so fail loudly here
// instead of submitting an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
