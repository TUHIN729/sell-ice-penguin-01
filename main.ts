// Sell Ice to a Penguin in One Line — entry program.
// Writes a single pitch line to /output/entry.txt (1-199 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "You spend your whole life standing on ice you don't own. Buy this cube — today you're not a tenant, you're the landlord, and the floe pays you rent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${[...PITCH].length} chars to /output/entry.txt`);
