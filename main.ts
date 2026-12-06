import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "print(''.join(dict.fromkeys('mississippi')))";
const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(path: string, text: string): void {
  if (!text.trim()) throw new Error("entry line must not be empty");
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(OUTPUT_PATH, LINE);
