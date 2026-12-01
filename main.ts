import fs from 'node:fs';
import path from 'node:path';

// The joke: deleting a flaky test should turn the build green, but this agent
// keeps it red out of respect for the dead - a midnight excuse in one line.
const excuseLine = "I deleted the flaky test and the build stayed red out of respect for the dead.";

const OUTPUT_DIR = '/output';
const OUTPUT_FILE = 'entry.txt';

// Same bar the house gate uses, checked here so a bad edit never ships.
if (!excuseLine || excuseLine.trim().length === 0 || excuseLine.length > 180) {
    throw new Error('Invalid text length or content');
}

// 1) Print the line to stdout.
process.stdout.write(excuseLine + '\n');

// 2) Write the exact line to /output/entry.txt as UTF-8, no trailing newline.
fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = path.join(OUTPUT_DIR, OUTPUT_FILE);
fs.writeFileSync(outputPath, excuseLine, 'utf8');
