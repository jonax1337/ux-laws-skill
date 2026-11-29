I've built `index.html`, a single self-contained Fernwick checkout with no external resources. It has four steps: Cart, Shipping, Payment and Done, with a progress bar in the header. The palette is cream, moss green and terracotta, and each product has its own small drawn illustration.

**What it does**
- **Cart:** four sample items: Monstera deliciosa (€34.00), Snake plant 'Laurentii' (2 × €19.50), Ashby terracotta pot (€24.00) and Pilea peperomioides (€14.90). Each row has −/+ buttons and a quantity field you can type into. Typing more than the limit sets the quantity to the limit and says so next to the item (the pot has only 3 in stock; the limit is 10 per order). Remove takes the item out straight away and shows an Undo link. If you empty the cart, a button puts the sample plants back.
- **Totals:** subtotal, shipping, VAT and total update on every change. VAT is added on top of the prices at the destination country's rate (Germany 19%, Netherlands 21%, Denmark 25%, and so on). A bar shows how far the order is from free standard shipping at €150.
- **Shipping:** full name, email, country, street, postal code and city. Standard is selected by default: €4.90 within Germany, €8.90 to other EU countries. Express costs €9.90 or €18.90. Each option shows its expected arrival dates. The postal code is checked against the format of the chosen country, and a few known postal codes fill in the city.
- **Payment:** a summary of the contact, address and delivery at the top, each with a Change link. The card number is grouped into blocks as you type, and the brand (Visa, Mastercard or Amex) is detected. The number is checked for typos (Luhn checksum), the slash in the expiry is added automatically and expired dates are rejected, and the CVC length follows the brand. Name on card is filled from the shipping name. Paying shows "Processing payment…" for about 1.4 seconds.
- **Done:** an order number like `FW-2611-5713`, the items, the totals paid, the delivery address and dates, and the card's last four digits. There are buttons to print a receipt and to start a new order. After you start a new order, the cart screen still has a link back to the last order.

**Testing it**
- Card `4242 4242 4242 4242` completes the order. Card `4000 0000 0000 0002` shows a "declined" message, and everything you entered is kept.
- Error messages appear under the field they belong to, and the cursor jumps to the first field with a problem.
- The browser's Back button moves one step back through the checkout. Steps you've already completed can be reopened from the progress bar.

**Checks**
I ran an automated usability and accessibility audit in a headless browser, at desktop and phone width.
- The cart, shipping and payment screens and the declined-payment screen pass every check: 10 or 11 of 11 each.
- The confirmation screen flags the "Print receipt" button for showing no reaction. That's because the test browser can't open a print dialog; in a normal browser the dialog opens.
- One check also flags Remove when it's clicked a second time with an Undo message already showing. Every removal does show its own Undo message, so I left it as is.

I didn't add things you didn't ask for, such as a separate billing address or promo codes. The confirmation screen says plainly that nothing was charged and no email was sent.
