I've built the checkout as a single file, `index.html` (about 50 KB), with all CSS, JavaScript and SVG plant illustrations inline and nothing loaded from outside. I ran it in headless Edge and took screenshots: the full path from cart to shipping to payment to order confirmation works, validation errors show up, and the layout fits a 375px mobile screen. I haven't committed it to git.

**Cart**
- Four sample items: Monstera Deliciosa ($42), Calathea Orbifolia ($28.50), Snake Plant 'Laurentii' ($54) and a terracotta pot ($16 × 2). Each shows name, size, unit price and line total.
- You can change quantities with − / + or by typing a number. The limit is 10 per item, or less where stock is low; the Calathea shows "Only 3 left".
- Removing an item brings up an "Undo" message at the bottom. If you remove everything, the empty cart offers to restore the sample items.
- A progress bar shows how far you are from free standard shipping (orders over $120).
- The order summary next to the cart updates subtotal, shipping, tax (8%) and total on every change.

**Shipping**
- All the fields you asked for, checked when you leave a field and again on submit, with clear error messages. Postal codes are checked against the format for the chosen country (7 countries).
- Delivery options: Standard is $6.95 (free over $120, arrives in 4–6 business days) and Express is $16.95 (1–2 business days). Each shows the actual arrival dates.
- A "Fill with sample details" link fills the form for quick testing.

**Payment**
- A short recap of contact, address and delivery method, each with an Edit link back to shipping.
- The card number formats itself as you type and shows the card type (Visa, Mastercard, Amex). It's checked for valid digits, the expiry must be in the future, and the CVC must be 3 digits (4 for Amex).
- The pay button shows the total ("Pay $169.02") and a short fake "Processing…" spinner.
- Test cards are listed on the page: `4242 4242 4242 4242` succeeds and `4000 0000 0000 0002` shows a "card declined" message.

**Done**
- An order number like `FW-26470184`, the shipping address, delivery method with arrival dates, which card was used and the amount charged, plus an itemised summary.
- "Continue shopping" starts over with a fresh cart.

**Throughout**
- The step bar at the top lets you click back to any step you've already completed.
- It works with the keyboard alone, and screen readers announce errors and changes.
- The look is cream paper with forest-green and terracotta colours and serif headings.

Prices are in US dollars with a flat 8% tax. If you'd rather use euros or a different tax rate for each country, that's a quick change.
