// The meter has to tell a page that follows the checks from one that breaks every one of them.
// If it cannot separate these two fixtures, it cannot separate benchmark arms either.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { chromium } from 'playwright';

import { ADVISORY, FAIL, MEASURED, NOT_APPLICABLE, PASS, evaluate } from '../skills/ux-laws/scripts/lib/checks.mjs';
import { measure } from '../skills/ux-laws/scripts/lib/probes.mjs';
import { parseSetup } from '../skills/ux-laws/scripts/lib/setup.mjs';

const fixture = name => pathToFileURL(fileURLToPath(new URL('./fixtures/' + name, import.meta.url))).href;
const statusById = checks => Object.fromEntries(
  checks.filter(check => check.level === MEASURED).map(check => [check.id, check.status]),
);

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser.close(); });

test('the good fixture passes every measured check', async () => {
  const checks = evaluate(await measure(browser, fixture('good.html')));
  const notPassing = checks.filter(check => check.level === MEASURED && check.status !== PASS);
  assert.deepEqual(notPassing.map(check => [check.id, check.status, check.offenders]), []);
});

test('the bad fixture fails every measured check', async () => {
  const statuses = statusById(evaluate(await measure(browser, fixture('bad.html'))));
  const notFailing = Object.entries(statuses).filter(([, status]) => status !== FAIL);
  assert.deepEqual(notFailing, []);
});

test('a dead button below the fold is caught: scrolling to it is not taken for a reaction', async () => {
  const checks = evaluate(await measure(browser, fixture('bad.html')));
  const feedback = checks.find(check => check.id === 'feedback-time');
  assert.ok(feedback.offenders.some(offender => offender.startsWith('button#below-the-fold')), feedback.offenders.join('\n'));
});

test('the visual advisories pass on the good fixture and flag the bad one', async () => {
  const visual = ['type-scale', 'clipped-text', 'emoji-icons'];
  const advisories = async name => {
    const checks = evaluate(await measure(browser, fixture(name)));
    return checks.filter(check => check.level === ADVISORY && visual.includes(check.id)).map(check => [check.id, check.status]);
  };
  assert.deepEqual(await advisories('good.html'), visual.map(id => [id, PASS]));
  assert.deepEqual(await advisories('bad.html'), visual.map(id => [id, FAIL]));
});

test('setup steps bring the page into the state that is measured', async () => {
  const targetsAfter = async steps => {
    const raw = await measure(browser, fixture('good.html'), { setup: parseSetup(steps) });
    return raw.viewports.desktop.targets.map(target => target.desc);
  };
  assert.ok(!(await targetsAfter('')).some(desc => desc.startsWith('button#keep')));
  assert.ok((await targetsAfter('fill #name = Ada; click #delete')).some(desc => desc.startsWith('button#keep')));
});

test('with a modal open, only the modal is measured and its confirm button is not an unguarded delete', async () => {
  const checks = evaluate(await measure(browser, fixture('good.html'), { setup: parseSetup('click #delete') }));
  const failing = checks.filter(check => check.level === MEASURED && check.status === FAIL);
  assert.deepEqual(failing.map(check => [check.id, check.offenders]), []);
  assert.equal(statusById(checks)['destructive-guard'], NOT_APPLICABLE);
});

test('a setup step that cannot be read or run says which one', async () => {
  assert.throws(() => parseSetup('click #a; hover #b'), /Cannot read the step "hover #b"/);
  assert.throws(() => parseSetup('fill #a'), /needs a value/);
  await assert.rejects(measure(browser, fixture('good.html'), { setup: parseSetup('click #missing') }), /The step "click #missing" failed/);
});

test('a page without forms or buttons is not applicable instead of passing', async () => {
  const checks = evaluate(await measure(browser, 'data:text/html,<meta name=viewport content="width=device-width"><h1>Hi</h1>'));
  const statuses = statusById(checks);
  for (const id of ['visible-labels', 'input-assist', 'feedback-time', 'error-messages', 'destructive-guard', 'focus-visible']) {
    assert.equal(statuses[id], NOT_APPLICABLE, id);
  }
});
