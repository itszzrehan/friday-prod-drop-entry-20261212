// Make.fun bounty: "The Friday 5 PM Prod Drop".
// Writes one Slack message from a senior engineer who just deleted prod.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIMESTAMP = "Friday 5:02 PM";

// Technically grounded: the classic wrong-terminal-tab mistake.
const INCIDENT = "ran DROP DATABASE in the wrong terminal tab";

// The punchline: the runbook has never been read, and now it's being read live.
const SILVER_LINING =
  "good news, the restore runbook is getting its first-ever read, live, by me.";

// Joins the parts into a single line; it must never contain a newline.
function buildSlackMessage(): string {
  const message = `${TIMESTAMP}: ${INCIDENT}; ${SILVER_LINING}`;
  if (message.includes("\n")) {
    throw new Error("Slack message must be exactly one line");
  }
  return message;
}

function main(): void {
  const message = buildSlackMessage();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${message}\n`, "utf8");
  console.log(message);
}

main();
