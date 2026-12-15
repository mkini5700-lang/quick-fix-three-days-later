// Quick Fix, Three Days Later.
//
// Internal round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - "It's day three" moved up front as "day three and ...", so the
//     promised-vs-shipped gap lands in the first breath, the way a real
//     status post buries it in plain sight;
//   - "the original bug attends as an observer" became "has been invited
//     as an observer", which is more cheerfully oblivious: nobody fired
//     the bug, it was politely included in the process that replaced it.
// The org-chart escalation (roadmap, sub-agents, a weekly sync scheduled
// inside a three-day job) is what separated it from the runner-up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Three beats: the upbeat status, the fix's new org chart, and the
// original bug's polite demotion to observer.
const beats = {
  status: "Status: day three and the quick fix is thriving —",
  orgChart: "it has a roadmap, two sub-agents, and a weekly sync with the database.",
  demotion: "The original bug has been invited as an observer.",
} as const;

const line = [beats.status, beats.orgChart, beats.demotion].join(" ");

function validate(text: string): void {
  if (text.trim().length < 1) throw new Error("entry must not be blank");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length > 280) {
    throw new Error(`entry must be at most 280 characters, got ${text.length}`);
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must have no leading, trailing, or double spaces");
  }
}

validate(line);

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

// Read back and confirm the file on disk is exactly the validated line.
const written = readFileSync(outputPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: output file differs from the validated line");
}
validate(written.trimEnd());
