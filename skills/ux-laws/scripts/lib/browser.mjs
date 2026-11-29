// Finds a Playwright installation that can start Chromium.
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const PLAYWRIGHT_PACKAGES = ['playwright', 'playwright-core', '@playwright/test'];
const MISSING_PLAYWRIGHT = [
  'Playwright is not installed where this script can find it.',
  'Install it in the project:  npm install --save-dev playwright && npx playwright install chromium',
  'Until then, go through the checks in SKILL.md by hand.',
].join('\n');

/**
 * Launches Chromium with the first installation that can. A project often has its own Playwright in a version whose
 * browser was never downloaded; that one is skipped. When none can start a browser, the error of the first is
 * reported, because it names the command that repairs the project.
 */
export async function launchBrowser(installations = findInstallations()) {
  if (!installations.length) throw new Error(MISSING_PLAYWRIGHT);
  let firstFailure = null;
  for (const playwright of installations) {
    try {
      return await playwright.chromium.launch();
    } catch (error) {
      firstFailure ??= error;
    }
  }
  throw firstFailure;
}

/** In the project being audited, next to this script, then among the global npm packages; each installation once. */
function findInstallations() {
  const bases = [pathToFileURL(join(process.cwd(), 'package.json')).href, import.meta.url, globalPackagesBase()];
  const found = bases.filter(Boolean).map(base => requireFirst(createRequire(base), PLAYWRIGHT_PACKAGES));
  return [...new Set(found.filter(Boolean))];
}

function requireFirst(requireFrom, names) {
  for (const name of names) {
    try {
      return requireFrom(name);
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
  }
  return null;
}

/** Null when npm is not on PATH: then there are no global packages to look in. */
function globalPackagesBase() {
  try {
    const root = execSync('npm root -g', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return pathToFileURL(join(root, 'package.json')).href;
  } catch {
    return null;
  }
}
