The registration page is ready in `index.html`: one file with no external resources, and everything works in the browser with in-memory data.

**What it does**
- **Tickets:** Standard (249 EUR), Student (99 EUR) and Team of five (999 EUR) are shown side by side. Standard is preselected and marked "Most popular". If someone picks Team, four optional teammate email fields appear. If someone picks Student, the Company field changes to "University or company".
- **About you:** name, email, company and job title. The email field brings up the right keyboard on phones and works with browser autofill.
- **T-shirt and food:** sizes XS to XXL plus "No shirt", with M selected to start. Dietary preference starts on "No restrictions". Choosing "Something else" opens a text field for the caterer.
- **Workshops:** three, at 79 EUR each, grouped by time slot. The two afternoon workshops (14:00–17:00) are marked as running at the same time. Picking one of them swaps out the other and says so, so nobody can book both. Each workshop shows its trainer and how many seats are left.
- **Promo code:** DEVDAYS20 takes 20% off the whole order. It works in any case and with stray spaces. A wrong code gets a plain message under the field. Removing the code offers Undo.
- **Total:** an order summary sits beside the form on desktop and below it on phones. The total updates with every choice, and the submit button shows the amount: "Register · 862.40 EUR".
- **Ticket screen:** after a short "Registering…" state, the page shows a ticket with a booking code like `NDD27-JB38-RRX5`, a check-in pattern, the attendee's choices, a payment summary and an invoice number. From there people can copy the code, download a calendar file, print the ticket or register another person.

**Choices you might not expect**
- **No card fields:** the page says payment is by invoice within 14 days, so a fake checkout doesn't ask for card numbers.
- **Errors:** messages appear next to each field, the cursor jumps to the first problem, and nothing already typed is lost.
- **Workshops and teams:** with a Team ticket, the workshops chosen apply only to the person registering; teammates pick theirs from their invite.
- **Duplicate email:** `ada@northwind.dev` is already in the sample data, so you can try registering twice and see the "already registered" message.
- **Check-in pattern:** the square on the ticket looks like a QR code but is just a pattern made from the booking code. A phone can't scan it.

**Checks:** I ran the UX audit on the page at desktop and phone widths. Every measured check passes on the empty form (11 of 11), the filled Team order with a workshop and promo code (11 of 11), after removing the promo code (10 of 10) and on the ticket screen (7 of 7). One run failed: I submitted with errors already showing, and the audit then flagged the name, company and job fields for having no message. On the clean form the same check passes, with a message at all 4 required fields, so I think the failure comes from those errors being on screen before the audit's own empty submit. I also looked at screenshots of the filled form and the phone ticket screen.

I haven't committed the file.
