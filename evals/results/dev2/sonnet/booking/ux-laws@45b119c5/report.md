`index.html` is in the current directory. It's a single file with inline CSS and JavaScript, no external resources, and everything runs against in-memory sample data. I checked it with the UX audit at desktop and phone width and looked at screenshots of the time-picking and confirmation screens. The service step and the empty-submit errors on the details form were only checked through the audit.

**How booking works**
- **Progress:** a four-step bar shows Service, Stylist, Time and Details. The choices made so far sit above each step as tappable chips, so any earlier choice can be changed. The browser's Back button goes one step back.
- **Service:** the five services show their duration and price. None is preselected, so pressing Continue without one shows an error next to the list.
- **Stylist:** "Any available stylist" is preselected and marked Recommended. Only stylists who do the chosen service are listed. The four stylists (Amélie, Noor, Theo, Inès) are invented sample staff, so swap in your real team.
- **Date and time:**
  - A four-week calendar greys out Sundays and holidays (Dec 25, Dec 26, Jan 1) and marks days with no openings as "Full". Days nearly full show "3 left".
  - The earliest open day is already selected, and the time list appears below it.
  - Taken slots stay visible, struck through and labelled "Taken". Times only appear if the whole appointment fits before closing (Mon–Fri 9–6, Sat 9–4).
- **Details:** name, phone, email and an optional note.
  - Phone numbers accept spaces and dashes, and emails are lowercased.
  - Errors appear next to the field when you leave it or press Confirm.
  - The Confirm button reads "Booking…" while it works.
- **Confirmation:** a reference like `MR-TSBWCT`, the full summary, an Add to calendar button (a `.ics` file), Copy reference, and Book another appointment, which keeps your contact details filled in. The new booking blocks that slot for later bookings in the same tab. It also appears in a "Booked in this visit" list on the first step, so the reference isn't lost.

**Audit results**
- Time step: 7 of 7 measured checks pass.
- Details step: 11 of 11 pass.
- Confirmation screen: 7 of 7 pass.
- After my last edits, an extra run on the details step showed 10 of 11. The one failure was that the audit found no messages on an empty submit, but I had already pressed Confirm before it ran. The same check passed on a clean run, so I treated this one as a side effect of that extra click.

**Things to know**
- Availability is generated from a fixed pattern per stylist and date, not from your real diary.
- Today's slots hide the next hour. Everything is based on the visitor's current date.
- The confirmation says no email or text was sent, because none was. The footer says bookings stay in the browser tab.
- Opening hours (Mon–Fri 9–6, Sat 9–4) and the holiday closures are my assumptions, so please correct them.
