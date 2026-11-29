// Measures every finished run with the skill's own audit script and stores numbers and screenshots next to it.
// Usage: node evals/grade.mjs --split dev|test [--force yes]
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { scrubPaths } from './lib/claude.mjs';
import { AUDIT_SCRIPT, finishedRuns, mapLimited, parseFlags, readJson, writeFileAtomic, writeJson } from './lib/store.mjs';

const AUDIT_DIR = 'audit';
const AUDIT_RESULT = 'audit.json';
// The files the audit writes name the measured page by its full path on this machine.
const AUDIT_FILES = [AUDIT_RESULT, 'measurements.json'];
// A stored run no longer has a temp workspace to replace.
const NO_WORKSPACE = '<no workspace>';
const COULD_NOT_RUN = 2;
const CONCURRENCY = 2;

const flags = parseFlags(process.argv.slice(2), { split: 'dev', force: 'no' });
const runs = finishedRuns(flags.split).filter(run => flags.force === 'yes' || !isMeasured(run));
console.log(runs.length + ' runs to measure');
await mapLimited(runs, CONCURRENCY, async run => {
  const summary = await grade(run);
  console.log([run.model, run.briefId, run.label, summary].join(' | '));
});

/** A stored failure (the browser could not start, a file was locked) does not count: the run is measured again. */
function isMeasured(run) {
  const file = join(run.dir, AUDIT_DIR, AUDIT_RESULT);
  return existsSync(file) && readJson(file).summary !== null;
}

async function grade(run) {
  const page = join(run.dir, 'output', 'index.html');
  const auditDir = join(run.dir, AUDIT_DIR);
  if (!existsSync(page)) return recordFailure(auditDir, 'the run produced no index.html');
  const { exitCode, stdout, stderr } = await runNode([AUDIT_SCRIPT, page, '--json', '--out', auditDir]);
  if (exitCode === COULD_NOT_RUN || exitCode === null) return recordFailure(auditDir, stderr.trim() || 'audit crashed');
  scrubAuditFiles(auditDir);
  const { summary } = JSON.parse(stdout);
  return summary.passed + ' of ' + summary.applicable + ' measured checks pass';
}

function scrubAuditFiles(auditDir) {
  for (const name of AUDIT_FILES) {
    const file = join(auditDir, name);
    if (existsSync(file)) writeFileAtomic(file, scrubPaths(readFileSync(file, 'utf8'), NO_WORKSPACE));
  }
}

function recordFailure(auditDir, reason) {
  writeJson(join(auditDir, AUDIT_RESULT), { error: reason, summary: null, checks: [] });
  return 'NOT MEASURED: ' + reason;
}

function runNode(args) {
  return new Promise(resolveRun => {
    const child = spawn(process.execPath, args, { windowsHide: true });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.on('close', exitCode => resolveRun({ exitCode, stdout, stderr }));
  });
}
