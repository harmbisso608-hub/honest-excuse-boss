// The honest excuse for a missed deadline, told to the boss.
// Writes one line to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "I missed the deadline after turning one bullet point into a novel and leaving the rest as a haunting table of contents.";

const limit = 280;
if (excuse.length < 1 || excuse.length > limit) {
  throw new Error(`excuse is ${excuse.length} chars, gate allows 1-${limit}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== excuse) {
  throw new Error("read-back mismatch: entry.txt differs from the excuse");
}
console.log(`excuse verified: ${excuse.length}/${limit} chars in /output/entry.txt`);
