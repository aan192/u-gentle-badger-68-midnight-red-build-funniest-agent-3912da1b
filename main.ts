// Midnight Red Build — one line of agent excuse.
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
