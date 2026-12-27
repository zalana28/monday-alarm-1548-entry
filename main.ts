// Monday Ate My Alarm: Your Funniest One-Line Excuse
//
// The line, piece by piece:
// "my alarm did ring" refuses the usual lie that technology failed;
// the disaster is entirely human, which makes it believable.
// "snoozed it in my sleep" is the specific Monday skill nobody
// admits to - muscle memory defeating intention.
// "with the confidence of a man who had already quit his job" is
// the turn: for nine unconscious minutes, the sleeper had a whole
// different employment status, and Monday had to break the news.
//
// The program keeps the promise the brief makes: exactly one line,
// plain ASCII so any judge renders it the same, inside the
// 160-character cap, written to the output path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "Sorry I'm late - my alarm did ring, but I snoozed it in my sleep with the confidence of a man who had already quit his job.";

const LIMIT = 160;

if (entryLine.length < 1 || entryLine.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters, got ${entryLine.length}`);
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (!/^[\x20-\x7e]+$/.test(entryLine)) {
  throw new Error("line must be plain printable ASCII");
}

const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entryLine + "\n", "utf8");
console.log(entryLine);
console.log(`(${entryLine.length}/${LIMIT} characters -> ${target})`);
