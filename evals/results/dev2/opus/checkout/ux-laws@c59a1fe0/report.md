The Fernwick checkout is built as a single `index.html` in the project folder. It has no external resources, so you can open it straight in a browser. I clicked through all four steps with the automated UX audit at desktop and phone width, and every measured check passes on every step, including a declined card. After the last fixes I re-ran the audit on the cart, order-done and declined-card screens but didn't look at those screenshots again.

**What's in it**
- **Cart:** four sample items: Monstera Deliciosa, Golden Pothos, Snake Plant ‘Laurentii’ and a terracotta pot. Each shows its name, size, unit price and line total. You can change quantities with − / + or by typing a number. Removing an item happens straight away and an **Undo** link appears, instead of a confirmation popup. If the cart is emptied, a button brings the sample items back.
- **Totals:** subtotal, shipping, 8% tax and total update live. Standard shipping is $5.95 and free over $75; express is $14.95.
- **Shipping:** full name, email, street (plus an optional apartment line), city, postal code, a country list and the delivery choice. Standard is selected by default, marked "Most chosen", and both options show an estimated arrival date.
- **Payment:** card number, expiry, CVC and name on card. The name on card is pre-filled from the shipping name. The order summary and the shipping address stay visible beside the form, and the button reads "Place order · $128.52". Placing an order shows a "Placing order…" state for about 1.4 seconds.
- **Order done:** an order number (like `FW-2611-4821`), the email it was "sent" to, delivery estimate, address, the card's last four digits, the itemised summary, and buttons to print or start a new order. After you start a new order, the last order stays reachable from the cart.

**Choices you might not expect**
- **Errors:** each message appears under the field that caused it and says how to fix it. The cursor jumps to the first problem. Checks run when you leave a field or submit, not while you type.
- **Forgiving input:** card numbers can be typed with or without spaces or dashes and are checked as real card numbers (a checksum test). "0828" is accepted as an expiry and formatted to 08/28.
- **Quantity limits** are shown up front ("Only 3 left", "Max. 10 per order"). If someone types more than the limit, the number is lowered and a note next to it says so.
- **Test cards:** `4242 4242 4242 4242` succeeds, and `4000 0000 0000 0002` shows a declined-payment message that says nothing was charged and keeps what was typed. These are listed on the payment screen.
- **Going back** between steps never loses what was entered.
- **Look:** cream and deep-green colours with terracotta accents, a serif for headings, and simple drawn plant and pot images in place of photos.

Prices are in US dollars and the tax is a flat 8%. If Fernwick sells in euros with VAT included in prices, both can be changed at the top of the script.
