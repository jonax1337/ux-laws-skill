// Runs inside the audited page and defines window.__uxAudit. No imports; everything it returns is plain JSON.
(() => {
  const TARGET_SELECTOR = [
    'a[href]', 'button', 'input:not([type=hidden])', 'select', 'textarea', 'summary',
    '[role=button]', '[role=link]', '[role=tab]', '[role=checkbox]', '[role=radio]', '[role=switch]',
    '[role=menuitem]', '[role=option]', '[tabindex]:not([tabindex="-1"])',
  ].join(',');
  const FIELD_SELECTOR =
    'input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea';
  const BUTTON_SELECTOR = 'button, [role=button], input[type=submit], input[type=button]';
  const GROUP_SELECTOR = 'fieldset, [role=group], [role=radiogroup], section, form';
  const TOGGLE_TYPES = new Set(['checkbox', 'radio']);
  const STATEFUL_BUTTON = '[aria-pressed], [aria-selected], [aria-current], [role=tab], [role=switch]';
  const SUBMIT_WORDS =
    /next|continue|submit|save|sign|create|pay|place|book|send|confirm|register|apply|weiter|senden|speichern|anmelden|registrieren|bestellen|kaufen|buchen/i;
  const MIN_SENTENCE_CHARS = 12;
  const OFFSCREEN_SIZE_PX = 2;
  const MAX_LABEL_CHARS = 40;
  // Characters that render as color emoji by default; text symbols such as ✓, ★ or → are not among them.
  const EMOJI = /\p{Emoji_Presentation}/u;
  const ICON_PLACES = 'button, a, h1, h2, h3, h4, h5, h6, label, summary, [role=button], [role=tab]';
  const FOCUS_STYLE_PROPS = [
    'boxShadow', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderBottomWidth', 'textDecorationLine', 'color',
  ];

  const pixel = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();

  /** Any CSS color (rgb, oklch, color-mix, named) as straight-alpha RGBA, by letting the browser paint it. */
  function rgba(cssColor) {
    if (!colorCache.has(cssColor)) {
      pixel.clearRect(0, 0, 1, 1);
      pixel.fillStyle = cssColor;
      pixel.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data;
      colorCache.set(cssColor, { r, g, b, a: a / 255 });
    }
    return colorCache.get(cssColor);
  }

  function over(top, bottom) {
    const mix = channel => top[channel] * top.a + bottom[channel] * (1 - top.a);
    return { r: mix('r'), g: mix('g'), b: mix('b'), a: 1 };
  }

  function luminance({ r, g, b }) {
    const linear = value => {
      const s = value / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  }

  function contrast(a, b) {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  }

  /** The solid color behind an element, or null when a gradient or image makes it unknowable from styles. */
  function backgroundOf(el) {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return null;
      const color = rgba(style.backgroundColor);
      if (color.a > 0) layers.push(color);
      if (color.a >= 0.999) break;
    }
    return layers.reduceRight((below, layer) => over(layer, below), { r: 255, g: 255, b: 255, a: 1 });
  }

  function opacityOf(el) {
    let opacity = 1;
    for (let node = el; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity);
    return opacity;
  }

  function isVisible(el) {
    const rect = el.getBoundingClientRect();
    if (rect.width < OFFSCREEN_SIZE_PX || rect.height < OFFSCREEN_SIZE_PX) return false;
    if (rect.right + scrollX < 0 || rect.bottom + scrollY < 0) return false;
    return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  }

  /** While a modal is open only its content can be used, so only that is measured. */
  function scopeRoot() {
    const modals = [...document.querySelectorAll('dialog:modal, [aria-modal="true"]')].filter(isVisible);
    return modals.at(-1) ?? document.body;
  }

  function isDisabled(el) {
    return Boolean(el.closest(':disabled, [aria-disabled=true]'));
  }

  function pageBox(rects) {
    const left = Math.min(...rects.map(r => r.left));
    const top = Math.min(...rects.map(r => r.top));
    const right = Math.max(...rects.map(r => r.right));
    const bottom = Math.max(...rects.map(r => r.bottom));
    return { x: left + scrollX, y: top + scrollY, w: right - left, h: bottom - top };
  }

  function boxOf(el) {
    return pageBox([el.getBoundingClientRect()]);
  }

  function nameOf(el) {
    const text = el.innerText || el.getAttribute('aria-label') || el.value || el.title || el.querySelector?.('img')?.alt || '';
    return text.replace(/\s+/g, ' ').trim();
  }

  function describe(el) {
    const id = el.id ? '#' + el.id : '';
    const cls = !id && el.classList.length ? '.' + el.classList[0] : '';
    const name = nameOf(el).slice(0, MAX_LABEL_CHARS);
    return el.tagName.toLowerCase() + id + cls + (name ? ' "' + name + '"' : '');
  }

  /** WCAG's inline exception: a link whose size is set by the line of text it sits in. */
  function isInlineInText(el) {
    if (el.tagName !== 'A' && el.getAttribute('role') !== 'link') return false;
    if (getComputedStyle(el).display !== 'inline') return false;
    let block = el.parentElement;
    while (block && getComputedStyle(block).display === 'inline') block = block.parentElement;
    if (!block) return false;
    const ownText = [...block.childNodes]
      .filter(node => node.nodeType === Node.TEXT_NODE)
      .map(node => node.textContent.trim())
      .join('');
    return ownText.length >= MIN_SENTENCE_CHARS;
  }

  /** A toggle is as large as the label that activates it; anything else is as large as itself and its children. */
  function targetBox(el) {
    const parts = [el, ...el.children];
    if (TOGGLE_TYPES.has(el.type)) parts.push(...(el.labels || []));
    const rects = parts.filter(isVisible).map(part => part.getBoundingClientRect());
    return rects.length ? pageBox(rects) : null;
  }

  /** True when a click this far from the center, in all four directions, still lands on the target. */
  function hitAreaReaches(el, half) {
    el.scrollIntoView({ block: 'center', inline: 'center' });
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const owners = new Set([el, ...(el.labels || [])]);
    const lands = (x, y) => {
      const hit = document.elementFromPoint(x, y);
      return Boolean(hit) && [...owners].some(owner => owner.contains(hit));
    };
    const reach = half - 1;
    return lands(cx - reach, cy) && lands(cx + reach, cy) && lands(cx, cy - reach) && lands(cx, cy + reach);
  }

  function collectTargets(sizes) {
    const targets = [];
    for (const el of scopeRoot().querySelectorAll(TARGET_SELECTOR)) {
      if (isDisabled(el)) continue;
      const box = targetBox(el);
      if (!box) continue;
      const hitAtLeast = {};
      for (const size of sizes) {
        hitAtLeast[size] = (box.w >= size && box.h >= size) || hitAreaReaches(el, size / 2);
      }
      targets.push({ el, desc: describe(el), ...box, inline: isInlineInText(el), hitAtLeast });
    }
    scrollTo(0, 0);
    const containsOther = (a, b) => a.el !== b.el && a.el.contains(b.el);
    return targets.map((target, index) => ({
      desc: target.desc, x: target.x, y: target.y, w: target.w, h: target.h, inline: target.inline,
      hitAtLeast: target.hitAtLeast,
      related: targets.flatMap((other, i) => (containsOther(target, other) || containsOther(other, target) ? [i] : [])),
      index,
    }));
  }

  function collectText() {
    const walker = document.createTreeWalker(scopeRoot(), NodeFilter.SHOW_TEXT);
    const seen = new Set();
    const samples = [];
    let unknownBackground = 0;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!node.textContent.trim() || seen.has(el)) continue;
      seen.add(el);
      if (el.closest('script, style, noscript, option') || !isVisible(el) || isDisabled(el)) continue;
      const background = backgroundOf(el);
      if (!background) {
        unknownBackground += 1;
        continue;
      }
      const style = getComputedStyle(el);
      const ink = rgba(style.color);
      const painted = over({ ...ink, a: ink.a * opacityOf(el) }, background);
      const sizePx = parseFloat(style.fontSize);
      samples.push({
        desc: describe(el),
        ratio: contrast(painted, background),
        sizePx,
        bold: Number(style.fontWeight) >= 700,
      });
    }
    return { samples, unknownBackground };
  }

  /** How the visible text is set: its sizes and families, where it is cut off, where an emoji stands in for an icon. */
  function collectTypography() {
    const walker = document.createTreeWalker(scopeRoot(), NodeFilter.SHOW_TEXT);
    const seen = new Set();
    const sizes = new Set();
    const families = new Set();
    const clipped = [];
    const emojiIcons = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!node.textContent.trim() || seen.has(el)) continue;
      seen.add(el);
      if (el.closest('script, style, noscript, option') || !isVisible(el)) continue;
      const style = getComputedStyle(el);
      sizes.add(Math.round(parseFloat(style.fontSize)));
      families.add(style.fontFamily.split(',')[0].trim().replace(/["']/g, '').toLowerCase());
      if (isCutOff(el, style)) clipped.push(describe(el));
      if (EMOJI.test(node.textContent) && el.closest(ICON_PLACES)) emojiIcons.push(describe(el));
    }
    for (const field of visibleFields(scopeRoot())) {
      if (field.placeholder && isVisible(field) && placeholderWidth(field) > field.clientWidth) {
        clipped.push(describe(field) + ': placeholder "' + field.placeholder + '"');
      }
    }
    return { sizes: [...sizes].sort((a, b) => a - b), families: [...families].sort(), clipped, emojiIcons };
  }

  function isCutOff(el, style) {
    const hidesOverflow = ['hidden', 'clip'].includes(style.overflowX);
    return hidesOverflow && el.scrollWidth > el.clientWidth + 1;
  }

  function placeholderWidth(field) {
    const style = getComputedStyle(field);
    pixel.font = style.font;
    return pixel.measureText(field.placeholder).width + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  }

  function visibleFields(scope) {
    return [...scope.querySelectorAll(FIELD_SELECTOR)].filter(field => {
      if (isDisabled(field)) return false;
      return isVisible(field) || [...(field.labels || [])].some(isVisible);
    });
  }

  /** The field's own label: a label element or whatever aria-labelledby points to. */
  function ownLabelOf(field) {
    const labelledBy = (field.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
    const candidates = [...(field.labels || []), ...labelledBy.map(id => document.getElementById(id))];
    return candidates.find(isReadable) || null;
  }

  function visibleLabelOf(field) {
    const header = columnHeaderOf(field);
    return ownLabelOf(field) || (isReadable(header) ? header : null);
  }

  function isReadable(label) {
    return Boolean(label) && isVisible(label) && Boolean(nameOf(label));
  }

  /** In a table, the header of the column is the visible label of the fields below it. */
  function columnHeaderOf(field) {
    const cell = field.closest('td');
    const headerRow = cell?.closest('table')?.querySelector('tr:has(th)');
    return headerRow?.cells[cell.cellIndex] ?? null;
  }

  function isRequired(field) {
    if (field.required || field.getAttribute('aria-required') === 'true') return true;
    const label = visibleLabelOf(field);
    return Boolean(label) && /\*|\brequired\b|pflicht/i.test(nameOf(label));
  }

  function collectFields() {
    const groups = [...document.querySelectorAll(GROUP_SELECTOR)];
    return visibleFields(scopeRoot()).map(field => {
      const label = visibleLabelOf(field);
      const ownLabel = ownLabelOf(field);
      return {
        desc: describe(field),
        tag: field.tagName.toLowerCase(),
        type: field.type || '',
        hints: [field.name, field.id, label ? nameOf(label) : field.getAttribute('aria-label') || field.placeholder]
          .filter(Boolean).join(' ').toLowerCase(),
        autocomplete: field.getAttribute('autocomplete') || '',
        inputmode: field.getAttribute('inputmode') || '',
        placeholder: field.placeholder || '',
        hasVisibleLabel: Boolean(label),
        hasAccessibleName: Boolean(label || field.getAttribute('aria-label') || field.title),
        box: isVisible(field) ? boxOf(field) : null,
        labelBox: ownLabel ? boxOf(ownLabel) : null,
        group: groups.indexOf(field.closest(GROUP_SELECTOR)),
      };
    });
  }

  function collectInlineLinks() {
    return [...scopeRoot().querySelectorAll('a[href]')].filter(link => isVisible(link) && isInlineInText(link)).map(link => {
      const style = getComputedStyle(link);
      const around = getComputedStyle(link.parentElement);
      return {
        desc: describe(link),
        underlined: style.textDecorationLine.includes('underline') || parseFloat(style.borderBottomWidth) > 0,
        weightDelta: Number(style.fontWeight) - Number(around.fontWeight),
        contrastToText: contrast(over(rgba(style.color), { r: 255, g: 255, b: 255, a: 1 }),
          over(rgba(around.color), { r: 255, g: 255, b: 255, a: 1 })),
      };
    });
  }

  function looksFilled(el) {
    const style = getComputedStyle(el);
    if (style.backgroundImage !== 'none') return true;
    const fill = rgba(style.backgroundColor);
    const surround = el.parentElement && backgroundOf(el.parentElement);
    return fill.a >= 0.5 && Boolean(surround) && contrast(over(fill, surround), surround) >= 3;
  }

  function collectEmphasis() {
    const buttonLike = [...scopeRoot().querySelectorAll(BUTTON_SELECTOR + ', a[href]')].filter(el => {
      if (!isVisible(el) || isDisabled(el) || el.matches(STATEFUL_BUTTON)) return false;
      return el.tagName !== 'A' || getComputedStyle(el).display !== 'inline';
    });
    return buttonLike.filter(looksFilled).map(el => ({ desc: describe(el), ...boxOf(el) }));
  }

  function collectNavigation() {
    return [...scopeRoot().querySelectorAll('nav, [role=navigation]')].filter(isVisible).map(nav => ({
      desc: describe(nav),
      choices: [...nav.querySelectorAll('a[href], button')].filter(isVisible).length,
    }));
  }

  function collectHeadings() {
    return [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(isVisible).map(h => Number(h.tagName[1]));
  }

  function pointerOnlyControls() {
    const reachable = TARGET_SELECTOR + ', label, [tabindex]';
    return [...scopeRoot().querySelectorAll('*')].filter(el => {
      if (getComputedStyle(el).cursor !== 'pointer' || !isVisible(el)) return false;
      if (el.closest(reachable) || el.querySelector(reachable)) return false;
      return getComputedStyle(el.parentElement).cursor !== 'pointer';
    }).map(describe);
  }

  function visibleButtons() {
    return [...scopeRoot().querySelectorAll(BUTTON_SELECTOR)].filter(el => isVisible(el) && !isDisabled(el));
  }

  /** The option that is already chosen: clicking it again rightly changes nothing. */
  function isActiveOption(el) {
    return el.matches('[aria-pressed=true], [aria-selected=true], [aria-checked=true], [aria-current]:not([aria-current=false])');
  }

  /** A button inside a dialog is the answer to a question, not an unguarded action. */
  function isInDialog(el) {
    return Boolean(el.closest('dialog, [role=dialog], [role=alertdialog]'));
  }

  function clickPoint(el) {
    el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function visibleTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.textContent.trim() && isVisible(node.parentElement)) nodes.push(node);
    }
    return nodes;
  }

  /** The largest ancestor that still holds only this field (or only this radio group). */
  function fieldContainer(field, scope) {
    const sameChoice = other => other === field || (field.name && other.name === field.name && TOGGLE_TYPES.has(field.type));
    let container = field;
    while (container.parentElement && container.parentElement !== scope
      && [...container.parentElement.querySelectorAll(FIELD_SELECTOR)].every(sameChoice)) {
      container = container.parentElement;
    }
    return container;
  }

  function isEmpty(field) {
    if (field.type === 'radio') return !radioGroupOf(field).some(radio => radio.checked);
    return field.type === 'checkbox' ? !field.checked : !field.value;
  }

  function radioGroupOf(radio) {
    const scope = radio.form || document;
    return [...scope.querySelectorAll('input[type=radio]')].filter(other => other.name === radio.name);
  }

  function findTrigger(scope) {
    const buttons = [...scope.querySelectorAll(BUTTON_SELECTOR)].filter(isVisible);
    return buttons.find(b => b.type === 'submit' && b.closest('form'))
      || buttons.findLast(b => SUBMIT_WORDS.test(nameOf(b)))
      || buttons.at(-1) || null;
  }

  const state = {
    textsBefore: new Set(), focusBaseline: new Map(), focusVisited: new Set(), reaction: null, scopes: [], required: [],
  };

  /** Everything a focus indicator can be drawn with. An outline counts only while it is actually painted. */
  function focusStyle(el) {
    const style = getComputedStyle(el);
    const painted = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
    const outline = painted ? [style.outlineStyle, style.outlineWidth, style.outlineColor, style.outlineOffset].join(' ') : 'none';
    return [outline, ...FOCUS_STYLE_PROPS.map(prop => style[prop])].join('|');
  }

  window.__uxAudit = {
    collect(targetSizes) {
      return {
        viewport: { w: innerWidth, h: innerHeight },
        page: { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight },
        hasViewportMeta: Boolean(document.querySelector('meta[name=viewport]')),
        targets: collectTargets(targetSizes),
        text: collectText(),
        typography: collectTypography(),
        fields: collectFields(),
        inlineLinks: collectInlineLinks(),
        emphasis: collectEmphasis(),
        navigation: collectNavigation(),
        headings: collectHeadings(),
        pointerOnly: pointerOnlyControls(),
        positiveTabindex: document.querySelectorAll('[tabindex]:not([tabindex="0"]):not([tabindex^="-"])').length,
      };
    },

    overflowingElements() {
      const limit = document.documentElement.clientWidth;
      return [...document.querySelectorAll('body *')]
        .filter(el => isVisible(el) && el.getBoundingClientRect().right > limit + 1)
        .slice(0, 5).map(describe);
    },

    snapshotFocusStyles() {
      for (const el of document.querySelectorAll('*')) state.focusBaseline.set(el, focusStyle(el));
    },

    focusState() {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const changed = [el, el.parentElement].some(node => state.focusBaseline.get(node) !== focusStyle(node));
      const revisited = state.focusVisited.has(el);
      state.focusVisited.add(el);
      return { desc: describe(el), changed, revisited };
    },

    listButtons() {
      return visibleButtons().map((el, index) => ({
        index, label: nameOf(el), desc: describe(el), inDialog: isInDialog(el), activeOption: isActiveOption(el),
      }));
    },

    buttonPoint(index) {
      return clickPoint(visibleButtons()[index]);
    },

    watchReactions() {
      const reaction = { clickAt: null, firstAt: null, kind: null };
      const mark = kind => {
        if (reaction.clickAt !== null && reaction.firstAt === null) {
          reaction.firstAt = performance.now();
          reaction.kind = kind;
        }
      };
      addEventListener('click', () => { reaction.clickAt ??= performance.now(); }, true);
      new MutationObserver(() => mark('dom'))
        .observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
      for (const type of ['invalid', 'focusin', 'scroll', 'toggle', 'input', 'change']) {
        addEventListener(type, () => mark(type), true);
      }
      state.reaction = reaction;
    },

    reaction() {
      const { clickAt, firstAt, kind } = state.reaction;
      return { clicked: clickAt !== null, ms: firstAt === null ? null : firstAt - clickAt, kind };
    },

    snapshotTexts() {
      state.textsBefore = new Set(visibleTextNodes().map(node => node.textContent.trim()));
    },

    newTexts() {
      return visibleTextNodes().map(node => node.textContent.trim()).filter(text => !state.textsBefore.has(text));
    },

    hasOpenDialog() {
      return [...document.querySelectorAll('dialog[open], [role=dialog], [role=alertdialog]')].some(isVisible);
    },

    formScopes() {
      const root = scopeRoot();
      const forms = [...root.querySelectorAll('form')].filter(form => visibleFields(form).length);
      state.scopes = forms.length || !visibleFields(root).length ? forms : [root];
      return state.scopes.map((scope, index) => {
        const trigger = findTrigger(scope);
        return {
          index,
          desc: describe(scope),
          requiredEmpty: visibleFields(scope).filter(field => isRequired(field) && isEmpty(field)).length,
          trigger: trigger ? { desc: describe(trigger), disabled: isDisabled(trigger), ...clickPoint(trigger) } : null,
        };
      });
    },

    armFormProbe(index) {
      state.required = visibleFields(state.scopes[index]).filter(field => isRequired(field) && isEmpty(field));
      this.snapshotTexts();
    },

    formProbeResult(index) {
      const scope = state.scopes[index];
      const fresh = visibleTextNodes().filter(node => !state.textsBefore.has(node.textContent.trim()));
      const describedBy = field => ['aria-describedby', 'aria-errormessage']
        .flatMap(attr => (field.getAttribute(attr) || '').split(/\s+/))
        .map(id => id && document.getElementById(id)).filter(Boolean);
      const hasMessage = field => {
        const places = [fieldContainer(field, scope), ...describedBy(field)];
        return fresh.some(node => places.some(place => place.contains(node)));
      };
      const withoutMessage = state.required.filter(field => !hasMessage(field));
      return {
        required: state.required.length,
        withMessage: state.required.length - withoutMessage.length,
        withoutMessage: withoutMessage.map(describe),
        markedInvalid: state.required.filter(field => field.getAttribute('aria-invalid') === 'true').length,
        focusOnInvalid: state.required.includes(document.activeElement),
        newTexts: fresh.length,
        nativeOnly: fresh.length === 0 && state.required.some(field => field.matches(':invalid')),
      };
    },

    runningAnimations() {
      return document.getAnimations()
        .filter(animation => animation.playState === 'running')
        .map(animation => ({
          desc: animation.effect?.target ? describe(animation.effect.target) : 'unknown',
          infinite: animation.effect?.getComputedTiming().iterations === Infinity,
          durationMs: Number(animation.effect?.getComputedTiming().duration) || 0,
        }));
    },
  };
})();
