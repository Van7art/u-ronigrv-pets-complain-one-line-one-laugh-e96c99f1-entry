// Entry for "Pets Complain: One Line, One Laugh" (make.fun, program/v1).
//
// Writes the chosen one-line pet complaint to /output/entry.txt.
// The line is a fixed string, so every run produces byte-identical output:
// no network, no randomness, no input files, no dependencies.
// Node 22.6+ type-stripping compatible (erasable TypeScript only).
//
// Chosen line (88 characters, inside the 1-140 gate; exactly one line,
// no trailing newline so the file is the line and nothing else):
//   "My human farts, the whole room looks at me, and somehow I'm the one
//    who ends up outside."
//
// Why this line won over the other two variants is in NOTES.md.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human farts, the whole room looks at me, and somehow I'm the one who ends up outside.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
