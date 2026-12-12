import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Pork belly, fish sauce, sugar: melt sugar to dark amber, braise pork in that caramel till lacquered and sticky — Hanoi soul, white-tablecloth shine.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length gate failed: must be 1-160 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must not contain a newline");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");
