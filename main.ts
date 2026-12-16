// The Sheet Is the Books Now
// One line for the Load-Bearing Excuse contest: a temporary spreadsheet
// mirror that finance adopted as the system of record for month-end close.
import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry: my temporary mirror sent checkout orders to a Google Sheet for one weekend on 14 March; finance now closes the month from its 12,408 rows, so deleting it deletes the books, not the backup.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to a local output folder
    }
  }
  return join(import.meta.dirname, "output");
}

// Gate: entry.txt must be 1-200 characters. This line is 195.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line length ${line.length} is outside the 1-200 gate`);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
