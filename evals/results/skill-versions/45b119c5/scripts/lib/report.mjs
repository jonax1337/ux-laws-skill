import { ADVISORY, FAIL, MEASURED, NOT_APPLICABLE, PASS, summarize } from './checks.mjs';

const MAX_OFFENDERS_SHOWN = 6;

/** The audit as text an agent can act on: failures first, each with the elements to fix. */
export function renderReport(state, checks) {
  const { passed, applicable } = summarize(checks);
  const of = (level, status) => checks.filter(check => check.level === level && check.status === status);
  const lines = ['UX audit of ' + state, passed + ' of ' + applicable + ' measured checks pass.', ''];
  appendSection(lines, 'FAILED', of(MEASURED, FAIL), detailed);
  appendSection(lines, 'WORTH A SECOND LOOK (advisory, judgment needed)', of(ADVISORY, FAIL), detailed);
  appendSection(lines, 'PASSED', [...of(MEASURED, PASS), ...of(ADVISORY, PASS)], brief);
  appendSection(lines, 'NOT APPLICABLE', checks.filter(check => check.status === NOT_APPLICABLE), brief);
  lines.push('This describes one state of the page. For a later step, an open dialog or a menu, run again with --do "click <selector>; ..." to get there first.');
  return lines.join('\n');
}

function appendSection(lines, heading, checks, render) {
  if (!checks.length) return;
  lines.push(heading, ...checks.flatMap(render), '');
}

function brief(check) {
  return ['  ' + check.id + ': ' + check.value];
}

function detailed(check) {
  const shown = check.offenders.slice(0, MAX_OFFENDERS_SHOWN).map(offender => '      - ' + offender);
  const hidden = check.offenders.length - shown.length;
  return [
    '  ' + check.id + ' (' + check.laws.join(', ') + '; ' + check.source + ')',
    '    ' + check.title + '. Measured: ' + check.value + '.',
    ...shown,
    ...(hidden > 0 ? ['      - and ' + hidden + ' more'] : []),
  ];
}
