import assert from "node:assert/strict";
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

const LINE: string =
  'Yesterday you slapped me on a bar terminal for a $246 payday tab yelling "rounds on me." Now you\'re tapping me on the turnstile a third time like my leather\'s too thick. It read me the first time.';

function validateEntry(text: string): void {
  assert.ok(text.trim().length > 0, "Entry must not be empty or whitespace-only");
  assert.ok(!/[\r\n]/.test(text), "Entry must be a single line with no line breaks");
  const charCount = [...text].length;
  assert.ok(
    charCount >= MIN_CHARS && charCount <= MAX_CHARS,
    `Entry length must be between ${MIN_CHARS} and ${MAX_CHARS} characters, got ${charCount}`,
  );
}

function main(): void {
  validateEntry(LINE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(outputPath, 0o644);
  }
}

main();
