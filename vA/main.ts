// Variant vA (cat) — "Pets Complain: One Line, One Laugh".
// A work-from-home cat's grievance: the human's laptop gets hours of
// attention and a job title, while the cat's own monologue gets pathologised.
// One line, 96 characters, inside the 1-140 gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human talks to his laptop all day and calls it work. I talk to the wall and get called weird.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
