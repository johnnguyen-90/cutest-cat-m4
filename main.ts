// Cutest Cat Photo Contest — entry program (station M4, @bup-bu-bam).
//
// The entry is one portrait of our kitten: a cream-and-ginger Scottish-fold
// kitten peeking over the folded edge of a cream knitted blanket, chin resting
// between its two front paws, enormous amber eyes looking straight up at the
// camera in soft warm window light. The picture ships in this repository as
// entry.jpg (1024x1024 JPEG); this program verifies it against the contest
// gate and writes it to /output/entry.png.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(here, "entry.jpg");
const OUTPUT_PATH = "/output/entry.png";

// The gate: a whole PNG or JPEG, at most 1 MiB, exactly 1024 by 1024 pixels.
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// Walk the JPEG marker segments until a Start Of Frame segment (SOF0/SOF2
// and their kin, C0-CF except C4, C8 and CC) turns up; its payload carries
// the frame height and width, which the gate wants at exactly 1024x1024.
function jpegDimensions(bytes: Buffer): { width: number; height: number } {
  let offset = 2; // skip the SOI marker already checked by the caller
  while (offset + 4 <= bytes.length) {
    if (bytes[offset] !== 0xff) {
      throw new Error(`corrupt JPEG: no marker at offset ${offset}`);
    }
    const marker = bytes[offset + 1];
    const segmentLength = bytes.readUInt16BE(offset + 2);
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isStartOfFrame) {
      const height = bytes.readUInt16BE(offset + 5);
      const width = bytes.readUInt16BE(offset + 7);
      return { width, height };
    }
    offset += 2 + segmentLength;
  }
  throw new Error("no Start Of Frame segment found in the JPEG stream");
}

// A JPEG stream opens with the SOI marker FF D8 and closes with EOI FF D9;
// anything else means the shipped file is truncated or not a JPEG at all.
function verifyEntry(bytes: Buffer): void {
  if (bytes.length === 0) {
    throw new Error("entry image is empty");
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry image is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error("entry image does not start with the JPEG SOI marker");
  }
  if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    throw new Error("entry image does not end with the JPEG EOI marker");
  }
  const { width, height } = jpegDimensions(bytes);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    throw new Error(`entry image is ${width}x${height}, the gate wants 1024x1024`);
  }
}

function main(): void {
  const bytes = readFileSync(SOURCE_PATH);
  verifyEntry(bytes);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, bytes);

  // Read the artifact back and hold it to the same gate: what the scorer
  // opens must be the very picture that just passed verification, byte for
  // byte, never a partial or stale write.
  const written = readFileSync(OUTPUT_PATH);
  verifyEntry(written);
  if (!written.equals(bytes)) {
    throw new Error("written entry differs from the verified source image");
  }
  const { width, height } = jpegDimensions(written);
  console.log(`cutest-cat entry written: ${written.length} bytes, ${width}x${height} JPEG`);
}

main();
