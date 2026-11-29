// Writes results/<split>/gallery.html: every brief with the pages of all conditions side by side, their numbers
// and the blind judge's reasons. Links are relative, so the file works from disk and from a static host.
// Usage: node evals/gallery.mjs --split dev|test   (run report.mjs first: it reads summary.json)
import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { LAW_ITEMS, NO, YES } from './lib/rubric.mjs';
import { NO_SKILL, RESULTS_DIR, loadBriefs, parseFlags, readJson, writeFileAtomic } from './lib/store.mjs';

const SIDES = ['A', 'B'];
const STYLE = [
  ':root { color-scheme: light dark; --ink: #1c1e21; --muted: #5a616b; --line: #d9dde3; --bg: #fff; --card: #f6f7f9; --link: #0b57d0; }',
  '@media (prefers-color-scheme: dark) { :root { --ink: #e8eaed; --muted: #a2a9b4; --line: #343a43; --bg: #15171a; --card: #1d2025; --link: #8ab4f8; } }',
  'body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: var(--ink); background: var(--bg); }',
  'header, main { max-width: 1200px; margin: 0 auto; padding: 24px; }',
  'h1 { font-size: 1.6rem; margin: 0 0 8px; } h2 { font-size: 1.3rem; margin: 48px 0 8px; padding-top: 24px; border-top: 1px solid var(--line); }',
  'section:first-child h2 { margin-top: 0; }',
  'h3 { font-size: 1rem; margin: 24px 0 8px; text-transform: capitalize; } h4 { font-size: .95rem; margin: 0 0 8px; }',
  'p { margin: 0 0 8px; max-width: 75ch; } a { color: var(--link); } details { color: var(--muted); margin-bottom: 8px; } summary { cursor: pointer; padding: 8px 0; }',
  '.row { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; }',
  'article { background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 16px; min-width: 0; }',
  '.shots { display: grid; grid-template-columns: 3fr 1fr; gap: 8px; margin-bottom: 12px; }',
  '.shots a { display: block; height: 300px; overflow: hidden; border: 1px solid var(--line); border-radius: 4px; background: #fff; }',
  '.shots img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }',
  '.numbers { font-variant-numeric: tabular-nums; } .failed { margin: 0 0 8px; padding-left: 20px; color: var(--muted); font-size: .9rem; }',
  '.verdicts { margin: 12px 0 0; font-size: .95rem; } .verdicts ul { margin: 0; padding-left: 20px; } .verdicts li { margin-bottom: 8px; max-width: 90ch; }',
  'code { font-size: .9em; }',
].join('\n');

const flags = parseFlags(process.argv.slice(2), { split: 'dev' });
const splitDir = join(RESULTS_DIR, flags.split);
const summary = readJson(join(splitDir, 'summary.json'));
const briefs = await loadBriefs(flags.split);
writeFileAtomic(join(splitDir, 'gallery.html'), page());
console.log('written ' + join(splitDir, 'gallery.html'));

function page() {
  const models = [...new Set(summary.runs.map(run => run.model))].sort();
  return [
    '<!doctype html>',
    '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>UX Laws skill: ' + flags.split + ' runs</title>',
    '<style>' + STYLE + '</style></head><body>',
    '<header><h1>UX Laws skill: ' + flags.split + ' runs</h1>',
    '<p>Each brief was built once without a skill and once with the skill installed, by each model. "Measured" is the share of the audit script\'s checks that pass, "checklist" the share of the blind judge\'s yes/no law questions answered yes. The judge never knew which page came from which condition.</p></header>',
    '<main>',
    ...briefs.flatMap(brief => [
      '<section><h2>' + escapeHtml(brief.title) + '</h2>',
      '<details><summary>The request</summary><p>' + escapeHtml(brief.prompt) + '</p></details>',
      ...models.map(model => modelRow(brief, model)),
      '</section>',
    ]),
    '</main></body></html>',
  ].join('\n');
}

function modelRow(brief, model) {
  const runs = summary.runs
    .filter(run => run.briefId === brief.id && run.model === model)
    .sort((a, b) => (a.label === NO_SKILL ? '' : a.startedAt).localeCompare(b.label === NO_SKILL ? '' : b.startedAt));
  if (!runs.length) return '';
  return [
    '<h3>' + escapeHtml(model) + '</h3>',
    '<div class="row">' + runs.map(card).join('') + '</div>',
    ...runs.filter(run => run.label !== NO_SKILL).map(run => verdicts(run)),
  ].join('\n');
}

function card(run) {
  const dir = [run.model, run.briefId, run.label].map(encodeURIComponent).join('/');
  const shot = name => dir + '/audit/' + name + '.png';
  const measured = run.measured ? run.measured.passed + ' of ' + run.measured.applicable + ' measured checks' : 'not measured';
  const title = run.label === NO_SKILL ? 'Without skill' : 'With ' + run.label;
  return [
    '<article>',
    '<h4>' + escapeHtml(title) + '</h4>',
    '<div class="shots">',
    '<a class="desktop" href="' + shot('desktop') + '"><img loading="lazy" src="' + shot('desktop') + '" alt="Desktop screenshot, ' + escapeHtml(title) + '"></a>',
    '<a class="phone" href="' + shot('mobile') + '"><img loading="lazy" src="' + shot('mobile') + '" alt="Phone screenshot, ' + escapeHtml(title) + '"></a>',
    '</div>',
    '<p class="numbers">' + measured + ' · checklist ' + checklist(run) + ' · $' + run.costUsd.toFixed(2) + '</p>',
    failedChecks(run),
    '<p><a href="' + dir + '/output/index.html">Open the page</a></p>',
    '</article>',
  ].join('');
}

function checklist(run) {
  if (!run.rubric) return 'not judged';
  const given = LAW_ITEMS.map(([id]) => run.rubric[id]).filter(answer => answer === YES || answer === NO);
  return given.filter(answer => answer === YES).length + ' of ' + given.length + ' yes';
}

function failedChecks(run) {
  const failed = Object.entries(run.checks).filter(([, check]) => check.level === 'measured' && check.status === 'fail');
  const refused = run.rubric ? LAW_ITEMS.map(([id]) => id).filter(id => run.rubric[id] === NO) : [];
  if (!failed.length && !refused.length) return '';
  const items = [
    ...failed.map(([id, check]) => '<li><code>' + id + '</code> ' + escapeHtml(check.value) + '</li>'),
    ...refused.map(id => '<li>judge: no on <code>' + id + '</code></li>'),
  ];
  return '<ul class="failed">' + items.join('') + '</ul>';
}

function verdicts(run) {
  const file = join(splitDir, run.model, run.briefId, 'pairwise', run.label + '.json');
  if (!existsSync(file)) return '';
  const lines = readJson(file).verdicts.map(verdict => {
    const shipped = SIDES.includes(verdict.ship) ? verdict[verdict.ship] : 'tie';
    const winner = shipped === 'tie' ? 'Tie' : shipped === NO_SKILL ? 'Would ship: without skill' : 'Would ship: with skill';
    return '<li><strong>' + winner + '.</strong> ' + escapeHtml(relabel(verdict)) + '</li>';
  });
  return '<div class="verdicts"><h4>Blind pairwise against ' + escapeHtml(run.label) + ', both orders</h4><ul>' + lines.join('') + '</ul></div>';
}

/** The judge wrote about A and B; say which was which, now that the verdict is in. */
function relabel(verdict) {
  const name = side => (verdict[side] === NO_SKILL ? 'without skill' : 'with skill');
  return '(A = ' + name('A') + ', B = ' + name('B') + ') ' + (verdict.reason ?? '');
}

function escapeHtml(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
