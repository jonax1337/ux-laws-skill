# UX Laws Skill

An [Agent Skill](https://agentskills.io) that makes a coding agent apply the established laws of UX while it builds an interface, and then measure the rendered page instead of trusting what it wrote.

Coding agents know Fitts's Law and Hick's Law by name. What they produce still has 32 px buttons on a phone, gray text below the contrast floor, a form that answers a mistake with one sentence at the top, and a delete button that deletes. In the benchmark behind this repository, pages built without the skill passed the 44 px touch-target check in 2 of 10 cases and the text-contrast check in 5 of 10.

The skill does three things:

1. **A precedence order.** The task in full, then the project's design system and platform conventions, then the accessibility floors, then the laws. It also says how to settle the laws against each other (Hick against Tesler, Fitts against density, why Miller is not "at most seven").
2. **Decisions instead of definitions.** Ten groups (choices and emphasis, targets, grouping, memory, forms, feedback, conventions, attention, safety, looks and consistency), each a short list of things to do, with the law it follows from. All thirty laws from [lawsofux.com](https://lawsofux.com/), Nielsen's ten heuristics and the WCAG 2.2 numbers are in the references, every number with its source.
3. **A browser audit.** [`scripts/ux-audit.mjs`](skills/ux-laws/scripts/ux-audit.mjs) opens the page in headless Chromium at desktop and phone size, clicks its buttons, tabs through it and submits its forms empty. It names the elements that fail, so the agent fixes them and runs it again.

```text
UX audit of file:///.../index.html
5 of 9 measured checks pass.

FAILED
  touch-target-size (Fitts's Law; WCAG 2.2 SC 2.5.5, Apple HIG)
    On a phone, every target outside running text is at least 44x44 px. Measured: 14 of 24 large enough.
      - a "Home": 37x18 px
      - button#qPlus "+": 42x74 px
  text-contrast (Von Restorff Effect; WCAG 2.2 SC 1.4.3)
    Text has 4.5:1 contrast against its background (3:1 for large text). Measured: 4 faint text elements.
      - button#addBtn "ADD TO CART": 4.41:1, needs 4.5:1 [desktop, mobile]
  ...
```

## What the audit measures

| Check | Passes when | From |
|---|---|---|
| `target-size` | every target is 24×24 px or has 24 px clearance | Fitts; WCAG 2.5.8 |
| `touch-target-size` | at phone width, every target outside running text is 44×44 px | Fitts; WCAG 2.5.5, Apple HIG |
| `text-contrast` | text reaches 4.5:1, large text 3:1 | WCAG 1.4.3 |
| `mobile-reflow` | no sideways scrolling at 320 px | WCAG 1.4.10 |
| `visible-labels` | every field has a label that stays visible | Working Memory; NN/g |
| `label-proximity` | each label is nearest to its own field | Law of Proximity |
| `input-assist` | personal-data fields have the right `type` and `autocomplete` | Postel, Parkinson |
| `focus-visible` | every keyboard stop shows focus | WCAG 2.4.7 |
| `keyboard-reachable` | nothing clickable is a bare `div`; no forced tab order | Jakob |
| `link-distinguishable` | links in text differ from the text by more than hue | Law of Similarity |
| `feedback-time` | every button reacts visibly within 400 ms | Doherty Threshold |
| `error-messages` | an empty submit puts a message at each required field | NN/g, Nielsen 9 |
| `destructive-guard` | delete and remove ask first or offer undo | Nielsen 3 and 5 |

Eight more checks are advisory, because no source gives them a threshold: filled actions per screen, navigation size, form group size, heading order, looping motion, the number of font sizes and families, cut-off text, emoji used as icons.

`--do "click text=Continue; fill #email = ada@example.com"` runs steps first, so a later step of a flow or an open dialog can be measured too.

## Results

### Held-out benchmark

Five briefs written by a separate agent that never saw the skill (a four-step checkout, a pricing page with signup, account settings with account deletion, an orders table with bulk actions, appointment booking on a phone). Each was built once without the skill and once with it installed, by Claude Sonnet 5.5 and Claude Opus 5.5 at medium effort: 20 runs. The skill (0.4.1) and the instruments were frozen before the first of them. The skill in this repository is 0.5.1: its text was changed afterwards in response to these results (see "After the benchmark" below), and the audit got a fix to how it finds a browser. Numbers are from [`evals/results/test/summary.md`](evals/results/test/summary.md).

| | Sonnet, no skill | Sonnet, skill | Opus, no skill | Opus, skill |
|---|---|---|---|---|
| Measured checks passing (audit script) | 75% | 100% | 63% | 98% |
| Blind checklist, share of "yes" | 79% | 95% | 87% | 94% |
| Loaded the skill on its own | | 5 of 5 | | 5 of 5 |
| Cost per run | $0.21 | $0.41 | $1.18 | $1.12 |
| Minutes per run | 1.4 | 4.9 | 5.1 | 6.7 |

**Blind pairwise, "which one would you ship",** each pair judged in both orders, wins / ties / losses for the skill:

| | Ship | Usability | Looks | Completeness |
|---|---|---|---|---|
| Sonnet | 8 / 0 / 2 | 8 / 0 / 2 | 4 / 0 / 6 | 9 / 0 / 1 |
| Opus | 6 / 0 / 4 | 6 / 0 / 4 | 4 / 0 / 6 | 2 / 1 / 7 |

The two verdicts on a pair are not independent, so count pairs: with Sonnet the skill's page won both orders on 3 of 5 briefs and split the other 2; with Opus it won both orders on 3 (pricing, settings, orders table) and lost both on 2 (checkout, booking).

What that says:

- **Without the skill, the floors are missed most of the time.** Over the ten pages built without it: every touch target at 44 px on 2, text contrast on 5, a visible reaction to every button on 7. With the skill these pass on all ten.
- **Those numbers are the skill grading itself, and they describe the first screen.** The agent with the skill had the script and ran it about 8 to 12 times per page. The stored measurement is of the page as it loads: in the checkout, booking and pricing briefs the forms sit behind the first step, so the form checks did not apply (`error-messages` in none of the 20 runs, `input-assist` on one page per column). The independent evidence is the judge.
- **One known false alarm.** `visible-labels` counts row-selection checkboxes in a table as unlabeled although they have accessible names. That is the only measured failure among the skill's pages (Opus, orders table) and one of the three `visible-labels` failures without the skill; the other two are real (quantity fields and a filter without a label). The script was not changed after the benchmark.
- **The judge finds the laws applied.** On the questions the script cannot answer the skill's pages get more "yes": one primary action (10 of 10 against 7 of 10), errors that name the problem at the field (10 of 10 against 6 of 8), real controls and no dead links (9 of 10 against 5 of 10).
- **With Sonnet the skill's page is the one to ship in 8 of 10 verdicts. With Opus it is 6 of 10, which ten verdicts cannot tell from a coin flip.** Opus without the skill already builds a rich page and checks it in a headless browser on its own; with the skill it builds a more usable but smaller one (28,000 output tokens per run against 37,000), and the judge preferred the fuller page for completeness in 7 of 10 verdicts.
- **The skill does not make pages look better.** In direct comparison the judge preferred the look of the page without the skill in 12 of 20 verdicts, and the checklist's "looks finished" guard is level (5 of 10 against 4 of 10). The section on looks and consistency shows up in the counts (a small type scale on 10 of 10 pages against 7 of 10), not in the judge's preference.
- **One run per brief, model and condition.** Read the totals as a direction.

Every page can be opened and compared in [`evals/results/test/gallery.html`](evals/results/test/gallery.html), with the judge's reasons.

### After the benchmark: version 0.5.0

The benchmark's weak spot was Opus: without the skill it built the fuller page. Version 0.5.0 tells the agent to build the whole product at full depth before it measures, and adds rules taken from the judge's reasons (exact validation, formatting while typing, one decision per screen in a phone flow, an illustration for each item). On the two benchmark briefs where the skill had lost with Opus and on one development brief, the new version's page won all 6 pairs in both orders, with both models and the same judge; 0.4.1 had lost both Opus pairs on those two briefs. On looks alone the judge still preferred Opus without the skill in 5 of 6 verdicts, by a small margin each time. The price went up: with Sonnet a page now costs $0.73 and takes 12 minutes on these briefs, against $0.22 and 1.5 minutes without the skill.

That is a development result, not a benchmark: the rules were written from the judge's comments on exactly these briefs, and the same judge graded the result. Results in [`evals/results/dev2`](evals/results/dev2/summary.md), pages side by side in [`evals/results/dev2/gallery.html`](evals/results/dev2/gallery.html).

### Development runs

Three briefs written by the skill's author were used to improve the skill over four versions and to find false alarms in the audit; they are not part of the benchmark. Version 0.1.0 passed every measured check and still lost half its blind comparisons, because it had made the pages thinner. What changed after that, and what each version scored, is in the [CHANGELOG](CHANGELOG.md); the runs are in [`evals/results/dev`](evals/results/dev).

How the benchmark works, what is stored and how to reproduce it: [`evals/README.md`](evals/README.md).

## Install

Copy [`skills/ux-laws`](skills/ux-laws) into your skills folder (`~/.claude/skills/ux-laws` for Claude Code, or `.claude/skills/ux-laws` inside a project). The description makes the agent load it before it designs, builds or reviews an interface; `/ux-laws <path or url>` reviews an existing one.

The audit needs Node 20 or newer and Playwright (`npm install --save-dev playwright && npx playwright install chromium`). It looks in the project it is run in, next to the skill and among the global npm packages, and uses the first installation that can start a browser. Without it the skill still works; the agent then checks its CSS against the table by hand and says that nothing was measured.

## What it does not do

- It is not a visual style. It asks for consistency, hierarchy and specific content, and it lists the defaults that read as generated, but fonts, palette and character come from the project or from a design skill, which it is meant to sit next to.
- The audit measures one state of a page per run and cannot judge wording, flow or whether a default is the right one.
- The numbers are floors. A page can pass every check and still be the wrong design.

## Sources

The laws are collected at [lawsofux.com](https://lawsofux.com/) by Jon Yablonski; the heuristics and form guidelines are from the [Nielsen Norman Group](https://www.nngroup.com/); the numbers are from [WCAG 2.2](https://www.w3.org/TR/WCAG22/), Apple's Human Interface Guidelines and the Android accessibility guidelines. The skill states them in its own words and links each to its source. It is not affiliated with or endorsed by any of them.

## License

[MIT](LICENSE)
