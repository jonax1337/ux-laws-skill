`index.html` is in the current directory. It's one self-contained file with inline CSS and JS, no external resources, and all data lives in memory. I ran the UX audit on it, and it passes 10 of 10 measured checks at desktop and phone width.

**What it does**
- **Ticket:** Standard, Student and Team of five (999 EUR, 199.80 EUR per seat) are side-by-side cards. Standard is preselected, so the first click on Register works.
- **Details:** name, email, company and job title, each with autofill and the right keyboard type. Email is trimmed and lower-cased automatically.
- **T-shirt and food:** the T-shirt size starts empty, because a wrong size is costly. Each size shows a height guide, and Register says "5 fields need attention" and focuses the first one if you skip it. Dietary preference defaults to "No preference".
- **Workshops:** three at 79 EUR each. The two that run at the same time say so on the option, and picking one swaps out the other with a visible note.
- **Promo code:** `DEVDAYS20` takes 20% off the whole order, tickets and workshops. It accepts any letter case and shows an error for unknown codes.
- **Total:** the order summary updates on every change and the Register button shows the amount. On phones a total bar stays at the bottom.
- **Ticket:** after a short "Registering…" state, you land on a ticket with a booking code like `NDD-Y3T9-HDFX`. You can copy the code or print the ticket.
- **Register another person:** earlier tickets stay reachable under "Your bookings this session".

**Things I decided that you may want to check**
- The dates (20–21 May 2027, Hamburg), the workshop titles and times, and the seat counts are invented sample content.
- The page has no payment step, since you didn't ask for one. The total is shown, but nothing is charged.
- Whether the promo should also apply to workshops is my reading of your brief. Say so if it should only cover the ticket.

**What I checked**
- **Audit:** the same checks passed on the empty-submit error state and on a full registration through to the ticket screen.
- **Not checked:** I looked at the desktop screenshots of the error and ticket screens but not the phone ones, and I did not test with a screen reader or a very long name.
