// Variant vB (dog) — "Pets Complain: One Line, One Laugh".
// The dog's grievance: blamed for the human's fart, then punished for it.
// Setup, blame, and punishment in one breath — the joke lands on first read.
// One line, 88 characters, inside the 1-140 gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human farts, the whole room looks at me, and somehow I'm the one who ends up outside.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
