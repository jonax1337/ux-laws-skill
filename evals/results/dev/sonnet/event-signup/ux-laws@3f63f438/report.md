I've built `index.html` in the current directory. It's one file with inline CSS and JS, no external resources, and all data lives in memory.

I ran the browser audit on the form and on the confirmation screen, at desktop and phone width. All 11 measured checks pass on the form and all 7 on the confirmation. That covers tap-target sizes, contrast, labels, focus, keyboard access, error messages, reaction time and heading order. I didn't click through the clash or promo logic in a browser by hand beyond what the audit's run-through exercised, so those are untested by me.

**What it does**
- **Ticket:** Standard (€249, marked "Most popular"), Student (€99) and Team of five (€999, shown as €199.80 per person) sit side by side as selectable cards. Standard is preselected, so the first click on the main button works.
- **Details:** name, email, company and job title carry the right browser autofill and mobile keyboard settings. Errors appear next to the field in plain words, your input is kept, and focus jumps to the first problem.
- **T-shirt and food:** both are dropdowns with sensible defaults (M, no preference).
- **Workshops:** three at €79 each. The two that run at the same time (OpenTelemetry and Rust) block each other, and the blocked one says why on the card. That way the clash can't be booked by mistake.
- **Promo:** `DEVDAYS20` takes 20% off the whole order, tickets and workshops. It's case-insensitive, Enter applies it, and a wrong code gets an error message. If you type a valid code and submit without pressing Apply, it applies on submit.
- **Total:** the order summary and the submit button both update as you choose.
- **After registering:** a ticket with a booking code like `NDD-7K3M-Q9XA`, plus a print/save button, an "Add to calendar" `.ics` download, and "Register someone else".

**Decisions to check**
- **Team ticket:** it's one booking with one shared code, and workshop seats are added for the registrant only. Say if you want workshops priced per team member instead.
- **Placeholder details I invented:** the dates (20–21 May 2027), Speicherstadt Hall in Hamburg, workshop titles and times, seat counts, and a "free cancellation until 20 April" line. Swap in your real ones.
- **Payment:** none is taken, and the page says so. Registering takes a simulated 0.9 s.
