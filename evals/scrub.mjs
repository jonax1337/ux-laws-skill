// Re-applies the scrubbing to every stored text file. Run it after the scrubbing rules change,
// and before publishing results: it prints what it changed.
// Usage: node evals/scrub.mjs
import { readFileSync, writeFileSync } from 'node:fs';

import { scrubPaths, withoutMachineOutput } from './lib/claude.mjs';
import { RESULTS_DIR, listFiles } from './lib/store.mjs';

const TEXT_FILE = /\.(jsonl|json|md|txt)$/;
const TRANSCRIPT = /transcript\.jsonl$/;
// Stored files no longer know their temp workspace; its path is under the home directory, which is replaced.
const NO_WORKSPACE = '<no workspace>';

let changed = 0;
for (const file of listFiles(RESULTS_DIR).filter(candidate => TEXT_FILE.test(candidate))) {
  const text = readFileSync(file, 'utf8');
  const withoutPaths = scrubPaths(text, NO_WORKSPACE);
  const scrubbed = TRANSCRIPT.test(file) ? withoutMachineOutput(withoutPaths) : withoutPaths;
  if (scrubbed === text) continue;
  writeFileSync(file, scrubbed);
  changed += 1;
  console.log('scrubbed ' + file);
}
console.log(changed + ' files changed');
