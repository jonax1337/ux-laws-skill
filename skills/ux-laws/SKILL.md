---
name: ux-laws
description: "Load before you design, build, restyle or review any user interface: pages, forms, checkouts, dashboards, settings, dialogs, navigation, mobile screens, in any framework, even when the user never mentions UX. It turns the established laws of UX (Fitts, Hick, Miller, Jakob, Tesler, Postel, Doherty, the Gestalt laws, Nielsen's heuristics, the WCAG 2.2 size and contrast floors) into concrete decisions and then measures the rendered result with a bundled browser audit (target sizes, contrast, labels, focus, feedback time, error messages), so the numbers are checked instead of assumed. It covers structure, behavior and the visual discipline that follows from the laws (consistency, hierarchy, no generic filler), not a house style, so it works next to any design skill. Also for /ux-laws [path or url]."
license: MIT
metadata:
  version: "0.5.1"
---

# UX Laws for coding agents

You already know these laws by name. What goes wrong is applying them: the page looks finished, and its buttons are 32 px high on a phone, its form answers a mistake with one red sentence at the top, its delete button deletes. The laws get mentioned in the summary and never show up in the pixels.

This skill does two things about that. It turns each law into a decision you make while you build, and it gives you a script that measures the rendered page, because you cannot see what you wrote.

The laws come from psychology and usability research, collected at lawsofux.com (Jon Yablonski) and by the Nielsen Norman Group; the numbers come from WCAG 2.2 and the platform guidelines. This skill is not affiliated with any of them. The full catalog is in [`references/laws.md`](references/laws.md), every number with its source in [`references/thresholds.md`](references/thresholds.md).

## 0. Precedence

When rules conflict, the higher one wins:

1. **The task, in full.** Every feature, field and piece of content that was asked for stays, and so does what a good product of this kind simply has (search on a list, details on an option, hints where people hesitate). A law decides how something is arranged, never whether it exists. Finish what was asked before adding a flow that was not.
2. **The project's design system and the platform's conventions.** Use the components and variants that are already there (shadcn, Material, the app's own) and fix UX problems through their props and tokens. A consistent product is itself Jakob's Law.
3. **The accessibility floors** in section 3. They do not bend for looks.
4. **The laws** below.

The laws also pull against each other. How to settle the common cases:

- **Hick against Tesler.** Fewer choices on screen does not mean fewer capabilities. Reduce by grouping, by good defaults and by showing rare options on request. Do not push something people need every time behind an extra click, and do not shrink a labeled button to a bare icon to save space.
- **Miller is not "at most seven".** The source itself warns against that reading. Twelve navigation items in three named groups are fine; cutting five of them is not what the law asks for.
- **Fitts against density.** A dense desktop table may use the 24 px floor with clearance. Primary actions, and everything on a touch layout, get 44 px.
- **Von Restorff is a budget of one.** If three things stand out, none does.
- **Aesthetic-Usability cuts both ways.** A polished page is forgiven its flaws by users and by you. That is the reason to measure it anyway.

## 1. Workflow

1. **Before you build,** write down for each screen the one thing its user came to do, and the states the screen can be in: empty, loading, partly filled, error, success, a hundred items, a very long name. Most UX failures are states nobody designed.
2. **Build the whole product first, at full depth.** Write the page the way the best team in this category would ship it: everything that was asked, the behavior people expect from such a product without asking (a card field that groups its digits and recognizes the brand, a calendar that shows which days are full, a cart that can be edited in place), and the visual character of the brief. Section 2 shapes how all of that is arranged. It is never a reason to build less: a page that passes every check and does less than the one next to it is the worse page.
3. **Measure** the rendered page with the audit in section 3, in a few rounds: read the whole report, fix everything it names, run it again.
4. **Walk the states** the script cannot reach, with the list in section 4.
5. **Report** as in section 5.

## 2. The decisions

### 2.1 Choices and emphasis

*Hick's Law, Choice Overload, Von Restorff Effect, Serial Position Effect, Pareto Principle, Occam's Razor*

- **One primary action per view.** Give exactly one button the filled, high-emphasis style: the step that completes the user's task. Everything else is outlined, ghost or a link. In a row of plans or cards, the recommended one carries the filled button.
- **Repeated actions stay quiet.** An action that appears in every row or card (Edit, Remove, Add) is a text or ghost button. Twelve red Remove buttons are louder than the list they belong to; keep the red for the one button that confirms the removal.
- **Open in a state that works.** Where one option is right for most people and cheap to change, it is already selected: standard delivery, quantity 1, the recommended plan, today, the first available variant of a thing without a personal fit. Then the first click on the primary action succeeds.
- **Do not guess what is personal and costly when wrong:** a clothing or shoe size, a date of birth, a consent. That short list is the exception, everything else gets a default ("No preference" is one). Leave such a choice open, put the help on the options themselves ("M · fits 170–180 cm", "most popular") and let the primary action say what is missing before it is pressed ("Choose a size"), not after.
- **An option says what it is and what state it is in,** on the option, before it is clicked: its name next to the swatch or icon, "sold out", "taken", "+ 4.90". Nobody should have to pick something to learn that it cannot be picked.
- **Recommend.** Where the user has to pick (plans, shipping, templates), preselect or mark the option most people want and say why in a few words. A neutral list makes everyone do the comparison from zero.
- **Make comparison cheap.** Options that will be compared sit side by side with the same attributes in the same order.
- **Long lists get tools up front:** search, filter and sort above the list, not after it.
- **Order by importance, then put the two most important items first and last.** People remember the ends of a row.
- **The common path is the short one.** What most users do most of the time needs no detour; rare settings go under "Advanced" or one level down.
- **Cut repetition, keep depth.** Remove what says the same thing twice: a second button for the same action, a sentence that restates the heading, decoration dressed as content. Keep what helps someone decide or act: details, comparisons, secondary information. A leaner page that answers fewer questions is not simpler for the person using it.

### 2.2 Targets

*Fitts's Law*

- **44×44 CSS px for every target on a touch layout,** 24×24 as the absolute floor anywhere, or 24 px of clearance around a smaller one. Inline links in a sentence are exempt.
- **Grow the hit area, not the icon.** Padding counts. A checkbox or radio is wrapped in its label, so the whole row is the target.
- **Keep at least 8 px between neighboring targets.**
- **Put the action where the attention already is:** the submit button at the end of the form it submits, row actions in the row, the primary action of a phone screen within thumb reach at the bottom.
- **Keep the destructive action away from the primary one,** so a near miss is harmless.
- **When a row or card is the thing, the whole row or card opens it.**

### 2.3 Grouping and layout

*Law of Proximity, Common Region, Similarity, Uniform Connectedness, Prägnanz, Chunking*

- **Spacing is the grouping.** Space inside a group is clearly smaller than space between groups, at every level: label to field about 4–8 px, field to field 16–24 px, section to section 32–48 px. Equal spacing everywhere says nothing belongs together.
- **A label is nearer to its own field than to any other field.**
- **Box only what needs a border.** A background or border makes a group; cards inside cards inside a panel make noise. If proximity already groups it, leave the box out.
- **Same job, same look. Different job, different look.** Links look like links and buttons like buttons everywhere. Never tell things apart by color alone.
- **Chunk what is long.** Card, phone and account numbers are shown in groups. A long form becomes titled sections or steps. One `h1`, then real heading levels without skipping.

### 2.4 Memory and load

*Miller's Law, Working Memory, Cognitive Load, Tesler's Law*

- **Labels stay visible.** A placeholder is an example of the format, never the label: it vanishes at the moment the user needs it.
- **Carry information forward.** The payment step shows what is being bought; the confirmation dialog names the thing it will delete. Do not make people hold a value in their head across screens.
- **Recognition beats recall.** Offer the known options (select, radio cards, autocomplete, recently used) instead of an empty text field.
- **Let the system carry the complexity.** Fill in what can be known or inferred: sensible defaults, today's date, the country from the locale, "billing address same as shipping" already checked. Never ask for the same thing twice in one flow.
- **Show the required format before the mistake,** as a hint under the label, not as the error afterwards.

### 2.5 Forms and input

*Postel's Law, Parkinson's Law*

- **Liberal about format, exact about meaning.** Spaces and dashes in card and phone numbers, any letter case in an email, spaces around a value: accept them and normalize in code; rejecting a correct number for its formatting is the system's mistake. The value itself is still checked for real: a postal code against the chosen country, a card number against its checksum, an expiry against today. A check that accepts anything protects nobody.
- **Do the typing work.** Group card digits as they are typed, put the slash into MM/YY, show the detected card brand and adapt the security-code length to it, offer the city for a known postal code. Every keystroke the system can take over is one the user cannot get wrong.
- **Every personal-data field carries `type`, `inputmode` and `autocomplete`,** so the browser fills it and the phone shows the right keyboard. The table is in `references/thresholds.md`.
- **Ask only for what the task needs.** Mark the rarer kind: "(optional)" when most fields are required.
- **One column.** Side-by-side fields only for pairs that belong together (city and postal code).
- **Errors appear next to the control that caused them,** a field, a picker or a quantity alike, stay until fixed, say what is wrong and how to fix it in plain words, and never rest on color alone. Keep everything the user typed. Move focus to the first invalid field. Mark it with `aria-invalid` and tie the message to it with `aria-describedby`. A summary at the top is an addition for long forms, not a replacement.
- **Validate when the user has finished a field or submits,** not on the first keystroke.
- **Never correct silently.** If the code changes what was typed (25 becomes 10 because ten are in stock), say so at the control. Better, show the limit there before it is hit: "max. 10 per order", "3 left".
- **Do not disable the submit button to signal a problem.** A dead button explains nothing. Let them press it and show what is missing.
- **Going back never loses what was entered.**

### 2.6 Feedback and time

*Doherty Threshold, Goal-Gradient Effect, Zeigarnik Effect, Peak-End Rule, Flow*

- **Every action gets a visible reaction within 400 ms:** a pressed or loading state, an optimistic update, a message. A click that changes nothing reads as broken and gets clicked again.
- **Match the indicator to the wait.** Under 1 s: none, a flashing spinner is worse than nothing. 1–10 s: a spinner for one module, a skeleton for a whole page. Over 10 s: a percent-done bar with an estimate, and a way to do something else.
- **While something is sent, say so on the control** ("Saving…") and block the double submit.
- **Show progress in anything with steps:** named steps, the current one marked, finished ones checked. People speed up near the end and return to what is visibly unfinished.
- **In a flow, one decision per screen on a phone.** Service, then person, then time, each with room for its options (a month view that marks closed and full days beats a strip that scrolls sideways). What was chosen so far stays in view, every earlier choice can be changed from that summary or by tapping its step, and the browser's Back button goes one step back instead of out.
- **Design the end.** The last screen confirms what happened, shows what the user will want to keep (order number, summary, date) and offers the next sensible action. A flow that ends in a toast or a blank form has no ending. Say only what is true: a prototype that sent no email does not thank the user for checking their inbox.
- **A failure is a peak too.** The payment error and the lost connection get the most careful words on the site: what happened, that nothing was lost, what to do now.

### 2.7 Conventions

*Jakob's Law, Mental Models, Paradox of the Active User*

- **Use the pattern people know from every other product of this kind.** Logo top left and linked to home, search at the top, cart top right, primary navigation at the top or left, account settings as a list of sections. A clever new layout costs every visitor time.
- **Real controls.** `button` for actions, `a` for navigation, native inputs where they exist. A `div` with a click handler cannot be reached by keyboard and announces nothing.
- **No dead controls.** Everything that looks clickable does something, in a prototype too. If a destination does not exist yet, do not render it as a link.
- **A switch acts at once; a checkbox waits for Save.** Do not mix the two on one screen without saying which applies.
- **The user's words, not the system's.** "Sign in", not "Authenticate".
- **Nobody reads the manual.** Put the help where the question arises: a hint under the field, an example in the empty state, one line next to the unusual option. Not an intro paragraph and not a tour.
- **Icon-only buttons need a text label** unless the icon is universal (search, close, menu), and an accessible name in every case.

### 2.8 Attention

*Selective Attention, banner blindness, change blindness*

- **Important things must not look like ads.** A full-width colored strip at the top, a box in the right rail: people have learned to skip those. Put what matters in the content flow.
- **A change far from where the user is looking needs a cue where they are looking.** After "Add to cart", confirm at the button as well as in the badge. One change at a time.
- **Motion explains a change or it goes.** Honor `prefers-reduced-motion`.

### 2.9 Control and safety

*Nielsen's heuristics 3, 5 and 9*

- **Undo before confirm.** For anything that can be restored, do it and offer "Undo". For what cannot, ask first, name the object and the consequence ("Delete project Atlas? Its 14 files cannot be restored."), label the buttons with the verb ("Delete project", "Keep project") and make the safe one the default.
- **Losing a result is destructive too.** A ticket, an order number or a generated code that exists only on this screen must survive "Start over" and "Register another": keep it reachable, or ask first.
- **Always a way out:** Cancel or Back on every step and dialog, Escape closes, the close button is where people look for it.
- **Prevent instead of report.** Constrain the input (a date picker with a minimum, a stepper, a select) so the error cannot be made.

### 2.10 Looks and consistency

*Aesthetic-Usability Effect, Law of Similarity, Law of Prägnanz, Selective Attention, Nielsen's heuristics 4 and 8*

- **Looks are part of usability.** People trust a page that looks finished, forgive it more and judge it easier to use. Keep the character the brief asks for (the brand's feel, imagery, typographic personality) and meet the numbers inside that style. A page made plainer to pass a check has lost something the user would have noticed.
- **One scale per property.** Type sizes from one scale of about six steps, one or two families plus monospace where needed, spacing from one rhythm, one radius, a few colors with a single accent. People read every difference as meaning; a one-off value is a difference that means nothing. Use the project's tokens when it has them.
- **Three levels of hierarchy per view:** what this page is, what its sections are, what the details are. Set them apart by size first, then weight, then color. When everything is bold or large, nothing is.
- **Few edges.** Align to a small number of vertical lines; fields that sit side by side share a baseline and a height.
- **Give each thing a face.** Every product, service or plan gets its own illustration or image (drawn as inline SVG where there are no assets), the palette and the type carry the feel the brief asks for, and small details reward a second look: a meter toward free shipping, an icon per service, a rating shown as bars. Restraint is for emphasis and noise, never for craft; of two pages that both work, people choose the one that looks cared for.
- **Specific beats generic.** Content that could sit on any product's page is skipped like an ad. Write copy from this product's world, use concrete numbers and names.
- **Leave out the defaults that read as generated,** unless the brief or the brand asks for them: a gradient hero with gradient text, emoji as icons, three identical icon-title-blurb cards, statistics, testimonials or logo rows nobody asked for, a pill badge above every heading, shadows and glows on every surface, everything centered. When every surface is decorated, nothing stands out, and people have seen that page many times before.
- **Nothing cut off, nothing straggling.** Long values (an email, a name, a price) wrap or truncate on purpose, placeholders fit their field, a bar fixed to the screen edge reserves its own space, and the controls of a row wrap together at phone width instead of one dropping to a line of its own.

## 3. Measure

You cannot see the page. The 44 px you believe you wrote are regularly not what renders: padding collapses, a flex child shrinks, a token resolves to a lighter gray. So measure:

```
node <skill-dir>/scripts/ux-audit.mjs <file.html | http://localhost:3000/route> [--out <dir>]
```

`<skill-dir>` is the folder of this file. The script opens the page in a headless browser at a desktop and a phone size, clicks its buttons, tabs through it and submits its forms empty. It exits 0 when every measured check passes, 1 when one fails, 2 when it could not run. `--out` saves screenshots and the raw numbers. It needs Playwright; when that is missing it prints the install command.

It describes one state of the page. To measure a later step, an open dialog or a menu, give it the steps that lead there:

```
node <skill-dir>/scripts/ux-audit.mjs index.html --do "click text=Continue; fill #email = ada@example.com; click #to-payment"
```

Steps are `click`, `fill … = …`, `select … = …`, `check`, `press` and `wait`, separated by semicolons, with Playwright selectors. This is the browser check: do not write your own browser script to click through the page.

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

Eight more checks are advisory: filled actions per screen, navigation size, form group size, heading order, looping motion, the number of font sizes and families, cut-off text, emoji used as icons. They have no threshold from a source and mark where judgment is needed; a product grid with a button on every card is fine.

How to work with it:

- **Work in rounds.** Read the whole report, fix every element it names, then run it again. Two or three rounds are normal. A run after each single fix spends on the script the effort the product needed.
- **Then look at the screenshots** that `--out` saved, desktop and phone. A wrapped button, two fields out of line, a heading stuck to a border, clipped text: those are visible there and in none of the numbers.
- **Fix the cause, not the measurement.** Do not delete a requested control, hide an element or add an ARIA attribute that says something untrue to turn a check green. If a check is wrong for this product, leave it red and say why in the report.
- **Run it on every page you built and on the later states that matter most:** the form step of a flow, the open dialog, the filled cart. The states can share a round.
- **Without a browser** (no Playwright and no way to install it), read your CSS against the table above and say in the report that nothing was measured.

## 4. What the script cannot see

Go through these yourself, in the code or with `--do`:

- [ ] **Empty state:** no data yet. Does the screen say what belongs here and offer the first action?
- [ ] **Loading and failure** of every request: an indicator that fits the wait, an error that says what to do, the user's input still there.
- [ ] **The end of each flow:** a confirmation worth landing on.
- [ ] **Dialogs and menus:** a dialog takes focus when it opens, keeps it inside, closes on Escape and returns focus to its trigger.
- [ ] **Keyboard only:** the primary task can be finished without a mouse, in an order that follows the page.
- [ ] **Stress content:** a 60-character name, a hundred rows, a price with six digits, a translated label twice as long.
- [ ] **One primary action** on every view, not just the first, and every required choice preselected.
- [ ] **Nothing dead:** every link and button you rendered does something.

## 5. Reporting back

Keep it short; the user wants the interface, not a lecture on psychology.

- The audit result with its real numbers ("13 of 13 measured checks pass at desktop and phone width"), copied from the output. Say plainly if you did not run it.
- The few decisions a reviewer would not expect, each with its reason in plain words ("shipping is preselected to Standard, the option most people take").
- Anything you left failing or advisory, and why it is right here.
- Which states from section 4 you checked.

## 6. Reviewing an existing interface: `/ux-laws <path or url>`

1. Run the audit on the page; read the code for the states behind it.
2. Order findings by what they cost the user: blocks the task, causes errors, slows people down, polish.
3. For each finding: where it is, what is wrong in plain words, the measured number, and the concrete fix. Name the law in parentheses for readers who know it.
4. Say what works and should stay. Do not propose a redesign when the request was a review.

## 7. Agent failure modes

Check your own work for these before you report. They are what a reviewer finds most often in agent-built interfaces.

1. Named a law in the summary without a decision in the code that follows from it.
2. Reported sizes and contrast from the stylesheet instead of the rendered page.
3. Several filled buttons competing on one screen.
4. Buttons and inputs around 32–40 px high on a phone; icon buttons of 24–32 px in a tight row.
5. Light gray secondary text below 4.5:1.
6. Validation that shows one message, only color, or only the browser's bubble; input lost on error.
7. Personal-data fields without `autocomplete`, an email field with `type="text"`.
8. A delete that deletes at once, or a confirmation that says "Are you sure?" with OK and Cancel.
9. Buttons that do nothing visible in a prototype, and requests without a loading or failure state.
10. A flow that ends without a real confirmation screen.
11. The first screen designed and the empty, error and later steps left as they fell.
12. Removed or hid something that was asked for, or built a thinner product than a good one of this kind, in the name of simplicity.
13. A required choice left empty at the start, so the primary action fails on the first click.
14. Options shown as bare swatches or icons, and unavailable ones that only say so after the click.
15. The same loud button repeated in every row.
16. Links that lead nowhere.
17. A typed value changed or capped without a word, and limits that only show up as an error.
18. A size, date or consent guessed for the user.
19. A plainer page than the brief's style called for.
20. Font sizes, spacings and radii picked one by one instead of from a scale.
21. Emoji icons, a gradient hero, invented statistics and other decoration nobody asked for.
22. Text cut off or broken mid-word at phone width.
23. A thinner first draft because the audit was coming: less domain behavior, fewer illustrations, plainer screens than the same agent builds without this skill.
24. Validation that accepts anything, in the name of being liberal.
25. A confirmation that claims something that did not happen.
26. A dozen audit runs for a dozen single fixes.
