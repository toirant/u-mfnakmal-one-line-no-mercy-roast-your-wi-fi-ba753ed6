// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry
// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
//
// Writes a single roast of the entrant's own Wi-Fi to /output/entry.txt.
// The gate allows 1 to 180 UTF-8 characters, not only whitespace, on
// one line; the judge then reads the line two at a time against other
// entries and picks the harder, funnier burn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast. The angle: the Wi-Fi lies to your face — full bars on the
// screen — and then chokes on a ten-second video. "All signal, no
// delivery" is the sting, and the ocean-through-a-straw image is the
// surprise that makes it worth repeating out loud. The line is fixed in
// code, so both grader runs write byte-identical output: no randomness,
// no clock, no network, no input files read.
const ENTRY =
  "My Wi-Fi flashes full bars, then buffers a ten-second video like it's downloading the ocean through a straw — all signal, no delivery.";

// The gate: 1 to 180 characters, not only whitespace, one line.
const MAX_LENGTH = 180;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be 1 to ${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && code < 0x20 && ch !== "\t") {
      throw new Error(
        `Entry contains a control character: U+${code.toString(16)}.`,
      );
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  // The grader mounts /output and runs this as an unprivileged user,
  // so create the directory if needed but never delete it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
