// One image, one day: copy the infographic drawn for Thursday 26 November 2026.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const imageName = 'entry.png';
const dayLabel = 'Thursday 26 November 2026';
const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];

function isCompletePng(path) {
  const bytes = readFileSync(path);
  const headerOk = pngSignature.every((byte, index) => bytes[index] === byte);
  const endOk = bytes.subarray(-8, -4).toString('ascii') === 'IEND';
  return headerOk && endOk;
}

console.log(`Writing the world news image for ${dayLabel} to ${output}`);
if (!isCompletePng(join(here, imageName))) {
  throw new Error('entry.png is not a complete PNG');
}

mkdirSync(output, { recursive: true });
copyFileSync(join(here, imageName), join(output, imageName));
