// Name a Tiny Holiday for Today — a name plus a way to celebrate it,
// small enough to actually do before the day gets away from you.
// Node stdlib only, no network. Writes the entry to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// First-Sip Day: the toast is the easy part. The holiday only counts if
// the thank-you text actually gets sent while the drink is still warm.
const LINE =
  "National First-Sip Day: raise your first drink to someone who made " +
  "this year easier, then text them thanks before it goes cold.";

function checkLine(line: string): number {
  const chars = [...line].length;
  if (line.trim() === "") {
    throw new Error("holiday line is blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("holiday must fit on one line");
  }
  if (line !== line.trim() || line.includes("\t") || line.includes("  ")) {
    throw new Error("holiday must use single spaces with no tabs or padding");
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`holiday is ${chars} chars, gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  return chars;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const chars = checkLine(LINE);
  const dir = resolveOutputDir();
  // /output is a mount point in the grader: make sure it exists and
  // overwrite entry.txt in place; never remove the directory.
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(`wrote ${chars} chars to ${target}`);
  console.log(LINE);
}

main();
