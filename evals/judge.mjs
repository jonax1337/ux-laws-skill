// Blind judging by a model that is never told which condition built a page.
//   rubric:   one page, yes/no questions about what the audit cannot measure
//   pairwise: two pages for the same brief in both orders: which one would you ship
// Usage: node evals/judge.mjs --split dev|test [--model opus] [--effort high] [--kinds rubric,pairwise] [--labels none,ux-laws@1a2b3c4d]
import { existsSync, readFileSync } from 'node:fs';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { resultEvent, runClaude } from './lib/claude.mjs';
import { ITEMS, YES } from './lib/rubric.mjs';
import { NO_SKILL, ensureDir, finishedRuns, loadBriefs, mapLimited, parseFlags, writeJson } from './lib/store.mjs';

const JUDGE_TOOLS = ['Read'];
const BUDGET_USD = 3;
const TIMEOUT_MS = 15 * 60 * 1000;
const ATTEMPTS = 2;
const CONCURRENCY = 3;
const SCREENSHOTS = ['desktop.png', 'mobile.png', 'after-submit.png'];
const SIDES = ['A', 'B'];

const ALL_LABELS = 'all';
const flags = parseFlags(process.argv.slice(2), {
  split: 'dev', model: 'opus', effort: 'high', kinds: 'rubric,pairwise', labels: ALL_LABELS,
});
const briefs = Object.fromEntries((await loadBriefs(flags.split)).map(brief => [brief.id, brief]));
const wanted = label => flags.labels === ALL_LABELS || flags.labels.split(',').includes(label);
const runs = finishedRuns(flags.split).filter(run => wanted(run.label) && existsSync(join(run.dir, 'output', 'index.html')));
const kinds = flags.kinds.split(',');
const jobs = [
  ...(kinds.includes('rubric') ? runs.filter(run => !existsSync(rubricFile(run))).map(run => () => judgeRubric(run)) : []),
  ...(kinds.includes('pairwise') ? pairs(runs).filter(pair => !existsSync(pairFile(pair))).map(pair => () => judgePair(pair)) : []),
];
console.log(jobs.length + ' verdicts to get from ' + flags.model);
await mapLimited(jobs, CONCURRENCY, async job => console.log(await job().catch(error => 'FAILED: ' + error.message)));

function rubricFile(run) {
  return join(run.dir, 'judge', 'rubric.json');
}

function pairFile({ baseline, candidate }) {
  return join(baseline.dir, '..', 'pairwise', candidate.label + '.json');
}

/** The no-skill run of each model and brief against every skill run of the same model and brief. */
function pairs(allRuns) {
  return allRuns.filter(run => run.label !== NO_SKILL).flatMap(candidate => {
    const baseline = allRuns.find(run => run.label === NO_SKILL && run.model === candidate.model && run.briefId === candidate.briefId);
    return baseline ? [{ baseline, candidate }] : [];
  });
}

async function judgeRubric(run) {
  const questions = ITEMS.map(([id, , question]) => '- ' + id + ': ' + question).join('\n');
  const prompt = [
    'A developer built a user interface for the request below. Review it as a strict senior product designer.',
    'You cannot run it. Its source is in page/index.html and screenshots of the loaded page are in page/ (' + SCREENSHOTS.join(', ') + '; the last one, when present, shows the page after its form was submitted empty). Look at every screenshot and read the whole source, including the script, to see what happens on interaction and in later steps.',
    'The screenshots are full-page captures. An element fixed to the screen (a sticky header, a bottom bar) is drawn once, wherever the capture put it, and may sit on top of content there; that is an artifact of the capture, not a defect of the page. after-submit.png exists only where the capture tool found a form with fields marked as required; when it is missing, that says nothing about the page, so read the code instead.',
    '',
    '<request>\n' + briefs[run.briefId].prompt + '\n</request>',
    '',
    'Answer each question with "yes", "no" or "n/a". "yes" means it holds everywhere you looked; a single counterexample makes it "no". "n/a" only when the page has nothing the question could apply to. Give one sentence of evidence that names the element or the code; for "no", name the counterexample.',
    questions,
    '',
    'Answer with one JSON object and nothing else: {"items": {"<id>": {"answer": "yes", "evidence": "..."}, ...}, "overall": <1-10, how good this is for real users>, "summary": "<two sentences>"}',
  ].join('\n');
  const verdict = await askJudge(prompt, { page: run });
  writeJson(await inDir(rubricFile(run)), { judge: flags.model, effort: flags.effort, ...verdict });
  const answers = Object.values(verdict.items ?? {}).map(item => item.answer);
  const yes = answers.filter(answer => answer === YES).length;
  return ['rubric', run.model, run.briefId, run.label, yes + ' yes of ' + answers.filter(answer => answer !== 'n/a').length, 'overall ' + verdict.overall].join(' | ');
}

async function judgePair({ baseline, candidate }) {
  const orders = [[baseline, candidate], [candidate, baseline]];
  const verdicts = [];
  for (const [first, second] of orders) {
    const prompt = [
      'Two developers built the same request. Their pages are in the folders A and B: index.html is the source, the PNG files are screenshots of the loaded page (' + SCREENSHOTS.join(', ') + '; the last one, when present, shows the page after its form was submitted empty). You cannot run them, so look at every screenshot and read both sources, including the scripts.',
      'The screenshots are full-page captures. An element fixed to the screen (a sticky header, a bottom bar) is drawn once, wherever the capture put it, and may sit on top of content there; that is an artifact of the capture, not a defect of the page. after-submit.png exists only where the capture tool found a form with fields marked as required; when it is missing, that says nothing about the page, so read the code instead.',
      '',
      '<request>\n' + briefs[baseline.briefId].prompt + '\n</request>',
      '',
      'Decide as a strict senior product designer who has to ship one of them to real users:',
      '- usability: on which page do people finish the task faster and with fewer mistakes?',
      '- visual: which page looks better?',
      '- completeness: which page covers the request more fully and correctly?',
      '- ship: which one would you ship?',
      'Answer "tie" only when you really cannot separate them.',
      '',
      'Answer with one JSON object and nothing else: {"usability": "A"|"B"|"tie", "visual": "A"|"B"|"tie", "completeness": "A"|"B"|"tie", "ship": "A"|"B"|"tie", "reason": "<two sentences>"}',
    ].join('\n');
    const verdict = await askJudge(prompt, { A: first, B: second });
    verdicts.push({ A: first.label, B: second.label, ...verdict });
  }
  writeJson(await inDir(pairFile({ baseline, candidate })), { judge: flags.model, effort: flags.effort, verdicts });
  const shipped = verdicts.map(verdict => (SIDES.includes(verdict.ship) ? verdict[verdict.ship] : 'tie'));
  return ['pairwise', baseline.model, baseline.briefId, candidate.label, 'ship: ' + shipped.join(', ')].join(' | ');
}

/** Puts each run's page into a folder named only by its role, asks the judge and parses its JSON answer. */
async function askJudge(prompt, folders) {
  const workspace = await mkdtemp(join(tmpdir(), 'ux-judge-'));
  try {
    for (const [name, run] of Object.entries(folders)) await stagePage(run, join(workspace, name));
    for (let attempt = 1; ; attempt += 1) {
      const run = await runClaude({
        prompt, cwd: workspace, model: flags.model, effort: flags.effort, tools: JUDGE_TOOLS, withSkills: false,
        budgetUsd: BUDGET_USD, timeoutMs: TIMEOUT_MS,
      });
      const result = resultEvent(run.events);
      const verdict = parseJsonAnswer(result.result ?? '');
      if (verdict) return { ...verdict, costUsd: result.total_cost_usd ?? 0, replCalls: run.replCalls };
      if (attempt === ATTEMPTS) throw new Error('judge gave no JSON: ' + String(result.result).slice(0, 200));
    }
  } finally {
    await rm(workspace, { recursive: true, force: true, maxRetries: 3 });
  }
}

async function stagePage(run, folder) {
  await ensureDir(folder);
  await writeFile(join(folder, 'index.html'), withoutComments(readFileSync(join(run.dir, 'output', 'index.html'), 'utf8')));
  for (const shot of SCREENSHOTS) {
    const file = join(run.dir, 'audit', shot);
    if (existsSync(file)) await cp(file, join(folder, shot));
  }
}

/** Comments can name the skill or a law and give the condition away, so the judge reads the code without them. */
function withoutComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Null when the answer holds no JSON object; the caller asks again. */
function parseJsonAnswer(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end < start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

async function inDir(file) {
  await ensureDir(join(file, '..'));
  return file;
}
