import { chmodSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The one-line pitch, split at the em-dash for readability.
const PITCH_HEAD =
  "Penguin, this ice is so exclusive even the judge reading this sentence wants a cube";
const PITCH_TAIL =
  "buy it now, before he trades his gavel for your iceberg.";

function publish(line: string): void {
  writeFileSync(OUTPUT_PATH, line, { encoding: "utf8", mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);
  process.stdout.write(line);
}

publish(`${PITCH_HEAD} — ${PITCH_TAIL}`);
