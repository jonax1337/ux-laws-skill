I've built `index.html` in the current directory. It's one file with inline CSS and JavaScript, no external resources, and it runs entirely in the browser. I checked that the script parses, but I haven't opened it in a browser or tried the booking flow, so the layout and interactions are untested.

**How it works**
1. **Service:** the five services are shown with their duration and price.
2. **Stylist, date and time:**
   - **Stylists:** the customer picks "Any available" or a specific stylist. I made up four stylists (Amélie, Theo, Noor and Léa), each offering only some of the services, so the list changes with the service chosen. Please replace these with your real team.
   - **Dates:** a strip covers the next 21 days. Sundays are greyed out and marked "Closed", and fully booked days are crossed out.
   - **Times:** slots run every 30 minutes, from 9:00 to 18:00 on weekdays and 9:00 to 16:00 on Saturdays. Taken slots are struck through, and a slot only shows as free if the whole service fits before closing time. If the booking is for today, slots in the next hour or earlier are hidden.
3. **Details:** name, phone and email are checked before the booking goes through, and the note is optional.
4. **Confirmation:** a summary with a reference like `MIR-7K3QXP`. If the customer chose "Any available", it shows which stylist they were matched with.

**Sample availability and data**
- **Availability:** each stylist's day is generated from a fixed seed, so a given day looks the same every time you reload. Each stylist also has regular days off.
- **Bookings:** a new booking blocks that slot immediately. If someone books the same slot first, the customer is sent back to pick another time.
- **Persistence:** nothing is saved, so reloading the page clears new bookings.

**Look and feel:** the colours are blush, cream and sage, with a serif heading font. It's built for phones, with large tap targets and a bar at the bottom showing the current selection and the Continue button. All fonts are system fonts.

Prices are shown as "pay at the salon", which is my assumption. Change it in the confirmation step if that isn't how you take payment.
