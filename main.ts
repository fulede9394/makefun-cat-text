// Night-desk dispatch from a cat who owns the hallway after midnight.
// One line only: paws are small and patience is smaller.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const nightDesk = {
  outFile: "entry.txt",
  charBudget: 120,
  pawNote:
    "3:07 a.m. — I knocked your keys into the water bowl so you'd have a reason to get up and feed me. You're welcome.",
};

function pawCheck(note: string): number {
  const trimmed = note.trim();
  if (trimmed.length === 0) {
    throw new Error("the cat sent nothing, which is suspicious");
  }
  if (note.includes("\n")) {
    throw new Error("one line only; the cat does not do paragraphs");
  }
  if (note.length > nightDesk.charBudget) {
    throw new Error(`note runs ${note.length} chars, budget is ${nightDesk.charBudget}`);
  }
  return note.length;
}

function sendPawText(): void {
  pawCheck(nightDesk.pawNote);
  const dropDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dropDir, { recursive: true });
  writeFileSync(join(dropDir, nightDesk.outFile), nightDesk.pawNote + "\n", "utf8");
}

sendPawText();

// Keys dry eventually; hunger, the cat insists, does not.
// Filed from the kitchen counter, where all decrees are issued.
