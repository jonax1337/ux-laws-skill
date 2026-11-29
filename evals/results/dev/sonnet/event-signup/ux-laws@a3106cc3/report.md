The registration page is built as a single `index.html` in the current directory, with inline CSS and JS and no external resources. The UX audit passes 11 of 11 measured checks at desktop and phone width. I only ran the audit on the page as it loads. I did not click through the registration flow or the confirmation screen in a browser.

**What's on the page**
- **Ticket:** Standard (€249, preselected and marked "Most popular"), Student (€99) and Team of five (€999). The Team card notes the €246 saving over five single tickets.
- **Your details:** name, email, company, job title, T-shirt size and dietary preference. The fields carry the right `autocomplete` and keyboard hints. Students are told to enter their university and course in the company and job title fields.
- **Workshops:** three at €79 each. Two run at the same time (Thu 14:00–17:00), so choosing one swaps out the other and says so. Each of those cards also notes the clash up front.
- **Promo code:** `DEVDAYS20` takes 20% off the whole order. It's case-insensitive and can be removed again.
- **Order summary:** it lists line items, the discount and the total, and updates as you go. On a phone it sits after the form, with a small sticky total bar that links to it.
- **After registering:** the submit button shows "Registering…" for about a second, then a ticket appears. It has the attendee, ticket type, workshops, T-shirt, diet, amount paid, a booking code like `NDD-7K3F-92QX` and a decorative QR-style graphic. You can copy the code, print or save the ticket, or register another person.

**Decisions you might not expect**
- Errors appear next to the field, keep what was typed, and focus moves to the first invalid field.
- The submit button is never disabled. A promo code that is typed but not applied is checked on submit, so it isn't silently ignored.
- Field hints sit under each input rather than between label and input. The audit flagged labels as closer to the wrong field, and this fixed it.

**Things I invented**
- The conference dates (18–19 March 2027), the Pier 7 Hamburg venue, the workshop titles and speakers, and the "doors open 08:30" line are placeholders. Please replace them with your real details.
- The confirmation says "We'll email a copy", but nothing is actually sent.
- A Team of five ticket is booked by one contact person, and workshops are added for that person only.
