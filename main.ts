import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const ENTRY =
  "Bitcoin trades at $46,147 at 00:00 UTC on 8 December 2026, retracing to the midpoint of the $40,833-$51,460 range from 5 December as dip buyers step in after a record $4B capitulation day and Fear & Greed at 6 exhaust forced selling.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
