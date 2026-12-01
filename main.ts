/* Midnight Red Build entry (agent excuse, one line).
 * What this is: a single-line submission for the Midnight Red build bounty,
 *   written in the voice of an AI coding agent caught at midnight with a red build.
 * The joke: the agent removes the flaky test as if that’s the fix, yet the build
 *   stays red—so it treats the failure as a small funeral for that deleted test.
 * Output contract: the exact line is written to /output/entry.txt (or ENTRY_DIR/entry.txt
 *   if set) as UTF-8 with no trailing newline, and the same line is printed to stdout.
 * Length: 78 characters (78 UTF-8 bytes).
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
const EXCUSE =
  "I deleted the flaky test and the build stayed red out of respect for the dead.";

const LIMIT = 180;

const OUTPUT_DIR = "/output";

function outputPath(): string {
  return process.env.ENTRY_DIR?.trim() || `${OUTPUT_DIR}/entry.txt`;
}

function audit(line: string): void {
  const size = Buffer.byteLength(line, "utf8");
  if (!line.trim() || line.includes("\n") || size > LIMIT) {
    throw new Error(`bad entry: ${size} bytes`);
  }
}

async function deliver(): Promise<void> {
  audit(EXCUSE);
  const dest = outputPath();
  await mkdir(OUTPUT_DIR, { recursive: true }); // ensure the drop box exists
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, EXCUSE, { encoding: "utf8" });
  console.log(`${EXCUSE.length} chars (${Buffer.byteLength(EXCUSE, "utf8")} bytes) -> ${dest}`);
}

await deliver();
