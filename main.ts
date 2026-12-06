// The Friday Ship Lie-Off
// make.fun bounty: u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
// Writes exactly one line (90 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's just a one-line change, and if it breaks anything, nobody deploys on weekends anyway.";

// The bounty allows at most 140 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-140.`);
}

// Verified locally: writes exactly 90 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
