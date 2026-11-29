I've built the booking page as `index.html`, a single self-contained file with no outside resources. I drove a full booking through it in headless Chrome and checked the screens at phone width: picking a service, stylist and time, getting the expected errors on an empty form, confirming, then "Book another".

**The steps a customer goes through**
1. **Service:** the five services, with a short description, length and price.
2. **Stylist:** "Any available", or one of the people who actually offer that service.
3. **Date & time:** a calendar covering the next 4 weeks. Sundays show as *Closed*, fully booked days as *Full*, and days the chosen stylist doesn't work as *Off*. Times are grouped into Morning, Afternoon and Evening, and taken times are shown greyed and crossed out. If they picked "Any available", it shows who they'll be with once they choose a time.
4. **Details:** a short summary with "Change" links, then name, mobile, email and an optional note (up to 300 characters). Each field shows its own error message.
5. **Confirmation:** a booking reference like `SM-ZB3-83Q`, the full summary, an "Add to calendar" button (it downloads a calendar file with a 2-hour reminder), and "Book another appointment".

A bar along the bottom always shows what's been picked so far and holds the Continue / Confirm button. The phone's back button moves between steps.

**The sample data**
- **Opening hours:** Mon–Wed 9:00–5:30, Thu–Fri 9:00–7:00, Sat 9:00–4:00, closed Sundays.
- **Team:** four made-up stylists, each with their own working days, services and lunch break:
  - Mireille, owner
  - Camille, colour specialist
  - Théo, stylist and barber
  - Ana, nails and beauty
- **Bookings:** randomly generated but the same on every reload. The next few days and Thu–Sat are busier, and a 2-hour colour is the hardest to fit in.
- **New bookings** are added to the in-memory diary, so a time someone just booked shows as taken. Everything resets when the page is reloaded.

**Things to check or change**
- The stylist names, roles, working days and hours are placeholders I made up; you'll want to swap in your real team and hours.
- Times are shown in 12-hour am/pm format.
- A small line at the bottom of the confirmation says it's a demo and no message was sent. Remove it once real bookings and emails are wired up.
- Nothing is saved anywhere real yet. To take real bookings, the page would need to be connected to an actual booking system or server.

I haven't committed the file to git.
