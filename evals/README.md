# Evals

A benchmark that checks whether the skill makes a coding agent build interfaces that follow the laws of UX, and whether the result is also the page a reviewer would rather ship. Every run, measurement and verdict is stored under [`results/`](results); the numbers in the main README are computed from those files by [`report.mjs`](report.mjs).

## Conditions

| Name | What the agent gets |
|---|---|
| `none` | no skill |
| `ux-laws@<fingerprint>` | [`skills/ux-laws`](../skills/ux-laws) installed as a project skill in `.claude/skills`. Nothing in the prompt mentions it: the agent decides whether to load it. The fingerprint is a hash over the skill's files, and a copy of each measured version is kept in [`results/skill-versions/`](results/skill-versions) |

Both conditions get the same prompt, the same tools (Read, Grep, Glob, Edit, Write, Bash; the skill condition also has the Skill tool), the same model and effort, and the same environment, in which Playwright can be loaded. So only the skill decides whether the page gets measured with the audit. With skill discovery on, the skill condition also sees Claude Code's built-in skills (among them `design`); every run's `meta.json` lists what it loaded, and in all stored runs that was `ux-laws` only.

## Isolation

Each run is a fresh `claude -p` process in an empty git repository in a temp directory, with `--setting-sources project`, `--strict-mcp-config`, `--no-session-persistence` and `CLAUDE_CODE_DISABLE_CLAUDE_MDS=1`. The person's own settings, hooks, plugins, skills, MCP servers and `CLAUDE.md` stay out. Variables of a calling Claude Code session (`CLAUDE*`) are not passed on, so a run started from inside a session behaves like one started from a terminal. Stored transcripts have account events removed, machine paths replaced by `<workspace>`, `<repo>` and `<home>`, and the output of commands that looked at the machine outside the workspace (a listing of the global npm packages, for example) taken out; [`scrub.test.mjs`](scrub.test.mjs) pins that. The second rule is a list of known ways out of the workspace, not a proof, so the transcripts were also searched for such output before they were published.

**Code Mode.** The `test` runs and their judge calls use Claude Code's experimental Code Mode, in which the agent calls its tools from scripts run by one REPL tool. It is switched on with `--settings '{"env":{"CLAUDE_CODE_EXPERIMENTAL_CODE_MODE":"true"}}'`; the variable set only in the shell is refused. Each run's `meta.json` records the number of REPL calls counted in its debug log, and a builder run without any is discarded. The stream still lists the inner calls (Read, Write, Bash, Skill) under their own names, so "loaded the skill" and "ran the audit" are read the same way as before. The `dev` runs were made without Code Mode.

## Briefs

[`briefs.json`](briefs.json) holds eight requests of the kind a founder or product manager would type. Each asks for one screen or small flow as a single self-contained `index.html`. None mentions usability, accessibility or design quality: whether the agent thinks of those is what is measured.

| Split | Brief | Surface |
|---|---|---|
| dev | `event-signup` | conference registration with tickets, add-ons and a promo code |
| dev | `team-members` | member list with invitations, roles and removal |
| dev | `product-page` | product page with variants and a mini cart |
| test | `checkout` | four-step checkout |
| test | `pricing` | pricing page with plan choice and signup |
| test | `settings` | account settings including account deletion |
| test | `admin-table` | orders table with search, filters, row and bulk actions |
| test | `booking` | appointment booking on a phone |

A third split, `dev2`, was added after the benchmark: the `checkout` and `booking` briefs, on which the skill had lost with Opus, and `product-page`. Their no-skill and 0.4.1 runs are copies of the `test` runs; the results in `results/test` are untouched.

The `dev` briefs were written by the skill's author and were used to improve the skill and to find false alarms in the audit. The `test` briefs were written by a separate agent that never saw the skill; they were run once, after the skill and the instruments were frozen, and no change was made in response to their results.

## Three instruments

**1. The audit script** ([`skills/ux-laws/scripts/ux-audit.mjs`](../skills/ux-laws/scripts/ux-audit.mjs)) opens each page in headless Chromium at 1280×800 and at 390×844, clicks its buttons, tabs through it and submits its forms empty. Thirteen measured checks have a threshold from a source (WCAG 2.2, the Doherty threshold, NN/g form guidelines); eight advisory checks have none and are reported separately. [`meter.test.mjs`](meter.test.mjs) runs it against a page that follows every check and one that breaks every check and requires it to tell them apart.

This is the same script the skill hands to the agent. An agent with the skill is therefore graded by an instrument it could use, and these numbers show whether it did what the skill measures. They are not independent evidence that the page is better. The next two instruments are.

**2. A blind checklist.** A judge model gets the request, the page's source with comments removed (a comment could name the skill) and three screenshots, and answers twenty-one yes/no questions in [`lib/rubric.mjs`](lib/rubric.mjs): nineteen about parts of the laws that cannot be measured (a preselected default, undo, an ending worth landing on, a consistent scale) and two guards (everything requested is there; the page looks finished). One counterexample makes an answer "no". The judge is never told which condition built the page.

**3. Blind pairwise.** For each brief and model the judge sees the page built without the skill and the page built with it as A and B, once in each order, and says which it would ship and which is better on usability, looks and completeness. This is the only instrument whose criteria the skill's author did not write, so it is the check that following the laws produced the better product.

The judge cannot run the pages. It reads the code and looks at screenshots of the loaded page and of the page after an empty submit.

## Reproduce

```bash
npm install && npx playwright install chromium
npm test                                                     # the audit against its fixtures
node evals/run.mjs --split test --models sonnet,opus         # builds; finished runs are kept
node evals/grade.mjs --split test                            # audit script on every run
node evals/judge.mjs --split test --model opus --effort high # blind checklist and pairwise
node evals/report.mjs --split test                           # results/test/summary.md and .json
node evals/gallery.mjs --split test                          # results/test/gallery.html, all pages side by side
```

Runs go through the `claude` CLI and are billed to whatever account it is signed in to.

## What is stored per run

`results/<split>/<model>/<brief>/<condition>/`: `output/index.html` (what the agent built), `transcript.jsonl` (every tool call), `report.md` (its final message), `meta.json` (model ids, effort, cost, tokens, wall time, whether it loaded the skill, how often it ran the audit), `audit/` (the checks, the raw measurements and the screenshots) and `judge/rubric.json`. Pairwise verdicts are in `results/<split>/<model>/<brief>/pairwise/`.

## Limits

- One run per brief, model and condition. A language model's single runs are noisy, so differences on one brief mean little; read the totals, and read those as a direction.
- Single-file pages with fake data. Work inside an existing codebase with a design system is not covered.
- The audit and the screenshots describe the page as it loads. Later steps of a flow reach the judge only as code.
- The judge is a model from the same family as the builders.
