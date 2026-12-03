// Planet Earth v2.0 Patch Notes — micro entry.
// Writes the winning patch note to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "Fixed: passwords must now include one uppercase letter, one number, one symbol, and the exact reason you created the account.";

// The joke: the password-policy list escalates like a normal patch note —
// one uppercase letter, one number, one symbol — and then overshoots into
// absurdity by demanding the exact reason you created the account, as if
// your own motivation were just another character class to satisfy.
if (NOTE.length < 1 || NOTE.length > 180 || NOTE.trim().length === 0) {
  throw new Error(`entry length ${NOTE.length} is outside the 1-180 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
