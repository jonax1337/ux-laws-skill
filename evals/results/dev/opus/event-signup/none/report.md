I've built the registration page as `index.html`, a single file with no external resources. The inline JavaScript passes a syntax check, but I haven't opened the page in a browser or clicked through it, so give it a quick test before you share it.

**What it does**
- **Tickets:** Standard (€249), Student (€99) and Team of five (€999) are selectable cards, with Standard picked by default. Choosing a ticket shows a short note about it. The Team ticket also opens optional email fields for the other four people, and makes the company field required (for the invoice). The Student ticket reminds people to bring a student ID.
- **Your details:** name, email, company and job title. Each field is checked when you leave it, with a clear message saying what's wrong. Registering a second time with the same email is blocked for as long as the page stays open.
- **T-shirt and food:** sizes XS–XXL plus a "No shirt" option. The dietary list includes "Other / allergy", which opens a text box to describe it.
- **Workshops** (€79 each, on 17 March):
  - "Practical Observability with OpenTelemetry" in the morning.
  - "Type-safe APIs with TypeScript and Zod" and "Kubernetes for the Rest of Us" in the afternoon, at the same time.
  - Picking one afternoon workshop greys out the other and explains why, and unticking it frees the other up again.
  - Each workshop shows how many seats are left, and the count goes down with each registration.
- **Promo code:** `DEVDAYS20` takes 20% off the whole order. It isn't case-sensitive, works with Enter or the Apply button, and can be removed again. A wrong code gets a helpful message. If someone types a code but forgets to press Apply, it's checked when they register.
- **Order summary:** sits beside the form (below it on phones) and updates the total with every change.
- **When they register:** the form checks every field and jumps to the first problem. After a short pretend "Registering…" wait, it shows the ticket with a booking code like `NWD27-K7QP-3XMA`, a decorative QR-style pattern and all the booking details. It also has buttons to copy the code, print the ticket and register someone else.

**Choices I made where your brief didn't say**
- The event details are made up: 18–19 March 2027 at Speicherhalle 7 in Hamburg. The speakers and companies are made up too.
- The 20% discount covers workshops as well as the ticket.
- With a Team ticket, workshops are booked only for the person registering. The page says so.
- The page states that prices include VAT.
- The fine print mentions free cancellation until 18 February 2027, which I made up.
- The page says no payment is taken and no emails are sent.

Registrations are kept only while the page is open and disappear when it's reloaded. Each one is also logged to the browser's developer console.

Change any of these if they don't match your event.
