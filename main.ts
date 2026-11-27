// One Line to Your Younger Self
// Writes a single line, in English, addressed to the writer's younger self,
// to /output/entry.txt. The line is 105 characters, within the 1-200 gate.
// Revision: clarified the output path comment; the entry line itself is untouched.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kid, the room you keep begging to join never saved you a chair, so build your own table and eat in peace.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
