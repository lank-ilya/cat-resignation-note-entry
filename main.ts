// A house cat's one-line resignation letter, at most 25 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I resign effective immediately: six years of 6 a.m. yowling was unpaid overtime, and management still calls it 'cute.'";

const words = line.trim().split(/\s+/).length;
if (words === 0 || words > 25 || line.length > 200) {
  throw new Error("line must be at most 25 words and 200 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
