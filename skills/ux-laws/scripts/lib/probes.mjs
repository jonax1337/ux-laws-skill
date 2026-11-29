// Drives a browser through one page and returns raw measurements. What they mean is decided in checks.mjs.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { runSetup } from './setup.mjs';

const COLLECTOR_FILE = new URL('./collect.browser.js', import.meta.url);

export const TARGET_SIZES_PX = [24, 44];
export const VIEWPORTS = {
  desktop: { viewport: { width: 1280, height: 800 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};
const REFLOW_VIEWPORT = { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true };

const NETWORK_IDLE_TIMEOUT_MS = 3000;
const OBSERVE_AFTER_CLICK_MS = 500;
const SCROLL_SETTLE_MS = 200;
const MAX_TAB_STOPS = 60;
const MAX_BUTTONS = 12;
const MAX_FORMS = 2;
const MAX_DESTRUCTIVE = 3;
const NO_MOTION_CSS = '*, *::before, *::after { transition: none !important; animation: none !important; }';

const DESTRUCTIVE_WORDS =
  /\b(delete|remove|discard|erase|deactivate|close account|cancel (subscription|plan|order|membership)|löschen|entfernen|verwerfen|kündigen)\b/i;
const GUARD_WORDS =
  /undo|restore|are you sure|cannot be undone|can.t be undone|confirm|permanent|rückgängig|wiederherstellen|bestätig|sicher|endgültig/i;

/**
 * Measures one page in every viewport and with scripted interaction.
 * Each probe gets a fresh page, so a click in one cannot change what the next one sees.
 * The setup steps run on every fresh page before it is measured; they select the state the audit describes.
 */
export async function measure(browser, url, { screenshotDir = null, setup = [] } = {}) {
  const collector = await readFile(COLLECTOR_FILE, 'utf8');
  const session = new Session(browser, url, collector, setup);
  const shot = name => (screenshotDir ? join(screenshotDir, name + '.png') : null);
  try {
    return {
      url,
      viewports: {
        desktop: await collectStatic(session, VIEWPORTS.desktop, shot('desktop')),
        mobile: await collectStatic(session, VIEWPORTS.mobile, shot('mobile')),
      },
      reflow: await probeReflow(session),
      focus: await probeFocus(session),
      feedback: await probeFeedback(session),
      forms: await probeForms(session, shot('after-submit')),
      destructive: await probeDestructive(session),
      reducedMotion: await probeReducedMotion(session),
    };
  } finally {
    await session.close();
  }
}

class Session {
  constructor(browser, url, collector, setup) {
    this.browser = browser;
    this.url = url;
    this.collector = collector;
    this.setup = setup;
    this.contexts = [];
  }

  async open(contextOptions) {
    const context = await this.browser.newContext(contextOptions);
    this.contexts.push(context);
    const page = await context.newPage();
    await page.goto(this.url, { waitUntil: 'load' });
    await page.waitForLoadState('networkidle', { timeout: NETWORK_IDLE_TIMEOUT_MS }).catch(() => {});
    await runSetup(page, this.setup);
    // Injected after the setup, because a step may have loaded a new document.
    await page.evaluate(this.collector);
    return page;
  }

  async close() {
    await Promise.all(this.contexts.map(context => context.close()));
  }
}

async function collectStatic(session, viewport, screenshotPath) {
  const page = await session.open(viewport);
  if (screenshotPath) await page.screenshot({ path: screenshotPath, fullPage: true, scale: 'css' });
  return page.evaluate(sizes => window.__uxAudit.collect(sizes), TARGET_SIZES_PX);
}

async function probeReflow(session) {
  const page = await session.open(REFLOW_VIEWPORT);
  return page.evaluate(() => ({
    widthPx: document.documentElement.clientWidth,
    scrollWidthPx: document.documentElement.scrollWidth,
    overflowing: window.__uxAudit.overflowingElements(),
  }));
}

async function probeFocus(session) {
  const page = await session.open(VIEWPORTS.desktop);
  await page.addStyleTag({ content: NO_MOTION_CSS });
  await page.evaluate(() => window.__uxAudit.snapshotFocusStyles());
  const stops = [];
  for (let presses = 0; presses < MAX_TAB_STOPS; presses += 1) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(() => window.__uxAudit.focusState());
    if (!stop || stop.revisited) break;
    stops.push({ desc: stop.desc, changed: stop.changed });
  }
  return stops;
}

async function probeFeedback(session) {
  const listing = await session.open(VIEWPORTS.desktop);
  const buttons = distinctByLabel(await listing.evaluate(() => window.__uxAudit.listButtons()))
    .filter(button => !button.activeOption)
    .slice(0, MAX_BUTTONS);
  const results = [];
  for (const button of buttons) {
    const page = await session.open(VIEWPORTS.desktop);
    const outside = watchOutsideReactions(page);
    const point = await scrollTo(page, button);
    await page.evaluate(() => window.__uxAudit.watchReactions());
    await clickAt(page, point);
    const inside = await page.evaluate(() => window.__uxAudit.reaction()).catch(() => ({ ms: null, kind: null }));
    results.push({
      desc: button.desc,
      reacted: outside.kind !== null || inside.ms !== null,
      ms: inside.ms,
      kind: outside.kind ?? inside.kind,
    });
  }
  return results;
}

async function probeForms(session, screenshotPath) {
  const listing = await session.open(VIEWPORTS.desktop);
  const scopes = await listing.evaluate(() => window.__uxAudit.formScopes());
  const results = [];
  for (const scope of scopes.filter(candidate => candidate.requiredEmpty > 0).slice(0, MAX_FORMS)) {
    if (!scope.trigger || scope.trigger.disabled) {
      results.push({ desc: scope.desc, skipped: scope.trigger ? 'submit is disabled while the form is empty' : 'no submit control found' });
      continue;
    }
    const page = await session.open(VIEWPORTS.desktop);
    watchOutsideReactions(page);
    await page.evaluate(index => {
      window.__uxAudit.formScopes();
      window.__uxAudit.armFormProbe(index);
    }, scope.index);
    await clickAt(page, scope.trigger);
    const outcome = await page.evaluate(index => window.__uxAudit.formProbeResult(index), scope.index).catch(() => null);
    if (screenshotPath && results.length === 0) await page.screenshot({ path: screenshotPath, fullPage: true, scale: 'css' });
    results.push({ desc: scope.desc, trigger: scope.trigger.desc, ...(outcome ?? { skipped: 'page navigated away on submit' }) });
  }
  return results;
}

async function probeDestructive(session) {
  const listing = await session.open(VIEWPORTS.desktop);
  const buttons = distinctByLabel(await listing.evaluate(() => window.__uxAudit.listButtons()))
    .filter(button => DESTRUCTIVE_WORDS.test(button.label) && !button.inDialog)
    .slice(0, MAX_DESTRUCTIVE);
  const results = [];
  for (const button of buttons) {
    const page = await session.open(VIEWPORTS.desktop);
    const outside = watchOutsideReactions(page);
    const point = await scrollTo(page, button);
    await page.evaluate(() => window.__uxAudit.snapshotTexts());
    await clickAt(page, point);
    const after = await page.evaluate(() => ({
      dialog: window.__uxAudit.hasOpenDialog(),
      newTexts: window.__uxAudit.newTexts(),
    })).catch(() => ({ dialog: false, newTexts: [] }));
    const guarded = outside.kind === 'dialog' || after.dialog || after.newTexts.some(text => GUARD_WORDS.test(text));
    results.push({ desc: button.desc, guarded });
  }
  return results;
}

async function probeReducedMotion(session) {
  const page = await session.open({ ...VIEWPORTS.desktop, reducedMotion: 'reduce' });
  await page.waitForTimeout(OBSERVE_AFTER_CLICK_MS);
  return page.evaluate(() => window.__uxAudit.runningAnimations());
}

/** Reactions the page itself cannot observe: a native alert/confirm, or leaving the document. */
function watchOutsideReactions(page) {
  const seen = { kind: null };
  page.on('dialog', dialog => {
    seen.kind ??= 'dialog';
    dialog.dismiss().catch(() => {});
  });
  page.on('framenavigated', frame => {
    if (frame === page.mainFrame()) seen.kind ??= 'navigation';
  });
  return seen;
}

/** Brings a button into view and waits, so the scrolling this causes is over before reactions are watched. */
async function scrollTo(page, button) {
  const point = await page.evaluate(index => window.__uxAudit.buttonPoint(index), button.index);
  await page.waitForTimeout(SCROLL_SETTLE_MS);
  return point;
}

async function clickAt(page, point) {
  await page.mouse.click(point.x, point.y);
  await page.waitForTimeout(OBSERVE_AFTER_CLICK_MS);
}

function distinctByLabel(buttons) {
  const seen = new Set();
  return buttons.filter(button => {
    const key = button.label || button.desc;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
