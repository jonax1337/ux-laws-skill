I've written `index.html` in the current directory. It's one self-contained file with inline CSS and JavaScript, no external resources, and no build step. I haven't opened it in a browser or run any tests, so it's untested.

- **Tickets and form:** Standard (249 €), Student (99 €) and Team of five (999 €) are selectable cards. The form asks for name, email, company, job title, T-shirt size and dietary preference. Validation errors appear next to the fields and focus jumps to the first problem.
- **Workshops:** There are three at 79 € each. The two that overlap are OpenTelemetry (10:00–13:00) and Rust (11:00–14:00). Once you tick one, the other greys out with a note saying which workshop it clashes with.
- **Promo and total:** The order summary on the right updates as you go, and DEVDAYS20 (case-insensitive) takes 20% off. Wrong codes get a message, and an applied code can be removed.
- **Confirmation:** After registering you get a ticket with your details, a booking code like `NDD-7K2P-XQ4M`, a decorative barcode and a print button. A "Register another person" button resets the form. Nothing is stored beyond the open tab.

I had to make a few choices you didn't specify, so check they suit you:
- **Promo scope:** The 20% applies to the whole order, workshops included.
- **Team ticket:** The person registering is the team contact, and the page says names for the other four can be sent later. A workshop adds one seat.
- **Event details:** The dates (18–19 March 2027), the Hamburg venue, the workshop speakers and the 30-seat limit are all invented placeholders. Replace them with the real ones.
- **Demo notice:** The page says nothing is charged and no email is sent. Remove that line once it's connected to a real backend.
