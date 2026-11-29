I've built the registration page as `index.html` in the current directory. It's one file with inline CSS and JavaScript and loads nothing from outside. I tested it in a headless browser at desktop and phone width, and every measured check passed in each state I tried: the empty form (11/11), with the promo code applied (12/12), on the ticket screen (7/7), and when someone registers a second person with an email that's already used (10/10).

**What's on the page**
- **Tickets:** Standard 249 EUR, Student 99 EUR and Team of five 999 EUR, side by side. Standard is selected when the page opens.
- **Attendee details:** name, email, company and job title. Company and job title are marked optional, and for a Student ticket the company field reads "University or company".
- **T-shirt and food:** sizes from XS to XXL with chest widths, plus a "No shirt" option. Dietary preference starts at "No restrictions".
- **Workshops** (79 EUR each, all on Thursday 11 March, the day before the talks):
  - **Morning (09:00–12:30):** OpenTelemetry and TypeScript APIs. These are the two that run at the same time, so they're a pick-one choice with "No morning workshop" as the third option. It's impossible to book both.
  - **Afternoon (14:00–17:30):** Postgres performance, as a separate checkbox.
  - Each workshop shows how many seats are left.
- **Order summary and total:** these update on every change, showing the VAT included and the button reads "Register and pay 199.20 EUR".
  - The promo code ignores letter case and spaces, so "devdays20" works. `DEVDAYS20` takes 20% off the ticket and workshops.
  - A wrong code gets a plain message under the field.
  - "Remove code" can be undone with one click.
- **Ticket screen:** after a short "Registering…" wait (simulated), people see their ticket with a booking code like `NWD27-K7P-QX4` and a decorative check-in pattern. They can copy the code, print the ticket, or register another person.

**Behaviour you might not expect**
- **Missing information:** a line under the button says what's still needed, such as "Still needed: your name, email, T-shirt size." If someone submits anyway, the error appears next to each field that needs fixing and the page moves to the first one.
- **No guessed T-shirt size:** it's the only required choice left empty at the start.
- **Duplicate emails:** registering a second person with an email that's already been used gives an error that shows the earlier booking code.
- **Earlier tickets stay reachable:** after "Register another person", previous tickets in the same browser session are still linked at the top of the form.
- **Team tickets:** the person registering holds the first pass. The page says they'll be sent a link later to name the other four people.

**Things to check or change**
- **Pricing on Team tickets:** workshops are charged for one seat only, not for all five people.
- **Placeholder content:** the venue, speakers, dates, the payment-by-invoice wording, the cancellation deadline and `tickets@northwind-devdays.dev` are all made-up sample content. Swap in your real details.
- **Storage:** registrations are kept in memory only, so reloading the page clears them.

I also checked with long names and on a phone-width screen.
