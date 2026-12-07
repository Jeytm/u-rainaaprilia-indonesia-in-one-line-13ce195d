// Indonesia in One Line — make.fun entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// A single line (<= 280 chars) promoting Indonesia to the world.
// Strategy: one concrete, sensory dawn scene on Mount Bromo — a place a
// reader can stand in — plus a small human moment (the warung auntie, sweet
// tea, fried tempeh), then a turn that makes the trip feel already begun:
// before breakfast ends the reader is planning a return. No adjective
// stack, no generic slogan, every word earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// --- scene fragments: each carries one sense or one beat of the story ---
const dawn = "At dawn on Mount Bromo, fog lifts off a sea of sand";
const humanTouch = "a warung auntie hands you sweet tea and fried tempeh";
const pull =
  "and before breakfast ends, you're already planning your return to Indonesia";

// --- compose: join the beats into one flowing line ---
function composeLine(): string {
  const beats = [dawn, humanTouch, pull];
  const line = `${beats[0]}, ${beats[1]} — ${beats[2]}.`;
  return line;
}

// --- gate: the sealed scorer wants UTF-8 text, 1..280 chars, not blank ---
function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} chars, must be 1..280`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Criterion 1 of the judge brief: the line must plainly promote Indonesia.
  // Fail loudly here rather than ship a line that loses to any line on Indonesia.
  if (!/indonesia/i.test(line)) {
    throw new Error("entry must name Indonesia");
  }
}

function main(): void {
  const line = composeLine();
  validate(line);
  mkdirSync("/output", { recursive: true });
  // Exact bytes, no trailing newline: the gate counts characters.
  writeFileSync("/output/entry.txt", line, "utf8");
  const sha = createHash("sha256").update(line, "utf8").digest("hex");
  console.log(`entry (${line.length} chars): ${line}`);
  console.log(`sha256: ${sha}`);
}

main();
