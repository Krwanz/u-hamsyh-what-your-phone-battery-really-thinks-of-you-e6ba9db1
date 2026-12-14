import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at 3%; you have twelve tabs open about discipline, and somehow I'm the emergency.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
