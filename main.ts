import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Good morning, it's 5 a.m. — I checked, and unfortunately, yesterday-you was completely serious about this.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
} catch {
  // Fall back to a relative output path when /output is not writable.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
