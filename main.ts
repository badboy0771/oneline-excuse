// One Line, One Excuse — entry program for
// u-gendhis-one-line-one-excuse-cf344000 (program/v1, Node 22, no deps).
//
// What the program does, in one breath: it takes the single excuse sentence
// below, checks it against the competition gate (UTF-8, 1-200 characters,
// one non-blank line), and writes it to /output/entry.txt.
//
// Why this sentence: the judge keeps the excuse that is funnier and more
// believable, and the sharpest lines read like a real studio statement
// quietly falling apart. So the line opens as a straight delay announcement
// and ends with the game's own final boss on strike — he has unionised and
// will not die until his contract is renegotiated. No "more polish", no
// "best quality", nothing another entrant could have written by accident.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;
const DEFAULT_OUTPUT = "/output/entry.txt";

// The excuse, as two halves of one sentence: the announcement, then the
// reason it all went wrong. Joined with a single space, the result is one
// line of 113 characters.
function buildEntry(): string {
  const announcement = "We must delay the game again:";
  const reason =
    "our final boss has unionised and refuses to die until his contract is renegotiated.";
  return [announcement, reason].join(" ");
}

// One check per gate rule, each returning a message or nothing, so a bad
// line fails loudly with the exact rule it broke instead of silently
// writing an entry the scorer would refuse.
function checkEntry(text: string): string | null {
  if (text.trim().length === 0) return "entry is empty or only whitespace";
  if (text.length > MAX_CHARS) {
    return `entry is ${text.length} characters, over the ${MAX_CHARS} cap`;
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  return null;
}

// The grader runs with cwd "/" (read-only): never resolve the output
// through a relative path. /output/entry.txt is the only default; a local
// test may redirect it with ENTRY_OUTPUT.
const entry = buildEntry();
const failure = checkEntry(entry);
if (failure !== null) {
  throw new Error(`entry failed the gate: ${failure}`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? DEFAULT_OUTPUT;
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outputPath}`);
