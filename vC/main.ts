// Variant vC (cat) — "Pets Complain: One Line, One Laugh".
// A cat's grievance about the human's schedule: the alarm is sacred, but
// the cat's own 3am shift is treated as a betrayal.
// One line, 72 characters, inside the 1-140 gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human sets an alarm for 6am, then acts betrayed when I clock in at 3.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
