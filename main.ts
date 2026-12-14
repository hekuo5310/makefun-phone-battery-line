// What your phone battery thinks of you, in one line.
// Writes the line to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  '3% left. You filmed a sunset, doomscrolled two wars,',
  'and ignored every charger like they were exes.',
  'We die as we lived: at 40% brightness.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 200) {
  throw new Error('entry exceeds the 200 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
