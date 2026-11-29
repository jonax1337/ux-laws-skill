// Where runs live on disk, and the small helpers every eval script shares.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { cp, mkdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const SKILL_DIR = join(REPO_ROOT, 'skills', 'ux-laws');
export const RESULTS_DIR = join(REPO_ROOT, 'evals', 'results');
export const SKILL_VERSIONS_DIR = join(RESULTS_DIR, 'skill-versions');
export const AUDIT_SCRIPT = join(SKILL_DIR, 'scripts', 'ux-audit.mjs');

export const NO_SKILL = 'none';
export const SKILL_NAME = 'ux-laws';
const FINGERPRINT_CHARS = 8;
const RUN_DONE_MARKER = 'meta.json';

export async function loadBriefs(split) {
  const briefs = JSON.parse(await readFile(join(REPO_ROOT, 'evals', 'briefs.json'), 'utf8'));
  return briefs.filter(brief => brief.split === split);
}

/** A short hash over every file of the skill, so a run always says which version it was made with. */
export function skillFingerprint(skillDir = SKILL_DIR) {
  const hash = createHash('sha256');
  for (const file of listFiles(skillDir)) {
    hash.update(relative(skillDir, file).replaceAll('\\', '/'));
    hash.update(readFileSync(file));
  }
  return hash.digest('hex').slice(0, FINGERPRINT_CHARS);
}

/** Keeps a copy of the skill version a run used, so every stored result can be traced to the exact text. */
export async function snapshotSkill(fingerprint) {
  const target = join(SKILL_VERSIONS_DIR, fingerprint);
  if (!existsSync(target)) await cp(SKILL_DIR, target, { recursive: true });
  return target;
}

export function conditionLabel(condition, fingerprint) {
  return condition === NO_SKILL ? NO_SKILL : SKILL_NAME + '@' + fingerprint;
}

export function runDir({ split, model, briefId, label }) {
  return join(RESULTS_DIR, split, model, briefId, label);
}

export function isRunDone(dir) {
  return existsSync(join(dir, RUN_DONE_MARKER));
}

/** Every finished run under results/<split>, as { split, model, briefId, label, dir, meta }. */
export function finishedRuns(split) {
  const runs = [];
  const splitDir = join(RESULTS_DIR, split);
  for (const model of subdirectories(splitDir)) {
    for (const briefId of subdirectories(join(splitDir, model))) {
      for (const label of subdirectories(join(splitDir, model, briefId))) {
        const dir = join(splitDir, model, briefId, label);
        if (isRunDone(dir)) runs.push({ split, model, briefId, label, dir, meta: readJson(join(dir, RUN_DONE_MARKER)) });
      }
    }
  }
  return runs;
}

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

/** Writes through a temporary file, so an interrupted script never leaves a half-written result behind. */
export function writeFileAtomic(file, text) {
  const partial = file + '.partial';
  writeFileSync(partial, text, 'utf8');
  renameSync(partial, file);
}

export function writeJson(file, value) {
  writeFileAtomic(file, JSON.stringify(value, null, 2) + '\n');
}

export async function ensureDir(dir) {
  await mkdir(dir, { recursive: true });
  return dir;
}

export function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name))
    .sort();
}

function subdirectories(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(name => statSync(join(dir, name)).isDirectory()).sort();
}

/** Runs tasks with at most 'limit' in flight and returns their results in input order. */
export async function mapLimited(items, limit, task) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await task(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

/** '--name value' pairs; only names that have a default are accepted. */
export function parseFlags(argv, defaults) {
  const flags = { ...defaults };
  for (let i = 0; i < argv.length; i += 2) {
    const name = argv[i].replace(/^--/, '');
    if (!(name in defaults) || argv[i + 1] === undefined) throw new Error('Unknown or incomplete option: ' + argv[i]);
    flags[name] = argv[i + 1];
  }
  return flags;
}
