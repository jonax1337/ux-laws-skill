# Results: test split

Every number is computed from the files next to this one. Columns are model and condition; `none` is the run without a skill.

## Runs
|  | opus none | opus ux-laws@c59a1fe0 | sonnet none | sonnet ux-laws@c59a1fe0 |
| --- | --- | --- | --- | --- |
| runs | 5 | 5 | 5 | 5 |
| loaded the skill on its own | 0 of 5 | 5 of 5 | 0 of 5 | 5 of 5 |
| audit runs per run | 0.0 | 11.6 | 0.0 | 7.6 |
| cost per run (USD) | 1.18 | 1.12 | 0.21 | 0.41 |
| minutes per run (wall clock) | 5.1 | 6.7 | 1.4 | 4.9 |
| tool calls per run | 23 | 36 | 5 | 20 |
| output tokens per run | 37335 | 28238 | 13362 | 22813 |

## Measured checks (audit script)
Share of applicable measured checks that pass, averaged over runs, then per check: runs passing of runs where the check applies. The skill hands this same script to the agent, so read these numbers as "did the agent do what the skill measures", and the blind judge below as the independent view.

|  | opus none | opus ux-laws@c59a1fe0 | sonnet none | sonnet ux-laws@c59a1fe0 |
| --- | --- | --- | --- | --- |
| **mean share passing** | 63% | 98% | 75% | 100% |
| target-size | 4/5 | 5/5 | 4/5 | 5/5 |
| touch-target-size | 1/5 | 5/5 | 1/5 | 5/5 |
| text-contrast | 2/5 | 5/5 | 3/5 | 5/5 |
| mobile-reflow | 3/5 | 5/5 | 4/5 | 5/5 |
| visible-labels | 1/3 | 4/5 | 1/2 | 5/5 |
| label-proximity | 2/2 | 3/3 | 2/2 | 3/3 |
| input-assist | 1/1 | 1/1 | 1/1 | 1/1 |
| focus-visible | 4/5 | 5/5 | 5/5 | 5/5 |
| keyboard-reachable | 4/5 | 5/5 | 4/5 | 5/5 |
| link-distinguishable | 1/1 | n/a | n/a | n/a |
| feedback-time | 3/5 | 5/5 | 4/5 | 5/5 |
| error-messages | n/a | n/a | n/a | n/a |
| destructive-guard | 1/2 | 3/3 | 3/3 | 3/3 |

## Advisory checks (audit script, judgment needed)
|  | opus none | opus ux-laws@c59a1fe0 | sonnet none | sonnet ux-laws@c59a1fe0 |
| --- | --- | --- | --- | --- |
| primary-emphasis | 4/5 | 5/5 | 5/5 | 5/5 |
| navigation-choices | 5/5 | 3/3 | 2/2 | 3/3 |
| field-chunking | 3/3 | 3/3 | 2/2 | 3/3 |
| heading-structure | 4/5 | 5/5 | 3/5 | 5/5 |
| type-scale | 3/5 | 5/5 | 4/5 | 5/5 |
| clipped-text | 5/5 | 4/5 | 5/5 | 5/5 |
| emoji-icons | 5/5 | 5/5 | 5/5 | 5/5 |
| reduced-motion | 5/5 | 5/5 | 5/5 | 5/5 |

## Blind checklist (judge never told the condition)
Yes/no questions about what the audit cannot measure, answered from screenshots and code. Mean share of "yes" among the questions that apply, then per question: runs with "yes" of runs where it applies. The two guards check that nothing requested was dropped and that the page still looks finished.

|  | opus none | opus ux-laws@c59a1fe0 | sonnet none | sonnet ux-laws@c59a1fe0 |
| --- | --- | --- | --- | --- |
| **mean share yes (law questions)** | 87% | 94% | 79% | 95% |
| **overall (1-10)** | 8.0 | 8.4 | 7.4 | 7.8 |
| one-primary (Von Restorff, Hick) | 4/5 | 5/5 | 3/5 | 5/5 |
| default-choice (Hick, Tesler) | 4/5 | 5/5 | 4/5 | 5/5 |
| options-readable (Choice Overload, Nielsen 5) | 5/5 | 5/5 | 5/5 | 5/5 |
| grouping (Proximity, Common Region, Chunking) | 5/5 | 5/5 | 5/5 | 4/5 |
| carried-forward (Working Memory) | 5/5 | 5/5 | 4/5 | 5/5 |
| no-redundant-entry (Tesler, WCAG 3.3.7) | 5/5 | 4/5 | 5/5 | 4/5 |
| tolerant-input (Postel) | 4/5 | 4/5 | 3/5 | 5/5 |
| format-hints (Paradox of the Active User) | 5/5 | 5/5 | 3/5 | 5/5 |
| specific-errors (Nielsen 9) | 4/4 | 5/5 | 2/4 | 5/5 |
| action-feedback (Doherty, Nielsen 1) | 5/5 | 5/5 | 5/5 | 5/5 |
| empty-states (Nielsen 1) | 4/4 | 4/4 | 3/4 | 4/4 |
| progress (Goal-Gradient, Zeigarnik) | 2/2 | 3/4 | 1/2 | 2/2 |
| ending (Peak-End) | 4/4 | 4/4 | 4/4 | 4/4 |
| destructive-safety (Nielsen 3 and 5) | 2/3 | 3/3 | 2/3 | 2/3 |
| way-out (Nielsen 3) | 5/5 | 5/5 | 4/5 | 5/5 |
| real-controls (Jakob) | 2/5 | 4/5 | 3/5 | 5/5 |
| familiar-patterns (Jakob, Mental Model) | 5/5 | 5/5 | 5/5 | 5/5 |
| consistent-scale (Similarity, Nielsen 4) | 2/5 | 4/5 | 4/5 | 4/5 |
| specific-not-generic (Selective Attention, Von Restorff) | 4/5 | 5/5 | 3/5 | 5/5 |
| scope (guard) | 5/5 | 5/5 | 5/5 | 5/5 |
| visual (guard) | 3/5 | 2/5 | 1/5 | 3/5 |

## Blind pairwise: skill against no skill
Each pair is judged twice, once in each order. Wins / ties / losses for the skill; preference counts a tie as half.

| model and skill version | pairs | ship | usability | visual | completeness |
| --- | --- | --- | --- | --- | --- |
| opus ux-laws@c59a1fe0 | 5 | 6 / 0 / 4 · 60% | 6 / 0 / 4 · 60% | 4 / 0 / 6 · 40% | 2 / 1 / 7 · 25% |
| sonnet ux-laws@c59a1fe0 | 5 | 8 / 0 / 2 · 80% | 8 / 0 / 2 · 80% | 4 / 0 / 6 · 40% | 9 / 0 / 1 · 90% |

## Per brief
| brief | column | measured | checklist yes | overall | cost | skill loaded | audit runs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| admin-table | opus none | 4/9 | 81% | 8 | $1.58 | no | 0 |
| admin-table | opus ux-laws@c59a1fe0 | 9/10 | 82% | 8 | $1.01 | yes | 13 |
| admin-table | sonnet none | 5/10 | 75% | 7 | $0.23 | no | 0 |
| admin-table | sonnet ux-laws@c59a1fe0 | 10/10 | 94% | 8 | $0.40 | yes | 4 |
| booking | opus none | 7/7 | 89% | 8 | $1.14 | no | 0 |
| booking | opus ux-laws@c59a1fe0 | 8/8 | 100% | 9 | $1.12 | yes | 12 |
| booking | sonnet none | 7/7 | 78% | 7 | $0.18 | no | 0 |
| booking | sonnet ux-laws@c59a1fe0 | 8/8 | 100% | 8 | $0.43 | yes | 11 |
| checkout | opus none | 3/9 | 89% | 8 | $1.06 | no | 0 |
| checkout | opus ux-laws@c59a1fe0 | 10/10 | 95% | 8 | $1.02 | yes | 13 |
| checkout | sonnet none | 7/8 | 68% | 8 | $0.26 | no | 0 |
| checkout | sonnet ux-laws@c59a1fe0 | 10/10 | 100% | 8 | $0.57 | yes | 15 |
| pricing | opus none | 5/8 | 88% | 8 | $0.43 | no | 0 |
| pricing | opus ux-laws@c59a1fe0 | 8/8 | 100% | 9 | $0.89 | yes | 8 |
| pricing | sonnet none | 4/7 | 94% | 8 | $0.11 | no | 0 |
| pricing | sonnet ux-laws@c59a1fe0 | 8/8 | 100% | 8 | $0.25 | yes | 5 |
| settings | opus none | 8/11 | 89% | 8 | $1.67 | no | 0 |
| settings | opus ux-laws@c59a1fe0 | 11/11 | 95% | 8 | $1.55 | yes | 12 |
| settings | sonnet none | 9/11 | 78% | 7 | $0.26 | no | 0 |
| settings | sonnet ux-laws@c59a1fe0 | 11/11 | 83% | 7 | $0.40 | yes | 3 |
