# Results: dev2 split

Every number is computed from the files next to this one. Columns are model and condition; `none` is the run without a skill.

## Runs
|  | opus none | opus ux-laws@c59a1fe0 | opus ux-laws@45b119c5 | sonnet none | sonnet ux-laws@c59a1fe0 | sonnet ux-laws@45b119c5 |
| --- | --- | --- | --- | --- | --- | --- |
| runs | 3 | 2 | 3 | 3 | 2 | 3 |
| loaded the skill on its own | 0 of 3 | 2 of 2 | 3 of 3 | 0 of 3 | 2 of 2 | 3 of 3 |
| audit runs per run | 0.0 | 12.5 | 9.3 | 0.0 | 13.0 | 11.3 |
| cost per run (USD) | 1.08 | 1.07 | 1.28 | 0.26 | 0.50 | 0.66 |
| minutes per run (wall clock) | 4.9 | 7.3 | 8.3 | 1.9 | 7.5 | 9.6 |
| tool calls per run | 29 | 33 | 31 | 5 | 32 | 28 |
| output tokens per run | 33563 | 26531 | 36306 | 17138 | 26848 | 38477 |

## Measured checks (audit script)
Share of applicable measured checks that pass, averaged over runs, then per check: runs passing of runs where the check applies. The skill hands this same script to the agent, so read these numbers as "did the agent do what the skill measures", and the blind judge below as the independent view.

|  | opus none | opus ux-laws@c59a1fe0 | opus ux-laws@45b119c5 | sonnet none | sonnet ux-laws@c59a1fe0 | sonnet ux-laws@45b119c5 |
| --- | --- | --- | --- | --- | --- | --- |
| **mean share passing** | 70% | 100% | 100% | 85% | 100% | 100% |
| target-size | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| touch-target-size | 1/3 | 2/2 | 3/3 | 1/3 | 2/2 | 3/3 |
| text-contrast | 2/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| mobile-reflow | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| visible-labels | 0/2 | 2/2 | 2/2 | 0/1 | 2/2 | 2/2 |
| label-proximity | 1/1 | 1/1 | 2/2 | 1/1 | 1/1 | 2/2 |
| input-assist | n/a | n/a | n/a | n/a | n/a | n/a |
| focus-visible | 2/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| keyboard-reachable | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| link-distinguishable | n/a | n/a | n/a | n/a | n/a | n/a |
| feedback-time | 2/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| error-messages | n/a | n/a | n/a | n/a | n/a | n/a |
| destructive-guard | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 |

## Advisory checks (audit script, judgment needed)
|  | opus none | opus ux-laws@c59a1fe0 | opus ux-laws@45b119c5 | sonnet none | sonnet ux-laws@c59a1fe0 | sonnet ux-laws@45b119c5 |
| --- | --- | --- | --- | --- | --- | --- |
| primary-emphasis | 2/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| navigation-choices | 3/3 | 1/1 | 3/3 | 1/1 | n/a | 2/2 |
| field-chunking | 2/2 | 1/1 | 2/2 | 1/1 | 1/1 | 2/2 |
| heading-structure | 2/3 | 2/2 | 3/3 | 1/3 | 2/2 | 3/3 |
| type-scale | 1/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| clipped-text | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| emoji-icons | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| reduced-motion | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |

## Blind checklist (judge never told the condition)
Yes/no questions about what the audit cannot measure, answered from screenshots and code. Mean share of "yes" among the questions that apply, then per question: runs with "yes" of runs where it applies. The two guards check that nothing requested was dropped and that the page still looks finished.

|  | opus none | opus ux-laws@c59a1fe0 | opus ux-laws@45b119c5 | sonnet none | sonnet ux-laws@c59a1fe0 | sonnet ux-laws@45b119c5 |
| --- | --- | --- | --- | --- | --- | --- |
| **mean share yes (law questions)** | 85% | 97% | 96% | 74% | 100% | 98% |
| **overall (1-10)** | 8.0 | 8.5 | 8.7 | 7.7 | 8.0 | 8.3 |
| one-primary (Von Restorff, Hick) | 2/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| default-choice (Hick, Tesler) | 2/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| options-readable (Choice Overload, Nielsen 5) | 2/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| grouping (Proximity, Common Region, Chunking) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| carried-forward (Working Memory) | 3/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| no-redundant-entry (Tesler, WCAG 3.3.7) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| tolerant-input (Postel) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| format-hints (Paradox of the Active User) | 3/3 | 2/2 | 3/3 | 1/3 | 2/2 | 3/3 |
| specific-errors (Nielsen 9) | 2/3 | 2/2 | 3/3 | 0/3 | 2/2 | 3/3 |
| action-feedback (Doherty, Nielsen 1) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| empty-states (Nielsen 1) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| progress (Goal-Gradient, Zeigarnik) | 2/2 | 1/2 | 1/2 | 1/2 | 2/2 | 2/2 |
| ending (Peak-End) | 2/2 | 2/2 | 3/3 | 2/2 | 2/2 | 2/2 |
| destructive-safety (Nielsen 3 and 5) | 2/2 | 1/1 | 2/2 | 2/2 | 1/1 | 2/2 |
| way-out (Nielsen 3) | 3/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| real-controls (Jakob) | 2/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| familiar-patterns (Jakob, Mental Model) | 3/3 | 2/2 | 2/3 | 3/3 | 2/2 | 3/3 |
| consistent-scale (Similarity, Nielsen 4) | 1/3 | 2/2 | 3/3 | 1/3 | 2/2 | 2/3 |
| specific-not-generic (Selective Attention, Von Restorff) | 2/3 | 2/2 | 3/3 | 2/3 | 2/2 | 3/3 |
| scope (guard) | 3/3 | 2/2 | 3/3 | 3/3 | 2/2 | 3/3 |
| visual (guard) | 3/3 | 1/2 | 3/3 | 2/3 | 2/2 | 2/3 |

## Blind pairwise: skill against no skill
Each pair is judged twice, once in each order. Wins / ties / losses for the skill; preference counts a tie as half.

| model and skill version | pairs | ship | usability | visual | completeness |
| --- | --- | --- | --- | --- | --- |
| opus ux-laws@45b119c5 | 3 | 6 / 0 / 0 · 100% | 6 / 0 / 0 · 100% | 1 / 0 / 5 · 17% | 6 / 0 / 0 · 100% |
| opus ux-laws@c59a1fe0 | 2 | 0 / 0 / 4 · 0% | 0 / 0 / 4 · 0% | 0 / 0 / 4 · 0% | 0 / 0 / 4 · 0% |
| sonnet ux-laws@45b119c5 | 3 | 6 / 0 / 0 · 100% | 6 / 0 / 0 · 100% | 4 / 0 / 2 · 67% | 5 / 1 / 0 · 92% |
| sonnet ux-laws@c59a1fe0 | 2 | 4 / 0 / 0 · 100% | 4 / 0 / 0 · 100% | 3 / 0 / 1 · 75% | 4 / 0 / 0 · 100% |

## Per brief
| brief | column | measured | checklist yes | overall | cost | skill loaded | audit runs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| booking | opus none | 7/7 | 89% | 8 | $1.14 | no | 0 |
| booking | opus ux-laws@c59a1fe0 | 8/8 | 100% | 9 | $1.12 | yes | 12 |
| booking | opus ux-laws@45b119c5 | 7/7 | 100% | 9 | $1.28 | yes | 7 |
| booking | sonnet none | 7/7 | 78% | 7 | $0.18 | no | 0 |
| booking | sonnet ux-laws@c59a1fe0 | 8/8 | 100% | 8 | $0.43 | yes | 11 |
| booking | sonnet ux-laws@45b119c5 | 7/7 | 94% | 8 | $0.65 | yes | 18 |
| checkout | opus none | 3/9 | 89% | 8 | $1.06 | no | 0 |
| checkout | opus ux-laws@c59a1fe0 | 10/10 | 95% | 8 | $1.02 | yes | 13 |
| checkout | opus ux-laws@45b119c5 | 10/10 | 89% | 8 | $1.22 | yes | 12 |
| checkout | sonnet none | 7/8 | 68% | 8 | $0.26 | no | 0 |
| checkout | sonnet ux-laws@c59a1fe0 | 10/10 | 100% | 8 | $0.57 | yes | 15 |
| checkout | sonnet ux-laws@45b119c5 | 10/10 | 100% | 9 | $0.81 | yes | 12 |
| product-page | opus none | 7/9 | 76% | 8 | $1.04 | no | 0 |
| product-page | opus ux-laws@45b119c5 | 9/9 | 100% | 9 | $1.33 | yes | 9 |
| product-page | sonnet none | 6/9 | 76% | 8 | $0.35 | no | 0 |
| product-page | sonnet ux-laws@45b119c5 | 9/9 | 100% | 8 | $0.53 | yes | 4 |
