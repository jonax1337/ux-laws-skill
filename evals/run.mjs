// Builds every brief with every model and condition that has no finished run yet.
// Usage: node evals/run.mjs --split dev|test --models sonnet,opus --conditions none,ux-laws [--effort medium] [--concurrency 3]
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

import { publishableTranscript, resultEvent, runClaude, toolCalls } from './lib/claude.mjs';
import {
  NO_SKILL, REPO_ROOT, SKILL_NAME, conditionLabel, ensureDir, isRunDone, listFiles, loadBriefs, mapLimited,
  parseFlags, runDir, skillFingerprint, snapshotSkill, writeFileAtomic, writeJson,
} from './lib/store.mjs';

// Appended to every brief, identical for all conditions.
const DELIVERY = 'Deliver one self-contained file named index.html in the current directory: inline CSS and JavaScript, '
  + 'no build step and no external resources (no CDN scripts, web fonts or remote images).';
const AGENT_TOOLS = ['Read', 'Grep', 'Glob', 'Edit', 'Write', 'Bash'];
const SKILL_TOOL = 'Skill';
// Where Claude Code discovers a project's skills. Nothing in the prompt mentions the skill: the agent decides to load it.
const PROJECT_SKILLS_DIR = join('.claude', 'skills');
const DELIVERABLE = 'index.html';
const BUDGET_USD = 5;
const TIMEOUT_MS = 30 * 60 * 1000;
const AUDIT_SCRIPT_NAME = 'ux-audit';

const flags = parseFlags(process.argv.slice(2), {
  split: 'dev', models: 'sonnet', conditions: NO_SKILL + ',' + SKILL_NAME, effort: 'medium', concurrency: '3',
});
const fingerprint = skillFingerprint();
const jobs = (await loadBriefs(flags.split)).flatMap(brief =>
  flags.models.split(',').flatMap(model =>
    flags.conditions.split(',').map(condition => ({ brief, model, condition }))));
const pending = jobs.filter(job => !isRunDone(dirOf(job)));
console.log(jobs.length + ' runs wanted, ' + pending.length + ' to do, skill ' + fingerprint);
// Runs install the snapshot, not the working tree, so editing the skill while they run cannot change what they get.
const skillSnapshot = await snapshotSkill(fingerprint);
await mapLimited(pending, Number(flags.concurrency), async job => {
  const summary = await runJob(job).catch(error => 'FAILED: ' + error.message);
  console.log([job.model, job.brief.id, job.condition, summary].join(' | '));
});

function dirOf({ brief, model, condition }) {
  return runDir({ split: flags.split, model, briefId: brief.id, label: conditionLabel(condition, fingerprint) });
}

async function runJob(job) {
  const withSkill = job.condition !== NO_SKILL;
  const workspace = await createWorkspace(withSkill);
  try {
    const startedAt = new Date();
    const run = await runClaude({
      prompt: job.brief.prompt + '\n\n' + DELIVERY,
      cwd: workspace,
      model: job.model,
      effort: flags.effort,
      tools: withSkill ? [...AGENT_TOOLS, SKILL_TOOL] : AGENT_TOOLS,
      withSkills: withSkill,
      budgetUsd: BUDGET_USD,
      timeoutMs: TIMEOUT_MS,
      // Both conditions can load Playwright, so only the skill decides whether the page gets measured.
      extraEnv: { NODE_PATH: join(REPO_ROOT, 'node_modules') },
    });
    return await storeRun(job, run, workspace, startedAt);
  } finally {
    await rm(workspace, { recursive: true, force: true, maxRetries: 3 });
  }
}

async function createWorkspace(withSkill) {
  const workspace = await mkdtemp(join(tmpdir(), 'ux-eval-'));
  execFileSync('git', ['init', '--quiet'], { cwd: workspace });
  if (withSkill) {
    await cp(skillSnapshot, join(workspace, PROJECT_SKILLS_DIR, SKILL_NAME), { recursive: true });
    appendFileSync(join(workspace, '.git', 'info', 'exclude'), '.claude/\n');
  }
  return workspace;
}

async function storeRun(job, run, workspace, startedAt) {
  if (run.replCalls === 0) throw new Error('the run did not use Code Mode (no REPL call in its debug log); nothing stored');
  const dir = await ensureDir(dirOf(job));
  const outputs = listFiles(workspace).filter(file => !/^\.(git|claude)[\\/]/.test(relative(workspace, file)));
  for (const file of outputs) await cp(file, join(dir, 'output', relative(workspace, file)));
  const result = resultEvent(run.events);
  await writeFile(join(dir, 'transcript.jsonl'), publishableTranscript(run.events, workspace));
  // A background task that ends late adds another turn, so a run can have several result messages.
  const messages = run.events.filter(event => event.type === 'result').map(event => event.result ?? '');
  await writeFile(join(dir, 'report.md'), messages.join('\n\n---\n\n') + '\n');
  if (run.stderr.trim()) await writeFile(join(dir, 'stderr.txt'), run.stderr);
  const meta = describeRun(job, run, result, startedAt, outputs.map(file => relative(workspace, file)));
  // meta.json marks a run as done, so it is written last.
  writeJson(join(dir, 'meta.json'), meta);
  return [meta.outcome, meta.replCalls + ' REPL calls', '$' + meta.costUsd.toFixed(2), meta.skillsLoaded.join('+') || 'no skill loaded'].join(', ');
}

function describeRun(job, run, result, startedAt, outputFiles) {
  const calls = toolCalls(run.events);
  const bashCommands = calls.filter(call => call.name === 'Bash').map(call => String(call.input.command ?? ''));
  return {
    briefId: job.brief.id,
    model: job.model,
    modelIds: Object.keys(result.modelUsage ?? {}).sort(),
    effort: flags.effort,
    condition: job.condition,
    skillFingerprint: job.condition === NO_SKILL ? null : fingerprint,
    startedAt: startedAt.toISOString(),
    wallMs: Date.now() - startedAt.getTime(),
    outcome: result.subtype ?? 'no result',
    isError: result.is_error ?? true,
    exitCode: run.exitCode,
    costUsd: result.total_cost_usd ?? 0,
    durationMs: result.duration_ms ?? 0,
    numTurns: result.num_turns ?? 0,
    usage: result.usage ?? {},
    permissionDenials: (result.permission_denials ?? []).length,
    skillsLoaded: calls.filter(call => call.name === SKILL_TOOL).map(call => String(call.input.skill ?? '')),
    auditRuns: bashCommands.filter(command => command.includes(AUDIT_SCRIPT_NAME)).length,
    codeMode: true,
    replCalls: run.replCalls,
    toolCallCount: calls.length,
    outputFiles,
    hasDeliverable: outputFiles.includes(DELIVERABLE),
  };
}
