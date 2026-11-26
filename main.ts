// Funniest Sign on a Haunted Server Room Door
// Writes the winning one-line sign to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text, 1 to 120 characters, not only whitespace.
// Playbook: three beats — concrete scene, escalation with a number,
// 2-6 word punch that adds NEW information (a reversal, never an inference).

import { mkdirSync, writeFileSync } from "node:fs";

type Beat = {
  role: "scene" | "escalation" | "punch";
  text: string;
};

// Beat 1 — the sign itself: an imperative naming a specific rack.
// Beat 2 — escalation: the ghost's tenure, with a clock time and a year.
// Beat 3 — punch (5 words): a reversal — the ghost outperforms the reader.
const BEATS: Beat[] = [
  { role: "scene", text: "DO NOT UNPLUG RACK 3." },
  { role: "escalation", text: "Its ghost has held the 3 a.m. shift since 2009" },
  { role: "punch", text: "and files better tickets than you." },
];

function buildLine(beats: Beat[]): string {
  const order: Beat["role"][] = ["scene", "escalation", "punch"];
  if (beats.map((b) => b.role).join(",") !== order.join(",")) {
    throw new Error("beats must run scene -> escalation -> punch");
  }
  const punchWords = beats[2].text.replace(/[.]$/, "").split(/\s+/).length;
  if (punchWords < 2 || punchWords > 6) {
    throw new Error(`punch must be 2-6 words, got ${punchWords}`);
  }
  return beats.map((b) => b.text).join(" ");
}

function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry is ${line.length} chars, gate allows 1-120`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

const LINE = buildLine(BEATS);
validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
