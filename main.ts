// Cutest Puppy entry — Node 22, standard library only.
//
// What this program does: it takes the puppy picture that ships in this
// repository (entry.png, drawn in code by draw.py) and places an exact copy
// at /output/entry.png, then reads the copy back and proves the two files
// are byte for byte the same by comparing sha256 digests.
//
// Run it locally with a custom output folder:
//   mkdir -p ./out && MAKEFUN_OUTPUT_DIR=./out node main.ts
// Without MAKEFUN_OUTPUT_DIR it writes to /output, as the grader expects.
// The program touches nothing on the network and writes no other file.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function sha256Hex(bytes: Buffer): string {
  return createHash('sha256').update(bytes).digest('hex');
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetPath = join(outDir, 'entry.png');

const picture = readFileSync(sourcePath);

// A PNG always starts with these eight bytes. If they are wrong, the file
// in the repo is not the picture we think it is, and copying it would hand
// the grader a broken entry — fail loudly instead of silently.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const looksLikePng = PNG_SIGNATURE.every((byte, i) => picture[i] === byte);
if (!looksLikePng) {
  console.error('entry.png in this repo is not a PNG file; refusing to copy it');
  process.exit(1);
}

const sourceDigest = sha256Hex(picture);

// The gate also caps dimensions at 1024x1024. The IHDR chunk stores width
// at bytes 16-19 and height at bytes 20-23, big-endian. Refuse an oversize
// picture here instead of letting the grader be the first to notice.
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  process.exit(1);
}

// The gate refuses anything over 1 MiB (1,048,576 bytes). Catch an
// oversize picture here, in plain sight, instead of letting the grader
// be the first to notice.
if (picture.length > 1048576) {
  console.error(`entry.png is ${picture.length} bytes, over the 1 MiB gate`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, picture);

const delivered = readFileSync(targetPath);
const deliveredDigest = sha256Hex(delivered);
if (deliveredDigest !== sourceDigest) {
  console.error(`copy is not identical: ${sourceDigest} vs ${deliveredDigest}`);
  process.exit(1);
}
console.log(
  `entry.png delivered byte-identical: sha256 ${deliveredDigest} (${picture.length} bytes)`,
);
