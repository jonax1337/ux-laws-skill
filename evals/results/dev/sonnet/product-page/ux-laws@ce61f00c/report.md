I've built the Ridge 38 product page as one self-contained `index.html` in the current directory. It has inline CSS and JS, no external resources, and runs on fake in-memory data.

**What's on the page**
- **Options:** Four colours and three sizes (S, M, L). Each colour has one sold-out size, and the sizes update when you change colour. Sold-out and "Only 3 left" labels show on the options before you click them.
- **Price and quantity:** The price is €189.00. The quantity stepper is capped by stock or 10 per order.
- **Mini cart:** It is a slide-in drawer from the header cart button. You can change quantities, remove an item, and see the subtotal and a free-shipping progress line.
- **Below the fold:** Description, specs, shipping and returns, eight reviews with a rating summary and a sort control, and four related products. Each related product has its own Add to cart button.
- **Look:** Forest green, topo-line placeholders with a pack drawn in the selected colour, and a condensed system font. No photos or web fonts.

**Choices you might not expect**
- **Colour:** Moss Green is preselected. **Size** starts empty because a wrong size is costly. The button reads "Choose a size". Pressing it shows the error next to the size picker and moves focus there.
- **Removing an item:** It happens at once with an Undo link, instead of a confirmation dialog.
- **Capped quantities:** The page says so at the control, for example "Only 3 available in this size, so we set it to 3."
- **Checkout:** The drawer's Checkout button leads to a fake order confirmation, labelled as a demo.
- **Navigation:** There is no search or navigation menu, because I didn't want links that go nowhere.

**Checks**
- The UX audit's measured checks pass: 9 of 9 on the page, and 6 of 6 with the drawer open. It first flagged the small rating link, which I enlarged.
- The audit's drawer run used guessed selectors and may not have reached the open drawer, so I clicked through the flows with a separate Playwright script.
- That script covered the size error, the sold-out size being disabled, the quantity cap, add to cart, a related item, the stock limit in the cart, remove with undo, checkout, and a drawer screenshot at 390 px. It logged no console errors.
- I did not check the phone-width layout of the rest of the page beyond the audit, and I haven't tried the drawer's keyboard focus and Escape behaviour by hand.
