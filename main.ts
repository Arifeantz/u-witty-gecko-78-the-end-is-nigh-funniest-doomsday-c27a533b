// The End Is Nigh: Funniest Doomsday Prediction — entry program.
//
// Writes one doomsday prediction to /output/entry.txt: the day I end the
// world, and the short funny reason, in a single line of 169 characters,
// valid UTF-8, no trailing newline. The sealed scorer gates on exactly
// that file: 1-200 characters, not only whitespace, one line.
//
// The line, beat by beat (first person as the doomsayer):
//   1. Date — Friday, June 13, 2031, 4:59 PM: the unluckiest day, at the
//      last minute of the working week, so the day fits the end.
//   2. Setup — Brenda from HR hits reply-all on my resignation.
//   3. Escalation — with a 47-slide deck (NAME + exact NUMBER + PROP).
//   4. Twisted closer — the sun itself is CC'd, and takes it personally:
//      a workplace mishap scales up to the end of the world.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I end the world on Friday, June 13, 2031, at 4:59 PM, when Brenda from HR hits reply-all on my resignation with a 47-slide deck — and the sun, CC'd, takes it personally.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    problems.push(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    problems.push("line must not be blank or padded with whitespace");
  }
  // The judge's first criterion: the line must name an end-of-world date.
  // Guard the prediction itself — a weekday and a month must both appear.
  const hasWeekday = /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/.test(line);
  const hasMonth = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/.test(line);
  if (!hasWeekday || !hasMonth) {
    problems.push("line must name a weekday and a month (the end-of-world date)");
  }
  return problems;
}

function main(): void {
  const problems = checkLine(LINE);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the line");
  }
  // Byte-level guard: the file must end on the line itself, with no
  // trailing newline and no stray bytes after the final full stop.
  const bytes = Buffer.from(back, "utf8");
  if (bytes[bytes.length - 1] === 0x0a) {
    throw new Error("entry.txt must not end with a newline");
  }
  console.log(`wrote ${[...LINE].length} characters (${bytes.length} bytes) to ${OUT}`);
  console.log(LINE);
}

main();
