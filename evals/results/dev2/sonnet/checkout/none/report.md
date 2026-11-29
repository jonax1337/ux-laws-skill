I built the checkout flow as a single `index.html` in the current directory. It has inline CSS and JavaScript, no external resources, and all data lives in memory. I haven't opened it in a browser, so none of it has been exercised by hand. The only check I ran was a Node syntax check of the script, which passed.

**Flow**
- **Cart:** four sample items (Monstera, Snake plant, a terracotta pot, Pilea). Each shows name, size, unit price and quantity.
  - You can change quantities from 1 to 10 or remove an item, and removal has an Undo.
  - Subtotal, shipping, 8% tax and total update on every change.
  - A progress bar shows how far you are from free standard shipping (orders over $75).
- **Shipping:** full name, email, street, city, postal code, country, and a choice of standard ($5.90, free over $75) or express ($14.50). Switching delivery option updates the total straight away.
- **Payment:** card number, expiry, CVC and name on card. The card number and expiry format as you type.
  - Fields are checked as you go, including a card-number checksum and an expired-card check.
  - Card `4242 4242 4242 4242` succeeds. `4000 0000 0000 0002` simulates a decline.
- **Done:** an order number (`FW-######`), shipping address, delivery estimate, card last four, line items and totals. "Start a new order" resets everything.

**Look and accessibility**
- **Look:** a cream, moss-green and terracotta palette with a serif heading font. The plant and pot thumbnails and the logo are drawn as inline SVG.
- **Accessibility:** it's laid out for mobile and keyboard use, with screen-reader announcements for cart and total changes.

Things I decided for you, which are easy to change near the top of the script:
- Currency is USD.
- Tax is a flat 8% regardless of country.
- Postal-code checking is loose.
