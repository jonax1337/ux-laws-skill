// Steps that bring a page into the state to measure: a later step of a flow, an open dialog, a filled form.
const STEP_TIMEOUT_MS = 5000;
const SETTLE_MS = 150;
const VALUE_SEPARATOR = ' = ';

const VERBS = {
  click: (page, selector) => page.click(selector, { timeout: STEP_TIMEOUT_MS }),
  check: (page, selector) => page.check(selector, { timeout: STEP_TIMEOUT_MS }),
  fill: (page, selector, value) => page.fill(selector, value, { timeout: STEP_TIMEOUT_MS }),
  select: (page, selector, value) => page.selectOption(selector, value, { timeout: STEP_TIMEOUT_MS }),
  press: (page, key) => page.keyboard.press(key),
  wait: (page, milliseconds) => page.waitForTimeout(Number(milliseconds)),
};
const VERBS_WITH_VALUE = new Set(['fill', 'select']);

export const SETUP_USAGE = 'Steps are separated by ";": click <selector>; fill <selector> = <text>; '
  + 'select <selector> = <option>; check <selector>; press <key>; wait <ms>. Selectors are Playwright selectors, '
  + 'for example #id, .class or text=Continue.';

/** 'click #next; fill #email = a@b.co' as a list of { verb, target, value, text }. */
export function parseSetup(text) {
  return text.split(';').map(part => part.trim()).filter(Boolean).map(step => {
    const [verb] = step.split(/\s+/, 1);
    const rest = step.slice(verb.length).trim();
    if (!(verb in VERBS) || !rest) throw new Error('Cannot read the step "' + step + '". ' + SETUP_USAGE);
    if (!VERBS_WITH_VALUE.has(verb)) return { verb, target: rest, value: undefined, text: step };
    const at = rest.indexOf(VALUE_SEPARATOR);
    if (at < 0) throw new Error('The step "' + step + '" needs a value after " = ". ' + SETUP_USAGE);
    return { verb, target: rest.slice(0, at).trim(), value: rest.slice(at + VALUE_SEPARATOR.length), text: step };
  });
}

export async function runSetup(page, steps) {
  for (const step of steps) {
    try {
      await VERBS[step.verb](page, step.target, step.value);
    } catch (error) {
      throw new Error('The step "' + step.text + '" failed: ' + error.message.split('\n')[0]);
    }
    await page.waitForTimeout(SETTLE_MS);
  }
}
