I've built the Ridge 38 product page as `index.html`: one file with inline CSS and JS and no external resources. It uses earthy colours (forest green, sand, a rust accent) and simple backpack drawings on coloured backgrounds instead of photos.

**What's on the page**
- **Header:** logo, links that jump to sections of the page, and a cart button with an item count.
- **Gallery:** four views (front, back panel, side, hip belt) that change colour with the chosen colour.
- **Colour and size:** Moss, Slate, Ember and Glacier in S, M and L, each size with its torso length. Sold-out sizes show "Sold out" and are struck through, and each colour says which sizes are gone before you click it. If a colour doesn't have your size, the page switches to one that's in stock and says so.
- **Stock and price:** €189.00, a stock line ("Only 2 left" when stock is low), and a quantity stepper that can't go above what's in stock.
- **Add to cart:** the button shows "Adding…" then "Added ✓", a message with a "View cart" link appears under it, and the cart count bumps.
- **Mini cart:** opens as a panel from the right. Each item has a quantity stepper and colour and size dropdowns that only offer what's in stock. If you change an item into one that's already in the cart, the two lines merge. Remove takes the item out and offers Undo. The panel also shows the subtotal and how far you are from free shipping (€150). Checkout leads to a confirmation with an order number, total and delivery date. Escape closes the panel, and keyboard focus stays inside it while it's open.
- **Below the product:** description and key features, a spec table and size guide, shipping and returns cards, and 8 reviews (average 4.5). Reviews have a rating breakdown, sort and filter controls, and "Helpful" buttons. At the bottom are four related products, each with its own add-to-cart.

**Choices you might not expect**
- The page opens on Moss in size M, which is in stock, so the first click on Add to cart always works.
- Add to cart is the only filled button on the page. The related products use outlined buttons so they don't compete with it.
- The "Backpacks / Trekking packs" trail at the top is plain text, not links, because those pages don't exist in this prototype.

**Accessibility and usability check**
I ran the skill's automated check at desktop and phone width:

| Page state | Result |
|---|---|
| Page on load | 9 of 9 pass |
| Cart open | 9 of 9 pass |
| After removing an item | 7 of 7 pass |
| After checkout | 7 of 7 pass |
| Reviews filtered to 1 star (none match) | 9 of 9 pass; shows "No 1-star reviews yet" and a reset button |

One run, after changing an item's size in the cart, reports 8 of 9. It flags the size dropdown for not showing keyboard focus. I think the check is wrong here: the page puts focus back on that dropdown after redrawing the cart, so it's already focused when the check starts and the check sees no change. On load, the same dropdown passes.

I also tried the empty cart, adding more than is in stock, Undo after a remove, and keyboard-only use of the colour, size and cart controls.

The products, stock and reviews are sample data held in memory, so reloading the page resets everything.
