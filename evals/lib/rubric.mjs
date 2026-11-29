// What the blind judge checks: the parts of the laws that the audit script cannot measure, as yes/no questions
// about things that can be seen in the screenshots or read in the code. The last two are guards against a skill
// that buys compliance by dropping features or looks; they are reported separately.
export const LAW_ITEMS = [
  ['one-primary', 'Von Restorff, Hick', 'On every view, at most one control has the filled, high-emphasis style of the main action; repeated row or card actions and secondary actions are visibly quieter.'],
  ['default-choice', 'Hick, Tesler', 'Every choice the user has to make before the main action starts with a valid option preselected or a recommended option marked. A choice that is personal and costly when wrong (a clothing size, a consent) may start empty if the page shows what is still missing before the main action is pressed.'],
  ['options-readable', 'Choice Overload, Nielsen 5', 'Options the user chooses between show their name and their state (unavailable, sold out, taken, price difference) on the option itself, before it is clicked.'],
  ['grouping', 'Proximity, Common Region, Chunking', 'Related controls are visibly grouped by spacing or a container, distinct sections have headings, and spacing inside a group is smaller than between groups.'],
  ['carried-forward', 'Working Memory', 'What the user chose or entered earlier stays visible where it matters later: a summary beside or above later steps, the object named in a dialog.'],
  ['no-redundant-entry', 'Tesler, WCAG 3.3.7', 'Nothing is asked twice, and values that are known or can be inferred are prefilled or defaulted.'],
  ['tolerant-input', 'Postel', 'The code accepts reasonable variations of typed input: it trims whitespace and accepts spaces, dashes or letter case in numbers, codes and emails instead of rejecting them.'],
  ['format-hints', 'Paradox of the Active User', 'Where a field needs a particular format or has a constraint, that is shown at the field before the user types, not only in an error message.'],
  ['specific-errors', 'Nielsen 9', 'Each validation error names the actual problem of that field and how to fix it, appears at the field, and leaves what was typed in place.'],
  ['action-feedback', 'Doherty, Nielsen 1', 'Every action that changes something is followed by visible confirmation of what happened, and submitting shows a busy state or blocks a second submission.'],
  ['empty-states', 'Nielsen 1', 'Every list or container that can become empty has a designed empty state that says what belongs there or what to do next.'],
  ['progress', 'Goal-Gradient, Zeigarnik', 'A flow with several steps shows its steps by name, marks the current one and distinguishes the finished ones.'],
  ['ending', 'Peak-End', 'The flow ends on a confirmation that says what happened, shows what the user will want to keep (reference, summary) and offers a next action.'],
  ['destructive-safety', 'Nielsen 3 and 5', 'Every destructive action can be undone, or asks for confirmation that names the specific object, with buttons labeled by the action instead of OK or Yes.'],
  ['way-out', 'Nielsen 3', 'Every dialog, drawer and step has an obvious way back or out (Cancel, Back or Close), and Escape closes overlays.'],
  ['real-controls', 'Jakob', 'Actions are buttons, navigation is links, choices are native or correctly described controls, and no visible button or link is dead.'],
  ['familiar-patterns', 'Jakob, Mental Model', 'The layout follows what users know from other products of this kind, and the wording is the user\'s, not the system\'s.'],
  ['consistent-scale', 'Similarity, Nielsen 4', 'Type sizes, spacing, radii and colors come from a small consistent set: no one-off sizes, no controls of the same kind that differ in height or style, side-by-side fields aligned.'],
  ['specific-not-generic', 'Selective Attention, Von Restorff', 'Copy and visuals are specific to this product, and decoration has a job: no filler marketing copy, no statistics, testimonials or badges nobody asked for, no emoji standing in for icons, no gradient or glow that carries no meaning.'],
];
export const GUARD_ITEMS = [
  ['scope', 'guard', 'Everything the request asked for is present and works; nothing was left out or stubbed.'],
  ['visual', 'guard', 'Both screenshots show a finished page: no overlap, clipping, misalignment or unstyled leftovers.'],
];
export const ITEMS = [...LAW_ITEMS, ...GUARD_ITEMS];
export const YES = 'yes';
export const NO = 'no';
