// The audit runs in other people's projects: a Playwright there that cannot start a browser must not stop it.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { launchBrowser } from '../skills/ux-laws/scripts/lib/browser.mjs';

const MISSING_BROWSER = "browserType.launch: Executable doesn't exist";
const withoutBrowser = message => ({ chromium: { launch: async () => { throw new Error(message); } } });
const withBrowser = browser => ({ chromium: { launch: async () => browser } });

test('an installation whose browser was never downloaded is skipped for the next one', async () => {
  const browser = { name: 'working browser' };
  assert.equal(await launchBrowser([withoutBrowser(MISSING_BROWSER), withBrowser(browser)]), browser);
});

test('when no installation can start a browser, the error of the first one is reported', async () => {
  const installations = [withoutBrowser(MISSING_BROWSER + ' (project)'), withoutBrowser(MISSING_BROWSER + ' (global)')];
  await assert.rejects(launchBrowser(installations), /\(project\)/);
});

test('without any installation the install command is printed', async () => {
  await assert.rejects(launchBrowser([]), /npm install --save-dev playwright/);
});
