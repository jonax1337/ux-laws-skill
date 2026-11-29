The registration page is done: `index.html` is one self-contained file with no external resources. Open it straight in a browser.

**What it does**
- **Tickets:** Standard (249 EUR, selected when the page opens and marked "Popular"), Student (99 EUR) and Team of five (999 EUR). Choosing the team ticket adds an optional section for four teammates' names and emails, which they can also add later.
- **About you:** name, email, company and job title. The browser can fill these in automatically. I made company and job title optional, since students may not have either.
- **T-shirt and food:** sizes XS to 3XL plus "No T-shirt", with a size guide. Dietary choices are none, vegetarian, vegan, gluten-free and "Other / allergies"; picking "Other" opens a text field for details. Neither size nor diet is chosen for the person, because a wrong guess there costs more than a click.
- **Workshops:** three at 79 EUR each, showing time, room, trainer and seats left. The Rust and OpenTelemetry workshops run at the same time, and both cards say so before anyone clicks. If someone ticks the second one, the first is swapped out and a note explains why.
- **Promo code:** DEVDAYS20 works in any letter case and with stray spaces. It applies as you type, and an invalid code gets a plain explanation next to the field.
- **Total:** updates live in the order summary, next to the submit button and in a bar fixed to the bottom of the screen on phones.
- **Errors:** an empty or invalid field gets a message right next to it, plus a list at the submit button with links to each problem. The cursor jumps to the first problem, and nothing typed is lost.
- **Already registered:** the fake data has one existing booking, so registering with `linus.berg@example.org` shows a "this email already has a ticket" error with that booking code.
- **Submitting:** the button shows "Registering…" for about a second, then the ticket appears. It shows name, role, ticket type, T-shirt, food, workshops with times, team, total with the discount, and a booking code like `NDD27-NTJ7-T78A` next to a decorative check-in code (not a scannable QR code).
- **After registering:** you can print or save the ticket as a PDF, copy the booking code, or register another person. Starting another registration keeps earlier tickets listed under "Registered in this session", and keeps the ticket type, workshops and promo code (with a note saying so).

**Testing:** I ran a browser accessibility and usability check at desktop and phone widths. On the empty form all 11 checks pass, covering button and tap-target sizes, text contrast, labels, keyboard focus, error messages and no sideways scrolling on narrow screens. I also ran it on the ticket screen after a filled-in team registration with a long name, both day-1 workshops (testing the swap) and the promo code, and all 7 checks that apply there pass. I looked at screenshots at both widths too.

The sample event details (13–14 May 2027, Kesselhaus Hamburg, the trainers, the 1 April cancellation deadline, `tickets@northwind-devdays.example`) are invented placeholders, so swap in your real ones.
