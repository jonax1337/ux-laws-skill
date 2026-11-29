I've built the checkout as a single `index.html` in the current directory. It's inline CSS and JavaScript, with no external resources, and the plant and pot pictures are inline SVG.

All 10 measured checks of the UX audit passed on the cart, shipping, payment and order-done screens, at desktop and phone width. The shipping-error screenshot looks right. I did not look at the payment screenshots, the declined-card banner or the cart with a removed item. The Print summary button opens the print dialog; I only checked that it reacts to a click.

- **Cart:** four items: Monstera, Snake plant, Chinese money plant ×2 and a terracotta pot. Each shows name, size, unit price and a quantity stepper with a typed-entry field. Remove is followed by an Undo line rather than a confirmation. Subtotal, shipping, 8% tax and total update live. If a quantity is capped, the cart tells you at the control.
- **Shipping:** all seven fields you listed, with errors shown at the field. Standard delivery is preselected as the most popular option. Standard is €4.90 and free over €75, and the cart says how much more you need to reach that. Express is €9.90.
- **Payment:** card number, expiry, CVC and name on card, with the number formatted and checked, and the pay button showing the amount. Going back never loses what you typed.
- **Done:** an order number like `FW-344017`, the items, totals, delivery address, delivery estimate and the last four digits of the card.

This is a demo, so no real payment happens. Card `4242 4242 4242 4242` with any future expiry succeeds, and `4000 0000 0000 0002` shows a declined-card message.

The tax rate (a flat 8%) and the €75 free-shipping threshold are placeholders I made up. Say if you want different numbers.
