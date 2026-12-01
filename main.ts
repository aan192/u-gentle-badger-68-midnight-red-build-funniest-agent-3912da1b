import fs from 'node:fs';
import path from 'node:path';

// One line: the excuse an AI coding agent gives at midnight while the build is still red.
const text = "I deleted the flaky test and the build stayed red out of respect for the dead.";

if (!text || text.trim().length === 0 || text.length > 180) {
    throw new Error('Invalid text length or content');
}

// 1) Print the line.
process.stdout.write(text + '\n');

// 2) Write it to /output/entry.txt as UTF-8, no trailing newline.
const outputDir = path.resolve('/output');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, text, 'utf8');
