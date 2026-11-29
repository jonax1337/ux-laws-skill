// Aggregates every stored run of a split into results/<split>/summary.json and summary.md.
// Usage: node evals/report.mjs --split dev|test
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { GUARD_ITEMS, ITEMS, LAW_ITEMS, NO, YES } from './lib/rubric.mjs';
import { NO_SKILL, RESULTS_DIR, finishedRuns, parseFlags, readJson, writeFileAtomic, writeJson } from './lib/store.mjs';

const PAIR_DIMENSIONS = ['ship', 'usability', 'visual', 'completeness'];
const SIDES = ['A', 'B'];

const flags = parseFlags(process.argv.slice(2), { split: 'dev' });
const runs = finishedRuns(flags.split).map(loadRun);
const columns = columnsOf(runs);
const pairwise = loadPairwise(runs);
const summary = {
  split: flags.split,
  runs: runs.map(({ dir, ...run }) => run),
  columns: columns.map(column => ({ ...column, ...columnStats(column) })),
  pairwise,
};
writeJson(join(RESULTS_DIR, flags.split, 'summary.json'), summary);
writeFileAtomic(join(RESULTS_DIR, flags.split, 'summary.md'), renderMarkdown());
console.log(renderMarkdown());

function loadRun(run) {
  const auditFile = join(run.dir, 'audit', 'audit.json');
  const rubricFile = join(run.dir, 'judge', 'rubric.json');
  const audit = existsSync(auditFile) ? readJson(auditFile) : null;
  const rubric = existsSync(rubricFile) ? readJson(rubricFile) : null;
  return {
    dir: run.dir, model: run.model, briefId: run.briefId, label: run.label,
    startedAt: run.meta.startedAt, costUsd: run.meta.costUsd, wallMs: run.meta.wallMs ?? null, toolCalls: run.meta.toolCallCount,
    outputTokens: run.meta.usage.output_tokens ?? 0, skillLoaded: run.meta.skillsLoaded.length > 0, auditRuns: run.meta.auditRuns,
    hasDeliverable: run.meta.hasDeliverable,
    checks: Object.fromEntries((audit?.checks ?? []).map(check => [check.id, { level: check.level, status: check.status, value: check.value }])),
    measured: audit?.summary ?? null,
    rubric: rubric ? Object.fromEntries(ITEMS.map(([id]) => [id, rubric.items?.[id]?.answer ?? null])) : null,
    overall: rubric?.overall ?? null,
  };
}

/** One column per model and condition; the no-skill baseline first, then skill versions in the order they were run. */
function columnsOf(allRuns) {
  const firstRun = {};
  for (const run of allRuns) {
    const key = run.model + ' ' + run.label;
    if (!firstRun[key] || run.startedAt < firstRun[key].startedAt) firstRun[key] = run;
  }
  const rank = run => [run.model, run.label === NO_SKILL ? '' : run.startedAt].join(' ');
  return Object.values(firstRun).sort((a, b) => rank(a).localeCompare(rank(b))).map(run => ({ model: run.model, label: run.label }));
}

function runsOf(column) {
  return runs.filter(run => run.model === column.model && run.label === column.label);
}

function columnStats(column) {
  const own = runsOf(column);
  const measured = own.filter(run => run.measured);
  return {
    runs: own.length,
    skillLoaded: own.filter(run => run.skillLoaded).length,
    auditRuns: mean(own.map(run => run.auditRuns)),
    measuredPassShare: mean(measured.map(run => run.measured.passed / run.measured.applicable)),
    rubricYesShare: mean(own.filter(run => run.rubric).map(run => yesShare(run.rubric, LAW_ITEMS))),
    overallMean: mean(own.map(run => run.overall).filter(score => score !== null)),
    costUsd: mean(own.map(run => run.costUsd)),
    wallMin: mean(own.filter(run => run.wallMs !== null).map(run => run.wallMs / 60000)),
    toolCalls: mean(own.map(run => run.toolCalls)),
    outputTokens: mean(own.map(run => run.outputTokens)),
  };
}

/** Each stored pair holds one verdict per order; a verdict counts for the label behind the letter the judge chose. */
function loadPairwise(allRuns) {
  const tallies = {};
  for (const run of allRuns.filter(candidate => candidate.label !== NO_SKILL)) {
    const file = join(run.dir, '..', 'pairwise', run.label + '.json');
    if (!existsSync(file)) continue;
    const key = run.model + ' ' + run.label;
    tallies[key] ??= { model: run.model, label: run.label, pairs: 0, ...Object.fromEntries(PAIR_DIMENSIONS.map(d => [d, { wins: 0, ties: 0, losses: 0 }])) };
    tallies[key].pairs += 1;
    for (const verdict of readJson(file).verdicts) {
      for (const dimension of PAIR_DIMENSIONS) {
        const chosen = SIDES.includes(verdict[dimension]) ? verdict[verdict[dimension]] : null;
        const outcome = chosen === null ? 'ties' : chosen === run.label ? 'wins' : 'losses';
        tallies[key][dimension][outcome] += 1;
      }
    }
  }
  return Object.values(tallies);
}

function renderMarkdown() {
  const head = columns.map(column => column.model + ' ' + column.label);
  const stats = columns.map(columnStats);
  const perColumn = format => stats.map(format);
  const checkIds = [...new Set(runs.flatMap(run => Object.keys(run.checks)))];
  const levelOf = id => runs.map(run => run.checks[id]?.level).find(Boolean);
  const checkRow = id => [id, ...columns.map(column => passCount(runsOf(column), id))];
  const rubricRow = ([id, laws]) => [id + ' (' + laws + ')', ...columns.map(column => yesCount(runsOf(column), id))];
  return [
    '# Results: ' + flags.split + ' split',
    '',
    'Every number is computed from the files next to this one. Columns are model and condition; `none` is the run without a skill.',
    '',
    '## Runs',
    table(['', ...head], [
      ['runs', ...perColumn(s => s.runs)],
      ['loaded the skill on its own', ...perColumn(s => s.skillLoaded + ' of ' + s.runs)],
      ['audit runs per run', ...perColumn(s => fixed(s.auditRuns, 1))],
      ['cost per run (USD)', ...perColumn(s => fixed(s.costUsd, 2))],
      ['minutes per run (wall clock)', ...perColumn(s => fixed(s.wallMin, 1))],
      ['tool calls per run', ...perColumn(s => fixed(s.toolCalls, 0))],
      ['output tokens per run', ...perColumn(s => fixed(s.outputTokens, 0))],
    ]),
    '## Measured checks (audit script)',
    'Share of applicable measured checks that pass, averaged over runs, then per check: runs passing of runs where the check applies. The skill hands this same script to the agent, so read these numbers as "did the agent do what the skill measures", and the blind judge below as the independent view.',
    '',
    table(['', ...head], [
      ['**mean share passing**', ...perColumn(s => percent(s.measuredPassShare))],
      ...checkIds.filter(id => levelOf(id) === 'measured').map(checkRow),
    ]),
    '## Advisory checks (audit script, judgment needed)',
    table(['', ...head], checkIds.filter(id => levelOf(id) === 'advisory').map(checkRow)),
    '## Blind checklist (judge never told the condition)',
    'Yes/no questions about what the audit cannot measure, answered from screenshots and code. Mean share of "yes" among the questions that apply, then per question: runs with "yes" of runs where it applies. The two guards check that nothing requested was dropped and that the page still looks finished.',
    '',
    table(['', ...head], [
      ['**mean share yes (law questions)**', ...perColumn(s => percent(s.rubricYesShare))],
      ['**overall (1-10)**', ...perColumn(s => fixed(s.overallMean, 1))],
      ...LAW_ITEMS.map(rubricRow),
      ...GUARD_ITEMS.map(rubricRow),
    ]),
    '## Blind pairwise: skill against no skill',
    'Each pair is judged twice, once in each order. Wins / ties / losses for the skill; preference counts a tie as half.',
    '',
    table(['model and skill version', 'pairs', ...PAIR_DIMENSIONS], pairwise.map(tally => [
      tally.model + ' ' + tally.label, tally.pairs, ...PAIR_DIMENSIONS.map(dimension => tallyText(tally[dimension])),
    ])),
    '## Per brief',
    table(['brief', 'column', 'measured', 'checklist yes', 'overall', 'cost', 'skill loaded', 'audit runs'], runs
      .toSorted((a, b) => [a.briefId, a.model, a.label === NO_SKILL ? '' : a.startedAt].join(' ').localeCompare([b.briefId, b.model, b.label === NO_SKILL ? '' : b.startedAt].join(' ')))
      .map(run => [
        run.briefId, run.model + ' ' + run.label,
        run.measured ? run.measured.passed + '/' + run.measured.applicable : 'not measured',
        run.rubric ? percent(yesShare(run.rubric, LAW_ITEMS)) : '', run.overall ?? '',
        '$' + fixed(run.costUsd, 2), run.skillLoaded ? 'yes' : 'no', run.auditRuns,
      ])),
  ].join('\n');
}

function passCount(columnRuns, checkId) {
  const applicable = columnRuns.map(run => run.checks[checkId]?.status).filter(status => status === 'pass' || status === 'fail');
  return applicable.length ? applicable.filter(status => status === 'pass').length + '/' + applicable.length : 'n/a';
}

function tallyText({ wins, ties, losses }) {
  const total = wins + ties + losses;
  return wins + ' / ' + ties + ' / ' + losses + (total ? ' · ' + percent((wins + ties / 2) / total) : '');
}

function table(headers, rows) {
  if (!rows.length) return '_no data yet_\n';
  const line = cells => '| ' + cells.join(' | ') + ' |';
  return [line(headers), line(headers.map(() => '---')), ...rows.map(line), ''].join('\n');
}

/** Share of "yes" among the answered questions of one run; null when none applies. */
function yesShare(answers, items) {
  const given = items.map(([id]) => answers[id]).filter(answer => answer === YES || answer === NO);
  return given.length ? given.filter(answer => answer === YES).length / given.length : null;
}

function yesCount(columnRuns, itemId) {
  const given = columnRuns.map(run => run.rubric?.[itemId]).filter(answer => answer === YES || answer === NO);
  return given.length ? given.filter(answer => answer === YES).length + '/' + given.length : 'n/a';
}

function mean(values) {
  return values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
}

function fixed(value, digits) {
  return value === null ? '' : value.toFixed(digits);
}

function percent(share) {
  return share === null ? '' : Math.round(share * 100) + '%';
}
