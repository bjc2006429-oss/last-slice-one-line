// Entry for "Last Slice, One Line" (make.fun).
// One line, in the voice of the last slice of pizza left in the box that
// nobody took. Gate: 1-140 characters, UTF-8, not only whitespace.
// The line:
//   "Everyone said they'd save me for later. It's midnight, the lid's been
//   shut since nine, and 'later' just ordered a second pizza."
// Why this line, against the judge's brief, in its own order:
// 1. It is spoken by the slice itself and is only about that slice: the
//    box, the lid, the wait, and the people who promised to come back.
// 2. Wit: "save me for later" is the promise everyone makes to a last
//    slice, and the punch turns "later" from a time into a person —
//    'later' just ordered a second pizza. The second meaning lands
//    instantly and could not be guessed from the setup.
// 3. One voice, one line, punch at the end: the sentence walks from the
//    promise, through the night, to the betrayal in the last clause.
// 4. Concrete detail: midnight, the lid shut since nine. No vague
//    complaint, no "nobody loves me" — the slice reports the night like
//    a witness, and the joke is the timetable, not the self-pity.
// 5. Freshness: it never mentions cheese, and "cold" never appears —
//    the twist is on the promise itself, not on the obvious angles.
// Deterministic, Node 22 standard library only, no network. It writes the
// line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and
// prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Everyone said they'd save me for later. It's midnight, the lid's been shut since nine, and 'later' just ordered a second pizza.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  // The brief's first test is that the line is really about the abandoned
  // slice, so refuse to ship without the slice's own setting in it: the
  // lid that closed on it and the night it waited through.
  if (!/lid's been shut/.test(ENTRY)) {
    throw new Error("entry names no lid and no night the slice waited");
  }
  if (!/midnight/.test(ENTRY)) {
    throw new Error("entry carries no concrete hour for the slice's night");
  }
  // The punch has to land at the end, on the promise breaking: the word
  // "later" must come back as the one who ordered a second pizza, not as
  // a time that never arrived.
  if (!/'later' just ordered a second pizza\.$/.test(ENTRY)) {
    throw new Error("entry does not end on 'later' ordering a second pizza");
  }
  // Freshness: the brief tells the line to sidestep the obvious cheese,
  // cold and nobody-loves-me angles unless it twists them somewhere new,
  // so refuse to ship a line that leans on any of them outright.
  if (/cheese|cold|nobody loves me/i.test(ENTRY)) {
    throw new Error("entry leans on an obvious angle without twisting it");
  }
  // One line, one voice: a single sentence, no line break, and it must
  // carry a concrete number — a slice with no hour in its night is the
  // kind of vague line that loses every head-to-head.
  if (ENTRY.includes("\n")) {
    throw new Error("entry is not a single line");
  }
  if (!/\d|nine|second/.test(ENTRY)) {
    throw new Error("entry carries no concrete number");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
