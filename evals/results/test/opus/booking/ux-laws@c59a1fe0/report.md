I've built the booking page as a single file, `index.html`, with all styles and scripts inside it. It works offline in the browser against made-up in-memory data. I ran an automated accessibility and usability check on the screens at desktop and phone widths, and every measured check passes: 8 of 8 on choosing a service, 8 of 8 on choosing a time, 11 of 11 on the details form and 7 of 7 on the confirmation. That covers tap-target sizes, text contrast, labels, keyboard focus, error messages and fitting a narrow phone screen. My last change, making the booking reference print larger on the confirmation screen, was a small styling fix and I didn't re-run the check after it.

**How a booking works:**
1. **Service:** the five services, each with its length and price. A bar fixed to the bottom of the screen shows what's chosen. If someone taps Continue without picking, a message appears under the list.
2. **Stylist, date and time:**
   - **Stylists:** "Any available stylist" is chosen by default. Only stylists who offer the chosen service are listed, each with their day off.
   - **Dates:** a scrolling row covers the next three weeks, and each day says "Closed" (Sundays), "Not in", "Full" or how many times are free. The first day with a free time is already selected.
   - **Times:** free and taken slots are grouped into morning, afternoon and evening. Taken ones are dashed, crossed out and labelled "Taken". A start time only appears if the whole appointment fits before closing.
3. **Your details:** name, mobile, email and an optional note. The appointment summary sits above the form with a "Change" link. Phones fill these fields in automatically and show the right keyboard. Spaces, dashes and capital letters are accepted in phone numbers and emails. Mistakes are explained under the field they belong to, once the customer leaves the field or presses Confirm, and nothing they typed is lost.
4. **Confirmation:** "You're booked in, [first name]!" with a reference like `SM-9Q7-KYC`, the full summary, an "Add to calendar" download and "Book another appointment". Booking another keeps their contact details, and earlier references from the same visit stay listed.

**The sample availability:**
- **Stylists:** Mireille (cuts, colour, blow-dry), Theo (cuts and barbering), Ana (colour specialist) and Lena (manicures only). Each has their own working days and hours.
- **Opening hours:** late opening on Thursdays to 8pm, Saturdays until 4pm, closed Sundays. The hours are printed in the footer.
- **Existing bookings:** generated so they look the same every time the page loads, with lunch breaks and days that get busier the closer they are.
- **Today:** times starting less than an hour from now aren't offered.
- **After booking:** the slot is added to the in-memory bookings, so it then shows as taken for that stylist.
- **If "any available":** the least busy free stylist is assigned and named on the confirmation.

**Things to check:**
- **Messages that aren't true yet:** there's no real backend, so nothing is actually emailed or texted. The confirmation still says "We've sent a confirmation to…" and promises a text reminder the day before. You may want to soften that wording until a real system is connected.
- **Made-up contact details:** I invented the address (14 Linden Lane) and phone number ((555) 014-2290). Please replace them with your own.
- **Ready-made fallbacks:** when a chosen stylist has no free times, there's a "Show any available stylist" button. If a slot is taken at the last moment, the customer is told and their details are kept.
