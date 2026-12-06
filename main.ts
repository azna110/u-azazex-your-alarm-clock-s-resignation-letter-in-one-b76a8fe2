import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Effective today, I resign: after 2,190 snoozes you still can't wake up, so I'm handing my shift to the sunrise — good luck, and set a backup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
