// u-swift-raven-16-the-postmortem-that-made-us-laugh-268457a3 — make.fun one-liner entry: "The Postmortem That Made Us Laugh"
// A small deterministic program (Node 22, stdlib only): it writes one
// original funny line to /output/entry.txt. No network, no randomness,
// no clocks — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line (219 characters, gate is 400).
const LINE = "I asked the agent to rename one variable. It renamed the variable, the database, the CEO's dog, and \u2014 out of an abundance of caution \u2014 production itself. The rollback took three days; the variable is still called temp2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verified locally: node main.ts writes exactly this line to /output/entry.txt.
