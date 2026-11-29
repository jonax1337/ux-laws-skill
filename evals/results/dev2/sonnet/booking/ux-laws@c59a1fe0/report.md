`index.html` is in the current directory: one self-contained file with inline CSS and JavaScript, no external resources, and all data held in memory in the browser.

**How it works**
- **Service:** five radio cards showing duration and price. No service is preselected, so the button reads "Choose a service" until one is picked.
- **Stylist:** "Any available" is preselected. The list shows only the stylists who offer the chosen service: Amélie, Noor, Theo, Lena and Priya, each with a weekly day off.
- **Date:** the next 21 days in a scrollable strip. Sundays show as closed. Days a stylist is off, or that are fully booked, are dashed and labelled. The earliest open day is preselected.
- **Time:** sample availability that fits the service length, so a 120-minute colour needs four free half-hours in a row. Taken times are crossed out, and the cut-off is 6pm Monday to Friday and 4pm Saturday.
- **Details:** name, phone, email and an optional note.
  - Phone and email are checked when you leave the field or submit. Errors appear next to the field and focus jumps to the first one.
  - Spaces and dashes in the phone number are accepted, and the email is lower-cased.
  - Confirming shows "Confirming…" for a moment, then the confirmation.
- **Confirmation:** a booking reference such as `SM-AL3-2PS` and the full summary, including the assigned stylist, time range and total. The booked slot is then taken for the rest of the session. "Book another" keeps your contact details and shows your last reference.

**Choices you might not expect**
- If you change stylist and your date or time is no longer open, the page says so and moves you to the next open day. It never switches silently.
- The confirmation says "Call the studio on (555) 014-2290" and the footer shows "14 Linden Row". Both are invented, so replace them with your real details.

**Checks**
- I ran the UX audit at desktop and phone width on the first screen, the date and time step, the details step with and without errors, and the confirmation. All measured checks pass, including 44px touch targets, contrast and no sideways scrolling at 320px.
- Two things failed on the first pass: the labels on the phone and email fields sat too far from their inputs, and "Print or save" gave no visible reaction. I fixed both and re-ran.
- I checked the screenshots of the date and time step and the confirmation on a phone-sized screen, and both looked right.
- I did not test the rest by hand: the empty "no openings" state, the "no more times today" state and keyboard-only use.
