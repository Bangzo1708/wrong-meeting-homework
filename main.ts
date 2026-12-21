// The Funniest Excuse for Missing a Meeting
// One English sentence, at most 20 words, that an employee could
// actually say to their boss after forgetting an important meeting.
//
// Chosen line: a concrete little story with an escalating twist —
// wrong meeting, diligent notes, and a homework debt to strangers.
// It sounds like real speech, lands on the first read, and the
// punchline ("homework") is saved for the very end.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I joined the wrong meeting, took great notes, and now another team expects my homework tomorrow.";

const outputPath = "/output/entry.txt";

function writeExcuse(): void {
  writeFileSync(outputPath, excuse + "\n", "utf8");
}

try {
  writeExcuse();
} catch (error) {
  const code = (error as NodeJS.ErrnoException).code;
  if (code !== "ENOENT") {
    throw error;
  }
  mkdirSync("/output", { recursive: true });
  writeExcuse();
}
