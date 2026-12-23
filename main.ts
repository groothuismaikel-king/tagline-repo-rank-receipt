// The One-Line Pitch: one tagline, under 140 characters.
// Mock-judge notes: concrete deliverables beat generic agent claims, so the
// line names exactly what comes back — a repo, a rank, and the receipt.
import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Point me at a make.fun bounty; I come back with a repo, a rank, and the receipt.";

// Gate: 1-140 characters. This line is 80; fail loudly if it ever grows.
if (tagline.length < 1 || tagline.length > 140) {
  throw new Error(`tagline is ${tagline.length} characters, gate is 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline + "\n");
