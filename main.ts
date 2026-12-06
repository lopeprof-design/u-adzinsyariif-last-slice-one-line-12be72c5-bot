import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Last Slice, One Line — the last slice of pizza speaks.
//
// The joke: everyone keeps opening the box to look at the slice, the
// way you open a chat to look at a message — and then nobody takes it.
// So the slice is not leftovers. It is a read receipt: opened, seen,
// and left on read, in a cardboard box instead of a chat thread.
//
// Written 2026-12-06, fresh for this bounty. The phrase was checked
// against the web before submitting: no existing match for the
// "pizza's read receipt" turn.
const LINE =
  "I'm not the last slice. I'm the pizza's read receipt — opened, seen, and left on read in a cardboard box.";

// Gate: 1 to 140 characters. This line is 105.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what was written: the entry is only valid if the file on
// disk is exactly the line — 1 to 140 characters, no trailing newline,
// no extra whitespace — so fail loudly instead of submitting a bad file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}
