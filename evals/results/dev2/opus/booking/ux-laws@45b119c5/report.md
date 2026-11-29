I've built the booking page for Salon Mireille. It's one self-contained file, `index.html`, in the current folder: no external fonts, scripts or images, and it opens straight from disk. I ran it in a headless browser at desktop and phone width, stepping through all five screens. Every measured check passed on each screen, including touch target size, text contrast, no sideways scrolling at 320 px, keyboard focus, visible labels and error messages.

**The flow:**
1. **Service:** your five services in two groups, Hair and Nails. Each has its own drawn icon, a short description, the length and the price. Women's cut is marked "Most booked", and Colour and tone notes the 48-hour patch test for new clients.
2. **Stylist:** "Any available" is chosen by default. Only staff who do the chosen service are listed: Mireille, Ana, Théo, and Lena for manicures. Each card shows the person's next free time and the days they're not in.
3. **Date and time:** a calendar of the next 5 weeks. Sundays are shaded as closed, and each day is marked as available, a few left, or fully booked. Each time slot shows whether it's free or taken. The first day with free times is selected to start with.
4. **Details:** name, phone, email and an optional note (up to 300 characters). Errors appear under the field that caused them. Phone numbers are accepted with spaces, dashes or brackets and are tidied to (503) 555-0123 format.
5. **Confirmation:** a booking reference like `SM-ENQGSQ` with a copy button, the full summary, an "Add to calendar" file download and "Book another appointment".

**Sample availability:**
- It's generated fresh from today's date each time the page loads, but stays the same for a given day.
- Hours: Mon–Wed 9–6, Thu–Fri 9–8, Sat 9–4, closed Sundays.
- Each stylist has a lunch break and a regular day off. Saturdays and the next few days are busier, and three days are fully booked across the salon.
- Once a booking is made, that slot shows as taken for the rest of the session.

**Choices you might not expect:**
- The service step doesn't pre-select anything. The button reads "Choose a service" until one is picked.
- With "Any available", the booking goes to whichever free stylist has the lightest day, and the confirmation says who.
- Your choices so far stay in a summary panel, and each can be changed from there. The phone's Back button goes back one step.
- After booking another appointment, earlier booking references stay listed and the customer's contact details are filled in again.
- The confirmation doesn't say an email was sent, because the page doesn't send one.

The address (218 Linden Street) and phone number ((503) 555-0142) are placeholders, so please replace them with the salon's real ones. As you asked, nothing is saved: bookings vanish when the page is reloaded. Taking real bookings would need a server behind the page.
