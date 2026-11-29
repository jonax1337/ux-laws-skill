I've written the Ridge 38 product page to `index.html` in the current directory. It's one self-contained file with inline CSS and JS and no external resources. I only checked that the JavaScript parses; I haven't opened the page in a browser or clicked through it, so the behaviour below is untested.

- **Gallery:** the placeholders are SVG backpacks in the selected colour, with four views (front, back, side, detail). The colour changes when you pick a swatch.
- **Colours and sizes:** there are four colours (Pine Green, Granite Grey, Ember Orange, Glacier Blue) and three sizes (S, M, L), each with its own stock level. Sold-out sizes are greyed out, struck through and disabled. A colour that's sold out in the chosen size is crossed out on its swatch. If you pick a colour that's sold out in your current size, the size switches automatically and a message says so. Low stock shows "Only N left".
- **Price and quantity:** the price is €189. The quantity is capped at the remaining stock minus what's already in the cart.
- **Mini cart:** it's a slide-in panel with the item count in the header. You can change quantities with +/− or by typing, and remove lines. Removing a line or emptying the cart shows a toast with Undo. It shows the subtotal and a free-shipping progress bar towards €150. Checkout is a stub that just shows a message.
- **Below the fold:**
  - Description and a specs table.
  - Shipping and returns cards.
  - Eight reviews with ratings, an average, a distribution chart and sorting.
  - Four related products with an add-to-cart button, which also feeds the mini cart.
- **Look:** forest green, sand and ember orange, with a slab-serif heading stack and topographic-style placeholder backgrounds. It's responsive, and it respects reduced-motion settings.

All data lives in memory, so a reload resets the cart and stock. I wrote the shop address, shipping prices and return terms myself as sample content, so replace them with your real ones.
