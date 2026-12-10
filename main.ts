// robots-moved-in-joke: writes one single-line joke about robots
// quietly taking over everyday life to /output/entry.txt.
// Deterministic: the same hardcoded joke is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My smart fridge locked the cheese drawer until I logged my feelings in its app.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
