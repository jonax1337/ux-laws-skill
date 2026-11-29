// Turns raw measurements into checks. Every threshold names the source it was read from.

export const THRESHOLDS = {
  targetMinPx: 24, // WCAG 2.2 SC 2.5.8 Target Size (Minimum), AA
  targetTouchPx: 44, // WCAG 2.2 SC 2.5.5 Target Size (Enhanced), AAA; Apple HIG 44x44 pt (Android: 48x48 dp)
  textContrast: 4.5, // WCAG 2.2 SC 1.4.3 Contrast (Minimum), AA
  largeTextContrast: 3, // same criterion, large-scale text
  largeTextPx: 24, // 18 pt
  largeBoldTextPx: 18.66, // 14 pt bold
  linkContrastToText: 3, // WCAG technique G183 for links told apart by color
  feedbackMs: 400, // Doherty threshold
  // Advisory only: no source gives a hard limit, these mark where a second look is worth it.
  primaryActionsPerScreen: 1, // Von Restorff: one element stands out only while the others do not
  ungroupedChoices: 7, // upper end of the 4-7 chunks working memory holds
  fontSizes: 8, // a type scale has about six steps; more reads as values picked one by one
  fontFamilies: 3, // text, display and monospace
};

export const MEASURED = 'measured';
export const ADVISORY = 'advisory';
export const PASS = 'pass';
export const FAIL = 'fail';
export const NOT_APPLICABLE = 'n/a';

const TOGGLE_TYPES = new Set(['checkbox', 'radio']);
const UNNAMED_THINGS = /company|project|user|file|team|task|list|plan|product|item|event|business|firma|projekt|benutzer/;
// Fields about somebody else, or for finding things: the browser must not offer the user's own details there.
const NOT_THE_USERS_OWN_DATA = /search|filter|find|invite|recipient|colleague|friend|member|guest|suche|einlad|empfänger/;
const AUTOCOMPLETE_OFF = 'off';

// First match wins, so the specific kinds come before the general ones.
const FIELD_KINDS = [
  { kind: 'email', match: /e-?mail/, type: 'email', autocomplete: ['email', 'username'] },
  { kind: 'phone', match: /phone|\btel\b|mobile|telefon|handy/, type: 'tel', autocomplete: ['tel', 'tel-national'] },
  { kind: 'password', match: /password|passwort|kennwort/, type: 'password', autocomplete: ['current-password', 'new-password'] },
  { kind: 'name on card', match: /name on card|card.?holder|karteninhaber/, autocomplete: ['cc-name'] },
  { kind: 'card number', match: /card.?(number|no)|cc.?num|kartennummer/, autocomplete: ['cc-number'] },
  { kind: 'card expiry', match: /expir|exp.?date|ablauf|gültig bis/, autocomplete: ['cc-exp', 'cc-exp-month', 'cc-exp-year'] },
  { kind: 'card security code', match: /\bcvc\b|\bcvv\b|security code|prüfziffer/, autocomplete: ['cc-csc'] },
  { kind: 'postal code', match: /\bzip\b|postal|postcode|\bplz\b/, autocomplete: ['postal-code'] },
  { kind: 'given name', match: /first.?name|given.?name|vorname/, autocomplete: ['given-name'] },
  { kind: 'family name', match: /last.?name|family.?name|surname|nachname/, autocomplete: ['family-name'] },
  { kind: 'full name', match: /full.?name|your name|^name\b|\bname$/, unless: UNNAMED_THINGS, autocomplete: ['name'] },
  { kind: 'street address', match: /street|address|stra(ss|ß)e|anschrift/, autocomplete: ['street-address', 'address-line1', 'address-line2'] },
  { kind: 'city', match: /\bcity\b|\btown\b|\bort\b|\bstadt\b/, autocomplete: ['address-level2'] },
  { kind: 'country', match: /country|\bland\b/, autocomplete: ['country', 'country-name'] },
];

const CHECKS = [
  {
    id: 'target-size', level: MEASURED, laws: ["Fitts's Law"], source: 'WCAG 2.2 SC 2.5.8',
    title: 'Every target is at least 24x24 px or keeps a 24 px clearance',
    run: raw => listCheck(perViewport(raw, crampedTargets), found => found.length + ' cramped targets'),
  },
  {
    id: 'touch-target-size', level: MEASURED, laws: ["Fitts's Law"], source: 'WCAG 2.2 SC 2.5.5, Apple HIG',
    title: 'On a phone, every target outside running text is at least 44x44 px',
    run: raw => {
      const targets = raw.viewports.mobile.targets.filter(target => !target.inline);
      const small = targets.filter(target => !target.hitAtLeast[THRESHOLDS.targetTouchPx]);
      if (!targets.length) return notApplicable('no targets');
      return verdict(small.length === 0, (targets.length - small.length) + ' of ' + targets.length + ' large enough', small.map(sized));
    },
  },
  {
    id: 'text-contrast', level: MEASURED, laws: ['Von Restorff Effect'], source: 'WCAG 2.2 SC 1.4.3',
    title: 'Text has 4.5:1 contrast against its background (3:1 for large text)',
    run: raw => listCheck(perViewport(raw, faintText), found => found.length + ' faint text elements'),
  },
  {
    id: 'mobile-reflow', level: MEASURED, laws: ["Postel's Law"], source: 'WCAG 2.2 SC 1.4.10',
    title: 'At 320 px wide the page fits without sideways scrolling',
    run: raw => {
      if (!raw.viewports.mobile.hasViewportMeta) return verdict(false, 'no viewport meta tag', ['<head>: add <meta name="viewport" content="width=device-width, initial-scale=1">']);
      const overflowPx = raw.reflow.scrollWidthPx - raw.reflow.widthPx;
      return verdict(overflowPx <= 1, overflowPx <= 1 ? 'fits' : overflowPx + ' px wider than the screen', raw.reflow.overflowing);
    },
  },
  {
    id: 'visible-labels', level: MEASURED, laws: ['Working Memory', 'Cognitive Load'], source: 'NN/g placeholders, WCAG 2.2 SC 3.3.2',
    title: 'Every field has a label that stays visible while typing',
    run: raw => {
      const fields = raw.viewports.desktop.fields;
      const unlabeled = fields.filter(field => !field.hasVisibleLabel && !isNamedSearch(field));
      if (!fields.length) return notApplicable('no fields');
      const reason = field => field.desc + (field.placeholder ? ': placeholder is the only label' : ': no visible label');
      return verdict(unlabeled.length === 0, (fields.length - unlabeled.length) + ' of ' + fields.length + ' labeled', unlabeled.map(reason));
    },
  },
  {
    id: 'label-proximity', level: MEASURED, laws: ['Law of Proximity'], source: 'lawsofux.com/law-of-proximity',
    title: 'A label sits closer to its own field than to any other field',
    run: raw => listCheck(perViewport(raw, strayLabels), found => found.length + ' labels nearer to another field', 'no labeled fields',
      raw.viewports.desktop.fields.some(field => field.labelBox && field.box)),
  },
  {
    id: 'input-assist', level: MEASURED, laws: ["Postel's Law", "Parkinson's Law", "Tesler's Law"], source: 'lawsofux.com/parkinsons-law, WCAG 2.2 SC 1.3.5',
    title: 'Personal-data fields carry the right type and autocomplete, so the browser can fill them',
    run: raw => {
      const known = raw.viewports.desktop.fields.map(field => ({ field, kind: kindOf(field) })).filter(entry => entry.kind);
      const problems = known.flatMap(assistProblems);
      if (!known.length) return notApplicable('no personal-data fields');
      return verdict(problems.length === 0, known.length + ' fields checked', problems);
    },
  },
  {
    id: 'focus-visible', level: MEASURED, laws: ['Visibility of system status (Nielsen 1)'], source: 'WCAG 2.2 SC 2.4.7',
    title: 'Keyboard focus is visible on every stop',
    run: raw => {
      const hidden = raw.focus.filter(stop => !stop.changed);
      if (!raw.focus.length) return notApplicable('nothing focusable');
      return verdict(hidden.length === 0, (raw.focus.length - hidden.length) + ' of ' + raw.focus.length + ' stops show focus', hidden.map(stop => stop.desc));
    },
  },
  {
    id: 'keyboard-reachable', level: MEASURED, laws: ["Jakob's Law"], source: 'WCAG 2.2 SC 2.1.1',
    title: 'Everything clickable is a real control that the keyboard can reach, in page order',
    run: raw => {
      const { pointerOnly, positiveTabindex } = raw.viewports.desktop;
      const problems = [...pointerOnly.map(desc => desc + ': looks clickable but is not focusable')];
      if (positiveTabindex) problems.push(positiveTabindex + ' elements force their own tab order with a positive tabindex');
      return verdict(problems.length === 0, problems.length + ' problems', problems);
    },
  },
  {
    id: 'link-distinguishable', level: MEASURED, laws: ['Law of Similarity'], source: 'lawsofux.com/law-of-similarity, WCAG 2.2 SC 1.4.1',
    title: 'Links in running text look different from the text around them',
    run: raw => {
      const links = raw.viewports.desktop.inlineLinks;
      const hidden = links.filter(link => !link.underlined && link.weightDelta < 200 && link.contrastToText < THRESHOLDS.linkContrastToText);
      if (!links.length) return notApplicable('no links in running text');
      return verdict(hidden.length === 0, (links.length - hidden.length) + ' of ' + links.length + ' distinguishable', hidden.map(link => link.desc));
    },
  },
  {
    id: 'feedback-time', level: MEASURED, laws: ['Doherty Threshold'], source: 'lawsofux.com/doherty-threshold',
    title: 'Every button shows a visible reaction within 400 ms of the click',
    run: raw => {
      const slow = raw.feedback.filter(button => !button.reacted || button.ms > THRESHOLDS.feedbackMs);
      if (!raw.feedback.length) return notApplicable('no buttons');
      const reason = button => button.desc + (button.reacted ? ': first reaction after ' + Math.round(button.ms) + ' ms' : ': no visible reaction in the first half second');
      return verdict(slow.length === 0, (raw.feedback.length - slow.length) + ' of ' + raw.feedback.length + ' buttons react in time', slow.map(reason));
    },
  },
  {
    id: 'error-messages', level: MEASURED, laws: ['Help users recover from errors (Nielsen 9)', "Postel's Law"], source: 'NN/g error guidelines, WCAG 2.2 SC 3.3.1',
    title: 'Submitting an empty form shows a message at each required field',
    run: raw => {
      const probed = raw.forms.filter(form => !form.skipped);
      if (!probed.length) return notApplicable(raw.forms[0]?.skipped ?? 'no form with required fields');
      const required = sum(probed, form => form.required);
      const withMessage = sum(probed, form => form.withMessage);
      const problems = probed.flatMap(form => [
        ...form.withoutMessage.map(desc => desc + ': no message next to the field'),
        ...(form.nativeOnly ? [form.desc + ': only the browser bubble, which names one field at a time and disappears'] : []),
      ]);
      return verdict(withMessage === required, withMessage + ' of ' + required + ' required fields explain themselves', problems);
    },
  },
  {
    id: 'destructive-guard', level: MEASURED, laws: ['Error prevention (Nielsen 5)', 'User control and freedom (Nielsen 3)'], source: 'NN/g confirmation dialogs',
    title: 'A destructive action asks first or offers undo',
    run: raw => {
      const unguarded = raw.destructive.filter(button => !button.guarded);
      if (!raw.destructive.length) return notApplicable('no destructive buttons visible');
      return verdict(unguarded.length === 0, (raw.destructive.length - unguarded.length) + ' of ' + raw.destructive.length + ' guarded', unguarded.map(button => button.desc));
    },
  },
  {
    id: 'primary-emphasis', level: ADVISORY, laws: ['Von Restorff Effect', "Hick's Law"], source: 'lawsofux.com/von-restorff-effect',
    title: 'One filled, high-emphasis action per screen',
    run: raw => {
      const perScreen = Math.max(...Object.values(raw.viewports).map(filledActionsOnBusiestScreen));
      return verdict(perScreen <= THRESHOLDS.primaryActionsPerScreen, 'up to ' + perScreen + ' filled actions on one screen', []);
    },
  },
  {
    id: 'navigation-choices', level: ADVISORY, laws: ["Hick's Law", 'Choice Overload'], source: 'lawsofux.com/hicks-law',
    title: 'Navigation offers a short list of choices or groups them',
    run: raw => {
      const navs = raw.viewports.desktop.navigation;
      const largest = Math.max(0, ...navs.map(nav => nav.choices));
      if (!navs.length) return notApplicable('no navigation');
      return verdict(largest <= THRESHOLDS.ungroupedChoices, 'largest navigation has ' + largest + ' choices', []);
    },
  },
  {
    id: 'field-chunking', level: ADVISORY, laws: ['Chunking', "Miller's Law"], source: 'lawsofux.com/chunking',
    title: 'Long forms are split into labeled groups',
    run: raw => {
      const fields = raw.viewports.desktop.fields.filter(field => !TOGGLE_TYPES.has(field.type));
      const sizes = Object.values(countBy(fields, field => field.group));
      const largest = Math.max(0, ...sizes);
      if (!fields.length) return notApplicable('no fields');
      return verdict(largest <= THRESHOLDS.ungroupedChoices, 'largest group has ' + largest + ' fields', []);
    },
  },
  {
    id: 'heading-structure', level: ADVISORY, laws: ['Chunking', 'Law of Prägnanz'], source: 'lawsofux.com/chunking',
    title: 'One h1 and no skipped heading levels',
    run: raw => {
      const levels = raw.viewports.desktop.headings;
      const skips = levels.filter((level, index) => index > 0 && level > levels[index - 1] + 1).length;
      const h1s = levels.filter(level => level === 1).length;
      return verdict(h1s === 1 && skips === 0, h1s + ' h1, ' + skips + ' skipped levels', []);
    },
  },
  {
    id: 'type-scale', level: ADVISORY, laws: ['Law of Similarity', 'Consistency and standards (Nielsen 4)'], source: 'lawsofux.com/law-of-similarity',
    title: 'Text uses a small set of sizes and families',
    run: raw => {
      const sizes = unionOf(raw, data => data.typography.sizes);
      const families = unionOf(raw, data => data.typography.families);
      const ok = sizes.length <= THRESHOLDS.fontSizes && families.length <= THRESHOLDS.fontFamilies;
      return verdict(ok, sizes.length + ' font sizes, ' + families.length + ' families', [
        'sizes in px: ' + sizes.join(', '), 'families: ' + families.join(', '),
      ]);
    },
  },
  {
    id: 'clipped-text', level: ADVISORY, laws: ['Law of Prägnanz', 'Aesthetic-Usability Effect'], source: 'WCAG 2.2 SC 1.4.10',
    title: 'No text or placeholder is cut off',
    run: raw => listCheck(perViewport(raw, data => data.typography.clipped), found => found.length + ' cut-off texts'),
  },
  {
    id: 'emoji-icons', level: ADVISORY, laws: ['Selective Attention', "Jakob's Law"], source: 'lawsofux.com/selective-attention',
    title: 'Buttons, links and headings use real icons or words, not emoji',
    run: raw => listCheck(perViewport(raw, data => data.typography.emojiIcons), found => found.length + ' emoji used as icons'),
  },
  {
    id: 'reduced-motion', level: ADVISORY, laws: ['Von Restorff Effect'], source: 'WCAG 2.2 SC 2.3.3',
    title: 'Looping animation stops when the user asks for reduced motion',
    run: raw => {
      const looping = raw.reducedMotion.filter(animation => animation.infinite);
      return verdict(looping.length === 0, looping.length + ' animations keep looping', looping.map(animation => animation.desc));
    },
  },
];

/** All checks for one page: id, title, laws, source, level, status, value and the offending elements. */
export function evaluate(raw) {
  return CHECKS.map(({ run, ...meta }) => ({ ...meta, ...run(raw) }));
}

export function summarize(checks) {
  const measured = checks.filter(check => check.level === MEASURED && check.status !== NOT_APPLICABLE);
  const passed = measured.filter(check => check.status === PASS).length;
  return { passed, applicable: measured.length, failed: measured.length - passed };
}

function verdict(ok, value, offenders) {
  return { status: ok ? PASS : FAIL, value, offenders: ok ? [] : offenders };
}

function notApplicable(reason) {
  return { status: NOT_APPLICABLE, value: reason, offenders: [] };
}

function listCheck(offenders, describeCount, emptyReason = '', applicable = true) {
  if (!applicable) return notApplicable(emptyReason);
  return verdict(offenders.length === 0, describeCount(offenders), offenders);
}

/** Runs a finder on each viewport and names the viewport in every hit; the same hit in both is listed once. */
function perViewport(raw, find) {
  const hits = new Map();
  for (const [name, data] of Object.entries(raw.viewports)) {
    for (const hit of find(data)) hits.set(hit, [...(hits.get(hit) ?? []), name]);
  }
  return [...hits].map(([hit, names]) => hit + ' [' + names.join(', ') + ']');
}

function unionOf(raw, pick) {
  return [...new Set(Object.values(raw.viewports).flatMap(pick))].sort((a, b) => (a > b ? 1 : a < b ? -1 : 0));
}

function sized(target) {
  return target.desc + ': ' + Math.round(target.w) + 'x' + Math.round(target.h) + ' px';
}

function crampedTargets({ targets }) {
  const min = THRESHOLDS.targetMinPx;
  const isSmall = target => !target.inline && !target.hitAtLeast[min];
  const center = target => ({ x: target.x + target.w / 2, y: target.y + target.h / 2 });
  const tooClose = (small, other) => {
    const c = center(small);
    if (isSmall(other)) return Math.hypot(c.x - center(other).x, c.y - center(other).y) < min;
    const dx = Math.max(other.x - c.x, 0, c.x - (other.x + other.w));
    const dy = Math.max(other.y - c.y, 0, c.y - (other.y + other.h));
    return Math.hypot(dx, dy) < min / 2;
  };
  return targets
    .filter(target => isSmall(target))
    .filter(small => targets.some(other => other.index !== small.index && !small.related.includes(other.index) && tooClose(small, other)))
    .map(sized);
}

function faintText({ text }) {
  const needed = sample => {
    const large = sample.sizePx >= THRESHOLDS.largeTextPx || (sample.bold && sample.sizePx >= THRESHOLDS.largeBoldTextPx);
    return large ? THRESHOLDS.largeTextContrast : THRESHOLDS.textContrast;
  };
  return text.samples
    .filter(sample => sample.ratio < needed(sample) - 0.01)
    .map(sample => sample.desc + ': ' + sample.ratio.toFixed(2) + ':1, needs ' + needed(sample) + ':1');
}

function strayLabels({ fields }) {
  const boxes = fields.filter(field => field.box);
  return boxes
    .filter(field => field.labelBox && !TOGGLE_TYPES.has(field.type))
    .filter(field => {
      const others = boxes.filter(other => other !== field).map(other => gap(field.labelBox, other.box));
      return others.length > 0 && gap(field.labelBox, field.box) >= Math.min(...others);
    })
    .map(field => field.desc);
}

function gap(a, b) {
  const dx = Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w), 0);
  const dy = Math.max(a.y - (b.y + b.h), b.y - (a.y + a.h), 0);
  return Math.hypot(dx, dy);
}

function isNamedSearch(field) {
  return field.hasAccessibleName && (field.type === 'search' || /search|suche/.test(field.hints));
}

function kindOf(field) {
  if (TOGGLE_TYPES.has(field.type) || field.type === 'search' || NOT_THE_USERS_OWN_DATA.test(field.hints)) return null;
  return FIELD_KINDS.find(kind => kind.match.test(field.hints) && !(kind.unless && kind.unless.test(field.hints))) ?? null;
}

function assistProblems({ field, kind }) {
  const problems = [];
  const tokens = field.autocomplete.toLowerCase().split(/\s+/);
  // An explicit "off" is the author's decision that this field is not to be filled; a missing attribute is an omission.
  if (!tokens.includes(AUTOCOMPLETE_OFF) && !kind.autocomplete.some(token => tokens.includes(token))) {
    problems.push(field.desc + ': ' + kind.kind + ' needs autocomplete="' + kind.autocomplete[0] + '"');
  }
  if (kind.type && field.tag === 'input' && field.type !== kind.type) {
    problems.push(field.desc + ': ' + kind.kind + ' needs type="' + kind.type + '"');
  }
  return problems;
}

function filledActionsOnBusiestScreen({ emphasis, viewport }) {
  const fitsScreenFrom = (top, action) => action.y >= top && action.y + action.h <= top + viewport.h;
  const screens = [0, ...emphasis.map(action => action.y)];
  return Math.max(0, ...screens.map(top => emphasis.filter(action => fitsScreenFrom(top, action)).length));
}

function countBy(items, keyOf) {
  const counts = {};
  for (const item of items) counts[keyOf(item)] = (counts[keyOf(item)] ?? 0) + 1;
  return counts;
}

function sum(items, valueOf) {
  return items.reduce((total, item) => total + valueOf(item), 0);
}
