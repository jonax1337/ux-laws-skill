I've built `index.html`: the Ridge 38 product page in one self-contained file with no external resources. I ran a scripted click-through in headless Chrome and every step behaved as expected. I haven't reviewed how it looks on screen, so open it in a browser and check the layout and visual feel yourself.

**Choosing and buying**
- **Colours:** Fjord Blue, Moss Green, Ember Orange and Granite Grey. Picking one recolours the main image and the four thumbnail views (front, back panel, side, on the trail). The placeholders are simple drawn backpack shapes on coloured backgrounds.
- **Sizes:** S/M, M/L and L/XL, with stock tracked separately for every colour and size. Fjord L/XL, Moss S/M, Ember M/L and Ember L/XL are sold out; they show as crossed out and can't be chosen. If your chosen size is sold out in a colour you switch to, the size is cleared and a short message explains why.
- **Stock messages:** "In stock", "Only 2 left" or "already in your cart".
- **Price and quantity:** €189.00. The quantity can't go above the stock or a limit of 5 per order, and that includes what's already in the cart.
- **Add to cart:** if no size is chosen it shows "Please choose a size". Otherwise it adds the item, updates the cart count in the header and opens the mini cart. Adding the same colour and size again adds to the existing line.

**Mini cart**
- Each line has a thumbnail, its price, quantity buttons and a "Remove" link that can be undone.
- Backpack lines also have a colour/size dropdown, so you can change the variant from the cart. If that matches a line you already have, the two are combined, within the stock limit.
- It shows the subtotal and how much more you need to spend for free shipping (over €99).
- It closes with Esc or by clicking outside it, and keyboard focus stays inside while it's open.
- "Go to checkout" only shows a message saying this is a demo shop.

**Below the product**
- **Navigation:** a bar that stays at the top as you scroll and highlights the section you're in.
- **Description:** text plus a list of key features.
- **Specifications:** a table and a size guide; the "Size guide" link next to the sizes jumps there.
- **Shipping and returns:** delivery, returns, and repairs and warranty.
- **Reviews:** eight reviews averaging 4.1 stars, with a bar for each star rating that you can click to filter by. You can sort by newest, most helpful, highest or lowest, mark a review as helpful, and see a summary of how reviewers say it fits.
- **Related products:** trekking poles, a merino base layer, a 2 L hydration bladder and a dry bag set. Each has an "Add" button that puts it straight into the cart.

**Look:** earthy colours (dark wood, pine green, orange) on a paper-textured background, faint map-contour lines on the main image and slab-style headings.

The cart and everything else are kept only in memory, so a page reload empties the cart and resets stock. I haven't committed anything to git.
