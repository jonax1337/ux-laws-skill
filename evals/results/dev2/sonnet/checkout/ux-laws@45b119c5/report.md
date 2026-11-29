I've built the four-step checkout as a single `index.html` in the current directory. It has inline CSS and JavaScript, no external resources, and runs on fake in-memory data. I only checked it with the UX audit script and by looking at screenshots; I never clicked through it myself in a browser.

**What's in it**
- **Cart:** four items (Monstera, Snake plant, Terracotta pot ×2, Golden pothos), each with its own inline SVG drawing, name, size, unit price and quantity stepper. Subtotal, shipping, VAT and total update as you change things.
- **Remove:** it shows an "Undo" row in the item's place instead of deleting outright.
- **Shipping:** all the fields you listed, plus a country-specific postal-code check. Standard (€4.90, free from €100) is preselected; Express is €12.90.
- **Payment:** card number grouped as you type with brand detection, MM/YY with the slash added for you, and a card checksum check. The CVC length adapts to the card brand and the expiry is checked against today's date.
- **Confirmation:** an order number, the item summary and totals, the delivery address and delivery dates, and the card brand with its last four digits.
- **Errors and back button:** errors appear under the field that caused them, and focus jumps to the first invalid one. The browser Back button steps back through the flow without losing anything you typed.
- **Style:** cream and forest-green with a serif heading font, using system fonts only.

**Test cards:** the payment step has a "Fill in a test card" button. A card ending in `0002` triggers a decline message so you can see the failure state.

**Things you might not expect**
- The VAT rate follows the shipping country (19–21% across six countries), and shipping is tied to the delivery choice.
- Express is never free. Standard is free from €100, and the cart shows a progress bar toward that.
- "Start a new order" on the last screen asks first, because it would discard the only copy of the order number.
- The confirmation doesn't claim an email was sent, because none was.

**Audit results:** 10 of 10 measured checks pass at desktop and phone width on the cart, shipping and payment screens. After my last fixes (a class-name clash and an "Opening print dialog…" reaction on the Print button) I re-ran the audit on the cart, shipping and payment screens only, not on the confirmation screen. Its one failure before those fixes was "Print receipt" showing no visible reaction in time.

**Not checked:** I haven't tested the decline path or the "Start a new order" confirmation by hand.
