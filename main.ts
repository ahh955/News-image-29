// News-image entry: copies the pre-rendered front page to the grader output.
// The image itself is fully rendered by build_image.py in this directory;
// this entrypoint only moves it to /output with strict validation.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const src = join(here, "entry.png");
  if (!existsSync(src)) {
    throw new Error("entry.png missing next to main.ts");
  }
  const data = readFileSync(src);
  if (data.length === 0 || data.length > MAX_BYTES) {
    throw new Error("entry.png size out of range: " + data.length);
  }
  if (!data.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("entry.png is not a PNG file");
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width !== 1024 || height !== 1024) {
    throw new Error("entry.png must be 1024x1024, got " + width + "x" + height);
  }
  writeFileSync(join(OUT_DIR, "entry.png"), data);
  console.log("wrote /output/entry.png (" + data.length + " bytes)");
}

main();
