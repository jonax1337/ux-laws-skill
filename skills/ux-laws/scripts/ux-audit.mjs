#!/usr/bin/env node
// Measures a rendered page against the checks in lib/checks.mjs.
// Usage: node ux-audit.mjs <file.html | url> [--do "<steps>"] [--json] [--out <dir>]
// Exit code: 0 all measured checks pass, 1 at least one fails, 2 the audit could not run.
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { launchBrowser } from './lib/browser.mjs';
import { evaluate, summarize } from './lib/checks.mjs';
import { measure } from './lib/probes.mjs';
import { renderReport } from './lib/report.mjs';
import { SETUP_USAGE, parseSetup } from './lib/setup.mjs';

const EXIT_FAILED_CHECKS = 1;
const EXIT_COULD_NOT_RUN = 2;
const USAGE = 'Usage: node ux-audit.mjs <file.html | url> [--do "<steps>"] [--json] [--out <dir>]\n--do runs steps before measuring. ' + SETUP_USAGE;

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = EXIT_COULD_NOT_RUN;
}

async function main(argv) {
  const options = parseArguments(argv);
  const url = toUrl(options.target);
  if (options.out) await mkdir(options.out, { recursive: true });
  const browser = await launchBrowser();
  let checks;
  try {
    const raw = await measure(browser, url, { screenshotDir: options.out, setup: options.setup });
    checks = evaluate(raw);
    if (options.out) await writeFile(join(options.out, 'measurements.json'), JSON.stringify(raw, null, 2));
  } finally {
    await browser.close();
  }
  const summary = summarize(checks);
  if (options.out) await writeFile(join(options.out, 'audit.json'), JSON.stringify({ url, summary, checks }, null, 2));
  const state = options.setup.length ? url + ' after: ' + options.setup.map(step => step.text).join('; ') : url;
  console.log(options.json ? JSON.stringify({ url, summary, checks }, null, 2) : renderReport(state, checks));
  return summary.failed ? EXIT_FAILED_CHECKS : 0;
}

function parseArguments(argv) {
  const options = { target: null, json: false, out: null, setup: [] };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--json') options.json = true;
    else if (argv[i] === '--out') options.out = resolve(argv[++i] ?? '');
    else if (argv[i] === '--do') options.setup = parseSetup(argv[++i] ?? '');
    else if (!options.target) options.target = argv[i];
    else throw new Error('Unexpected argument: ' + argv[i] + '\n' + USAGE);
  }
  if (!options.target) throw new Error(USAGE);
  return options;
}

function toUrl(target) {
  if (/^https?:\/\//.test(target) || target.startsWith('file:')) return target;
  const file = resolve(target);
  if (!existsSync(file)) throw new Error('No such file: ' + file);
  return pathToFileURL(file).href;
}
