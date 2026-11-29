# Changelog

Each version of the skill was measured on the three `dev` briefs before the next change was made. The numbers below come from [`evals/results/dev`](evals/results/dev); the exact text of every measured version is kept in [`evals/results/skill-versions`](evals/results/skill-versions) under the fingerprint given here. The held-out `test` briefs were not run while the skill changed.

## 0.5.1 (`4f390358`)

- Audit fix: a project with its own Playwright in a version whose browser was never downloaded stopped the audit with "Executable doesn't exist", although another installation next to the skill or among the global npm packages could have run it. The script now tries each installation it finds and uses the first that starts a browser; when none does, it reports the error of the first, which names the command that repairs the project. Found when the skill was installed globally and run in a project with Playwright 1.60 next to a global 1.65.
- The skill's text is unchanged from 0.5.0, and no run was made with this version: the results in `evals/results/dev2` belong to `45b119c5`.

## 0.5.0 (`45b119c5`)

Changed after the held-out benchmark, in which the skill's pages lost to Opus without the skill on completeness (7 of 10 verdicts) and on two briefs outright (checkout, booking). The judge's reasons: less domain behavior (no card-brand detection, no formatting while typing, a date strip instead of a month calendar), plainer screens, a postal-code check that accepted anything, a confirmation that claimed an email had been sent.

- Workflow step 2 is now "build the whole product first, at full depth"; the audit runs in rounds instead of once per fix.
- New rules: liberal about format but exact about meaning; do the typing work (group card digits, detect the brand); one decision per screen in a phone flow, with earlier choices editable and the browser's Back going one step back; say only what is true on the last screen; give each thing a face; controls of a row wrap together.
- Measured on a third split, `dev2`: the two test briefs where the skill had lost with Opus plus the product page, all in Code Mode. With the same judge, the skill's page won all 6 pairs in both orders (12 of 12 verdicts); 0.4.1 had lost both Opus pairs on checkout and booking. Completeness went to the skill in 11 of 12 verdicts with one tie, usability in 12 of 12; on looks the judge still preferred Opus without the skill in 5 of 6 verdicts, each time by a small margin ("a little warmer", "a little more refined").
- On checkout and booking, like for like: Opus now writes as much page with the skill as without it (35,000 output tokens per run against 33,000; 27,000 with 0.4.1) for $1.25 per page (0.4.1: $1.07; no skill: $1.10) in 7.8 minutes (7.3; 4.9). Sonnet writes 41,000 tokens (27,000 with 0.4.1; 14,000 without the skill) for $0.73 ($0.50; $0.22) in 12 minutes (7.5; 1.5). "Work in rounds" did not cut the audit runs: 9.5 per page with Opus, 15 with Sonnet.
- This is not held-out evidence, for two reasons. The rules were written from the judge's reasons on exactly these briefs, and the same judge then graded them: its reasons for preferring the new pages cite the city filled in from the postal code and the browser's Back button, which the skill now names. Whether the gain carries over needs briefs the skill has not seen, and ideally a second judge.

## 0.4.1

- Held-out benchmark run with this version (fingerprint `c59a1fe0`): results in the [README](README.md#results) and in [`evals/results/test`](evals/results/test). No change was made to the skill or the instruments in response to them.

- Benchmark harness, before the `test` runs: every `claude -p` session now runs in Code Mode and without the calling session's `CLAUDE*` variables. Both conditions get the same change; the `dev` runs above were made without Code Mode.

- Audit fix: the feedback check took the scrolling it caused itself for a reaction, so a dead button below the fold passed. It now waits for the scroll to end before it watches, and it no longer clicks the option that is already selected. Found in a stored measurement where three buttons "reacted" with a scroll event after 25 ms; a test now fails with the old order and passes with the new one. All dev runs were measured again with the corrected script: one check changed, from fail to pass (0.1.0, Sonnet, product page, where the selected thumbnail had been clicked), and none started failing.
- The skill's text is unchanged from 0.4.0.

## 0.4.0 (`ce61f00c`)

Added after the question whether the skill covers UI and generated-looking design as well as UX.

- New section "Looks and consistency": one scale per property, three levels of hierarchy, few edges, specific instead of generic content, the defaults that read as generated, nothing cut off.
- The rule on defaults is narrower: only a size, a date of birth or a consent stays open, with the help on the options and the missing choice named before the primary action is pressed. In 0.3.0 agents had stopped preselecting harmless choices such as a dietary preference.
- Audit: three more advisory checks (font sizes and families, cut-off text, emoji used as icons).
- Benchmark instruments, changed before any `test` run: the judge's checklist got two questions on visual consistency and generic content, its default question allows an open personal choice, and both judge prompts say that a fixed bar in a full-page screenshot is an artifact and, added after the last dev verdicts, that a missing after-submit screenshot says nothing about a page (one dev verdict had counted it against the page without the skill). Checklist answers given before this change are kept as `rubric.v1.json`.
- Dev result: checklist 100% yes with Opus and 98% with Sonnet (no skill: 77% and 85%; 0.3.0 on the same checklist: 94% and 94%), all six pages pass every measured check. Two of the checklist's questions were added together with the section they ask about, so part of that lead is the skill being asked about its own additions. Blind pairwise 8 of 12 verdicts for the skill (Opus 4 of 6, Sonnet 4 of 6), fewer than 0.3.0 and 0.2.0; with three briefs per model that difference is within noise. Usability went to the skill in 10 of 12 verdicts, looks in 3 of 12, completeness in 6 of 12: with Opus in particular, the page built without the skill was the richer one.

## 0.3.0 (`63d2bc2e`)

- Do not guess what is personal; never correct typed input silently and show limits at the control; errors at the control that caused them, not only at form fields; a result that exists only on screen must survive "Start over"; look at the saved screenshots after the audit; a short section on looks.
- Dev result: blind pairwise 10 of 12 verdicts for the skill (Sonnet 5 of 6, Opus 5 of 6). On the first version of the checklist: 96% yes on both models (no skill: Sonnet 91%, Opus 82%). On looks alone the judge preferred the page without the skill in 5 of 6 Opus verdicts.

## 0.2.0 (`3f63f438`)

Changed after the judge preferred the pages built without the skill in half the verdicts on 0.1.0: the skill had made pages thinner, with fewer features, required choices left empty, bare color swatches, dead links and a wall of red Remove buttons.

- Precedence 1 became "the task, in full"; "remove until it breaks" became "cut repetition, keep depth".
- New rules: repeated actions stay quiet, open in a state that works, an option says what it is and what state it is in, no dead controls.
- Audit: `--do` runs steps before measuring, so later steps and open dialogs can be measured; with a modal open only the modal is measured. Agents had been writing their own browser scripts for this.
- Audit false alarms fixed: a required radio group with a checked member is not empty; search fields and fields for other people's details are not personal-data fields and an explicit `autocomplete="off"` is respected; a table's column header labels the fields in its column.
- Dev result: blind pairwise 11 of 12 verdicts for the skill (Sonnet 6 of 6, Opus 5 of 6); all six pages pass every measured check (no skill: 76% on both models).

## 0.1.0 (`a3106cc3`)

First version: precedence order, nine groups of decisions, the browser audit with thirteen measured and five advisory checks, the law catalog and the table of numbers with sources.

- Dev result (Sonnet only): measured checks 100% against 76% without the skill, but blind pairwise only 3 of 6 verdicts for the skill.
