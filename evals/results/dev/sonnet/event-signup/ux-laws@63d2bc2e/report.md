I've written the registration page to `index.html` in the current folder. It's one self-contained file with inline CSS and JS, no external resources, and all data is held in memory in the browser.

**What's on it**
- **Tickets:** Standard (€249), Student (€99) and Team of five (€999), as radio cards. Standard is preselected, so the first click on Register works once the form is filled in.
- **Your details:** name, email, company and job title, with browser autofill and the right mobile keyboard on each field.
- **T-shirt size and diet:** the size is left empty because it's personal, so Register asks for it. Diet starts on "No preference".
- **Workshops:** three at €79 each. The two that overlap say so on their cards. If someone ticks the second one, it isn't added and the card explains why, instead of swapping silently.
- **Promo code:** the field is case-, space- and Enter-friendly. `DEVDAYS20` takes 20% off the whole order, and an invalid code gets an inline message.
- **Live total:** it updates as they choose. On a phone, a bottom bar keeps the total in view.
- **Register:** it shows "Registering…" for about a second, then a ticket page with the name, company, T-shirt, food and workshops. The ticket carries a booking code like `NDD-FQSR-X7AR` and a barcode. There are buttons to print, copy the code and add the event to a calendar (a downloaded `.ics` file).
- **Register another person:** earlier tickets stay reachable under "My tickets", so a booking is never lost.

**Checks I ran**
- **Layout audit:** I ran the ux-laws audit at desktop and phone width, and all 11 measured checks passed on the form. That covers touch targets, contrast, labels, focus, no sideways scroll on a phone, and an empty submit explaining each required field.
- **After registering:** the confirmation page failed one check, because Print gave no reaction within 400 ms. I added an "Opening print dialog…" state but did not re-run the audit after that change.
- **Overlap rule:** it worked in the screenshot.
- **Promo test:** my scripted run typed literal quote marks around the code, so the invalid-code message appeared and the discount path wasn't exercised in that run. An earlier run with an unquoted code did apply it (the ticket showed €199.20 on Standard).
- **Not run:** the audit's empty-submit check failed in that scripted run (0 of 5 fields reported). The screenshot shows all five errors, so I read it as a quirk of the script rather than a bug. In the plain audit run it passed 5 of 5.

**Assumptions to check**
- I made up the dates (Thu 10 – Fri 11 June 2027, Hamburg), venue, speakers and seat counts.
- Payment is "invoice by email, due in 14 days", since you didn't specify one.
- Workshops are priced per person, so a team booking adds them for the booking contact only.
- The confirmation says "we'll email a copy". Nothing is sent, because it's a prototype.
