# Results: dev split

Every number is computed from the files next to this one. Columns are model and condition; `none` is the run without a skill.

## Runs
|  | opus none | opus ux-laws@3f63f438 | opus ux-laws@63d2bc2e | opus ux-laws@ce61f00c | sonnet none | sonnet ux-laws@a3106cc3 | sonnet ux-laws@3f63f438 | sonnet ux-laws@63d2bc2e | sonnet ux-laws@ce61f00c |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| runs | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| loaded the skill on its own | 0 of 3 | 3 of 3 | 3 of 3 | 3 of 3 | 0 of 3 | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 |
| audit runs per run | 0.0 | 5.0 | 4.7 | 3.3 | 0.0 | 4.0 | 3.0 | 3.0 | 3.3 |
| cost per run (USD) | 0.77 | 0.94 | 1.02 | 0.93 | 0.22 | 0.43 | 0.35 | 0.42 | 0.47 |
| minutes per run (wall clock) | 3.7 | 8.2 | 6.2 | 6.1 |  |  | 3.7 | 4.0 | 4.2 |
| tool calls per run | 4 | 11 | 13 | 12 | 1 | 10 | 5 | 10 | 9 |
| output tokens per run | 26194 | 26581 | 27828 | 24885 | 14570 | 10825 | 20445 | 22804 | 25461 |

## Measured checks (audit script)
Share of applicable measured checks that pass, averaged over runs, then per check: runs passing of runs where the check applies. The skill hands this same script to the agent, so read these numbers as "did the agent do what the skill measures", and the blind judge below as the independent view.

|  | opus none | opus ux-laws@3f63f438 | opus ux-laws@63d2bc2e | opus ux-laws@ce61f00c | sonnet none | sonnet ux-laws@a3106cc3 | sonnet ux-laws@3f63f438 | sonnet ux-laws@63d2bc2e | sonnet ux-laws@ce61f00c |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **mean share passing** | 76% | 100% | 100% | 100% | 76% | 100% | 100% | 97% | 100% |
| target-size | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| touch-target-size | 0/3 | 3/3 | 3/3 | 3/3 | 1/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| text-contrast | 1/3 | 3/3 | 3/3 | 3/3 | 1/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| mobile-reflow | 2/3 | 3/3 | 3/3 | 3/3 | 2/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| visible-labels | 2/3 | 3/3 | 3/3 | 3/3 | 1/3 | 3/3 | 3/3 | 2/3 | 3/3 |
| label-proximity | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| input-assist | 1/1 | 1/1 | 1/1 | 1/1 | 2/2 | 1/1 | 2/2 | 1/1 | 2/2 |
| focus-visible | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| keyboard-reachable | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| link-distinguishable | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| feedback-time | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| error-messages | n/a | 2/2 | 2/2 | 2/2 | n/a | 1/1 | 1/1 | 1/1 | n/a |
| destructive-guard | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 |

## Advisory checks (audit script, judgment needed)
|  | opus none | opus ux-laws@3f63f438 | opus ux-laws@63d2bc2e | opus ux-laws@ce61f00c | sonnet none | sonnet ux-laws@a3106cc3 | sonnet ux-laws@3f63f438 | sonnet ux-laws@63d2bc2e | sonnet ux-laws@ce61f00c |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| primary-emphasis | 2/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| navigation-choices | 2/2 | 1/1 | 1/1 | 1/1 | 1/1 | 2/2 | 2/2 | 1/1 | 2/2 |
| field-chunking | 2/3 | 2/3 | 2/3 | 2/3 | 2/3 | 2/3 | 2/3 | 2/3 | 2/3 |
| heading-structure | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| type-scale | 1/3 | 1/3 | 1/3 | 3/3 | 2/3 | 2/3 | 1/3 | 1/3 | 3/3 |
| clipped-text | 2/3 | 3/3 | 2/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| emoji-icons | 2/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| reduced-motion | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |

## Blind checklist (judge never told the condition)
Yes/no questions about what the audit cannot measure, answered from screenshots and code. Mean share of "yes" among the questions that apply, then per question: runs with "yes" of runs where it applies. The two guards check that nothing requested was dropped and that the page still looks finished.

|  | opus none | opus ux-laws@3f63f438 | opus ux-laws@63d2bc2e | opus ux-laws@ce61f00c | sonnet none | sonnet ux-laws@a3106cc3 | sonnet ux-laws@3f63f438 | sonnet ux-laws@63d2bc2e | sonnet ux-laws@ce61f00c |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **mean share yes (law questions)** | 77% |  | 94% | 100% | 85% |  |  | 94% | 98% |
| **overall (1-10)** | 7.7 |  | 8.0 | 9.0 | 7.3 |  |  | 8.0 | 7.7 |
| one-primary (Von Restorff, Hick) | 2/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| default-choice (Hick, Tesler) | 2/3 | n/a | 2/3 | 3/3 | 2/3 | n/a | n/a | 2/3 | 2/3 |
| options-readable (Choice Overload, Nielsen 5) | 2/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| grouping (Proximity, Common Region, Chunking) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| carried-forward (Working Memory) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| no-redundant-entry (Tesler, WCAG 3.3.7) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| tolerant-input (Postel) | 2/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| format-hints (Paradox of the Active User) | 2/3 | n/a | 3/3 | 3/3 | 2/3 | n/a | n/a | 3/3 | 3/3 |
| specific-errors (Nielsen 9) | 3/3 | n/a | 3/3 | 3/3 | 2/3 | n/a | n/a | 3/3 | 3/3 |
| action-feedback (Doherty, Nielsen 1) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| empty-states (Nielsen 1) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| progress (Goal-Gradient, Zeigarnik) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| ending (Peak-End) | 1/1 | n/a | 3/3 | 2/2 | 1/1 | n/a | n/a | 2/2 | 2/2 |
| destructive-safety (Nielsen 3 and 5) | 3/3 | n/a | 3/3 | 3/3 | 1/3 | n/a | n/a | 2/2 | 2/2 |
| way-out (Nielsen 3) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| real-controls (Jakob) | 1/3 | n/a | 3/3 | 3/3 | 2/3 | n/a | n/a | 3/3 | 3/3 |
| familiar-patterns (Jakob, Mental Model) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 2/3 | 3/3 |
| consistent-scale (Similarity, Nielsen 4) | 0/3 | n/a | 1/3 | 3/3 | 1/3 | n/a | n/a | 2/3 | 3/3 |
| specific-not-generic (Selective Attention, Von Restorff) | 1/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| scope (guard) | 3/3 | n/a | 3/3 | 3/3 | 3/3 | n/a | n/a | 3/3 | 3/3 |
| visual (guard) | 1/3 | n/a | 2/3 | 3/3 | 2/3 | n/a | n/a | 3/3 | 2/3 |

## Blind pairwise: skill against no skill
Each pair is judged twice, once in each order. Wins / ties / losses for the skill; preference counts a tie as half.

| model and skill version | pairs | ship | usability | visual | completeness |
| --- | --- | --- | --- | --- | --- |
| opus ux-laws@3f63f438 | 3 | 5 / 0 / 1 · 83% | 6 / 0 / 0 · 100% | 3 / 0 / 3 · 50% | 5 / 0 / 1 · 83% |
| opus ux-laws@63d2bc2e | 3 | 5 / 0 / 1 · 83% | 6 / 0 / 0 · 100% | 1 / 0 / 5 · 17% | 4 / 0 / 2 · 67% |
| opus ux-laws@ce61f00c | 3 | 4 / 0 / 2 · 67% | 6 / 0 / 0 · 100% | 1 / 0 / 5 · 17% | 2 / 0 / 4 · 33% |
| sonnet ux-laws@3f63f438 | 3 | 6 / 0 / 0 · 100% | 6 / 0 / 0 · 100% | 3 / 0 / 3 · 50% | 6 / 0 / 0 · 100% |
| sonnet ux-laws@63d2bc2e | 3 | 5 / 0 / 1 · 83% | 5 / 0 / 1 · 83% | 4 / 0 / 2 · 67% | 5 / 0 / 1 · 83% |
| sonnet ux-laws@a3106cc3 | 3 | 3 / 0 / 3 · 50% | 4 / 0 / 2 · 67% | 2 / 0 / 4 · 33% | 2 / 0 / 4 · 33% |
| sonnet ux-laws@ce61f00c | 3 | 4 / 0 / 2 · 67% | 4 / 0 / 2 · 67% | 2 / 0 / 4 · 33% | 4 / 0 / 2 · 67% |

## Per brief
| brief | column | measured | checklist yes | overall | cost | skill loaded | audit runs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| event-signup | opus none | 8/10 | 78% | 7 | $0.60 | no | 0 |
| event-signup | opus ux-laws@3f63f438 | 11/11 |  |  | $0.83 | yes | 5 |
| event-signup | opus ux-laws@63d2bc2e | 11/11 | 89% | 8 | $0.91 | yes | 5 |
| event-signup | opus ux-laws@ce61f00c | 11/11 | 100% | 9 | $0.98 | yes | 4 |
| event-signup | sonnet none | 10/10 | 83% | 7 | $0.17 | no | 0 |
| event-signup | sonnet ux-laws@a3106cc3 | 11/11 |  |  | $0.31 | yes | 2 |
| event-signup | sonnet ux-laws@3f63f438 | 11/11 |  |  | $0.34 | yes | 4 |
| event-signup | sonnet ux-laws@63d2bc2e | 11/11 | 88% | 8 | $0.42 | yes | 3 |
| event-signup | sonnet ux-laws@ce61f00c | 10/10 | 94% | 8 | $0.50 | yes | 6 |
| product-page | opus none | 6/9 | 65% | 8 | $1.15 | no | 0 |
| product-page | opus ux-laws@3f63f438 | 9/9 |  |  | $1.21 | yes | 7 |
| product-page | opus ux-laws@63d2bc2e | 9/9 | 100% | 8 | $1.20 | yes | 4 |
| product-page | opus ux-laws@ce61f00c | 9/9 | 100% | 9 | $1.07 | yes | 4 |
| product-page | sonnet none | 5/9 | 71% | 7 | $0.33 | no | 0 |
| product-page | sonnet ux-laws@a3106cc3 | 9/9 |  |  | $0.70 | yes | 7 |
| product-page | sonnet ux-laws@3f63f438 | 9/9 |  |  | $0.47 | yes | 3 |
| product-page | sonnet ux-laws@63d2bc2e | 9/9 | 94% | 8 | $0.52 | yes | 4 |
| product-page | sonnet ux-laws@ce61f00c | 9/9 | 100% | 8 | $0.63 | yes | 2 |
| team-members | opus none | 8/10 | 88% | 8 | $0.56 | no | 0 |
| team-members | opus ux-laws@3f63f438 | 11/11 |  |  | $0.78 | yes | 3 |
| team-members | opus ux-laws@63d2bc2e | 11/11 | 94% | 8 | $0.94 | yes | 5 |
| team-members | opus ux-laws@ce61f00c | 11/11 | 100% | 9 | $0.74 | yes | 2 |
| team-members | sonnet none | 8/11 | 100% | 8 | $0.15 | no | 0 |
| team-members | sonnet ux-laws@a3106cc3 | 10/10 |  |  | $0.28 | yes | 3 |
| team-members | sonnet ux-laws@3f63f438 | 11/11 |  |  | $0.25 | yes | 2 |
| team-members | sonnet ux-laws@63d2bc2e | 9/10 | 100% | 8 | $0.33 | yes | 2 |
| team-members | sonnet ux-laws@ce61f00c | 11/11 | 100% | 7 | $0.27 | yes | 2 |
