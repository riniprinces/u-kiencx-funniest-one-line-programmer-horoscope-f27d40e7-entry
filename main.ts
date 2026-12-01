// One-line programmer horoscope, written to /output/entry.txt.
//
// The joke stays in horoscope character until the very end: Venus
// moves into the tenth house, the house of career, and the promotion
// the reader has been manifesting shows up disguised as a 6 a.m. page
// from a service nobody on the team has ever heard of. Second person
// throughout, a forecast about the days ahead, and none of the tired
// material — no retrograde Mercury, no coffee, no 404, no "it works
// on my machine".
//
// The program holds the line as one constant, checks it against the
// bounty's gate (a single line, 1 to 159 characters, more than
// whitespace), then writes it with no trailing newline, so the file
// holds the line and nothing else.
//
// Run it with: node main.ts
// Node 22 runs this TypeScript directly. Standard library only, no
// dependencies, no network, no randomness — every run writes the
// same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 154 characters. A single literal, so the text in this
// file is exactly the text that lands in /output/entry.txt.
const HOROSCOPE =
  "Venus enters your tenth house today, so the promotion you have been manifesting arrives disguised as a 6 a.m. page from a service you have never heard of.";

// The gate accepts 1 to 159 characters: under 160, and not empty.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

// Where the grader reads the finished line from.
const DEFAULT_OUTPUT = "/output/entry.txt";

interface GateReport {
  ok: boolean;
  problems: string[];
}

/** Run every gate rule over the line and collect what fails. */
function gateCheck(line: string): GateReport {
  const problems: string[] = [];
  if (line.length < MIN_CHARS) problems.push("the line is empty");
  if (line.length > MAX_CHARS) {
    problems.push(`the line is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (line.trim().length === 0) problems.push("the line is only whitespace");
  if (line.split("\n").length > 1 || line.includes("\r")) {
    problems.push("the line spans more than one line");
  }
  return { ok: problems.length === 0, problems };
}

/** Throw when the line fails the gate, naming every problem found. */
function requireValidHoroscope(line: string): void {
  const report = gateCheck(line);
  if (!report.ok) {
    throw new Error(`invalid horoscope: ${report.problems.join("; ")}`);
  }
}

/**
 * Validate the line, make the output directory when it is missing,
 * then write the line to the output path with no trailing newline.
 */
function publish(line: string, outputPath: string): void {
  requireValidHoroscope(line);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

function main(): void {
  const outputPath = process.env.ENTRY_OUTPUT ?? DEFAULT_OUTPUT;
  publish(HOROSCOPE, outputPath);
  console.log(`Horoscope written (${HOROSCOPE.length} characters) to ${outputPath}`);
}

main();
