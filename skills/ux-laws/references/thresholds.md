# Numbers and where they come from

Every number the skill and its audit use, with the page it was read from (November 2026). When a source and this file disagree, the source wins; fix this file.

## Sizes

| What | Number | Source |
|---|---|---|
| Minimum target size, or clearance around a smaller target | 24×24 CSS px | [WCAG 2.2 SC 2.5.8 Target Size (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Target size on touch layouts | 44×44 CSS px | [WCAG 2.2 SC 2.5.5 Target Size (Enhanced), AAA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html); [Apple HIG, Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility): 44×44 pt on iOS and iPadOS |
| Target size on Android | 48×48 dp, 8 dp apart | [Android accessibility help, touch target size](https://support.google.com/accessibility/android/answer/7101858) |
| Physical size of a touch target | 1 cm × 1 cm | [NN/g, Touch Targets on Touchscreens](https://www.nngroup.com/articles/touch-target-size/) |
| Width at which a page must fit without sideways scrolling | 320 CSS px | [WCAG 2.2 SC 1.4.10 Reflow, AA](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) |

Exceptions the audit applies, as WCAG states them: a link inside a sentence is sized by its line of text and is exempt; a small target passes when a 24 px circle around its center touches no other target.

## Contrast

| What | Number | Source |
|---|---|---|
| Text against its background | 4.5:1 | [WCAG 2.2 SC 1.4.3 Contrast (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Large text: 18 pt (24 px), or 14 pt (18.66 px) bold | 3:1 | same |
| Borders of controls, icons, focus indicators | 3:1 | [WCAG 2.2 SC 1.4.11 Non-text Contrast, AA](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| A link told apart from surrounding text by color only | 3:1 against the text, plus another cue on hover and focus | [WCAG technique G183](https://www.w3.org/WAI/WCAG22/Techniques/general/G183) |
| Focus indicator (AAA) | as large as a 2 px outline around the control, 3:1 between focused and unfocused | [WCAG 2.2 SC 2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) |

## Time

| What | Number | Source |
|---|---|---|
| Feedback after an action | within 400 ms | [Doherty Threshold](https://lawsofux.com/doherty-threshold/) |
| Feels instantaneous | 0.1 s | [NN/g, Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) |
| Flow of thought stays uninterrupted | 1 s | same |
| Limit of attention on the task; show percent-done and an estimate beyond it | 10 s | same |
| No indicator needed | under 1 s | [NN/g, Progress Indicators](https://www.nngroup.com/articles/progress-indicators/) |
| Spinner | 2–10 s | same |
| Skeleton screen | full-page loads under 10 s | [NN/g, Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) |

## Memory

| What | Number | Source |
|---|---|---|
| Chunks working memory holds | 4–7, fading after 20–30 s | [Working Memory](https://lawsofux.com/working-memory/) |
| "Seven plus or minus two" | not a design limit: "Don't use the 'magical number seven' to justify unnecessary design limitations" | [Miller's Law](https://lawsofux.com/millers-law/) |

The audit's advisory checks use 7 as the point where an ungrouped set of fields or navigation items deserves a second look. That is a prompt to chunk, not a cap.

## Rules of thumb without a source

These are conventions, not research results. Use the project's spacing scale when it has one.

- Label to its field: 4–8 px. Field to field: 16–24 px. Section to section: 32–48 px. What matters is the order, each clearly larger than the one before.
- At least 8 px between neighboring targets (the Android guideline, applied everywhere).
- A type scale of about six sizes; the audit's advisory check asks for a second look above eight sizes or three families.
- One primary, filled action per screen; a list or grid where every item has its own button is the usual exception.

## Fields the browser can fill

`autocomplete` lets the browser and the password manager fill a field ([WCAG 2.2 SC 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)); `type` and `inputmode` choose the phone keyboard. Prefix with `shipping` or `billing` when a page has both.

| Field | `type` / `inputmode` | `autocomplete` |
|---|---|---|
| Full name | `text` | `name` |
| First / last name | `text` | `given-name` / `family-name` |
| Email | `email` | `email` |
| Phone | `tel` | `tel` |
| Street | `text` | `street-address` or `address-line1` |
| Postal code | `text`, `inputmode="numeric"` where codes are digits | `postal-code` |
| City | `text` | `address-level2` |
| Country | `select` | `country` or `country-name` |
| Card number | `text`, `inputmode="numeric"` | `cc-number` |
| Name on card | `text` | `cc-name` |
| Expiry | `text`, `inputmode="numeric"` | `cc-exp` |
| Security code | `text`, `inputmode="numeric"` | `cc-csc` |
| Password, signing in / creating | `password` | `current-password` / `new-password` |
| One-time code | `text`, `inputmode="numeric"` | `one-time-code` |

## Forms and errors

- A placeholder is not a label: it disappears while typing and strains short-term memory. [NN/g, Placeholders in Form Fields Are Harmful](https://www.nngroup.com/articles/form-design-placeholders/)
- Error messages inline at the field, not only as a summary, not in tooltips, not by color alone, not before the user has finished typing. [NN/g, 10 Design Guidelines for Reporting Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
- Do not ask for the same information twice in one process. [WCAG 2.2 SC 3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
- Confirmation dialogs only for actions with serious consequences, specific about the action, with buttons that name it. [NN/g, Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/)
- An empty state says what belongs here and how to start. [NN/g, Designing Empty States](https://www.nngroup.com/articles/empty-state-interface-design/)
