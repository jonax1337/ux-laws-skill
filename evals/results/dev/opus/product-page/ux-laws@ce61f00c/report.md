I've built `index.html`: the full product page for the Ridge 38 in one self-contained file, with no external resources. Everything runs in the browser on fake in-memory stock and cart data.

**What's on the page**
- **Images:** coloured SVG placeholders with four views (front, back, side, detail). They take on whichever colour is selected.
- **Colours:** Fjord Blue, Moss, Ember and Slate. Each one says which sizes it has ("All sizes", "Only M, L").
- **Sizes:** S, M and L, labelled by back length. Sold-out combinations are struck through and marked "Sold out in this colour" before anyone clicks; in the sample stock these are Moss S, Ember L, Slate S and Slate M. Combinations with little stock say "Only 3 left".
- **Price and quantity:** €189 and a quantity stepper, max. 5 per order or fewer if stock is lower. If someone types more, it's reduced to the limit and a message says why.
- **Mini cart:** a slide-in panel with each item's picture, variant and price. Quantities can be changed and items removed, with an Undo. It also shows the subtotal and how much more is needed for free shipping. "Check out" shows a short "Placing order…" state, then a demo confirmation with an order number and summary.
- **Content below:** description and features, a specs table and size guide, shipping and returns, and 8 reviews. Reviews show an average and a breakdown by stars, can be filtered by rating and sorted.
- **Related products:** Ridge 24 Daypack, Tarn trekking poles, Skarv rain cover and Cairn bottle, each with its own add-to-cart button.
- **Style:** dark forest green and ember orange on a contour-line paper background, with condensed uppercase headings.

**Choices you might not expect**
- **Size isn't preselected:** guessing a fit for someone isn't safe, so the button reads "Choose a back length" until they pick one. Pressing it anyway shows the message next to the sizes. Colour starts on the first one in stock.
- **Changing colour can clear the size:** if the chosen size is sold out in the new colour, the size is cleared and a note says so.
- **Nav links stay on the page:** the header links jump to sections of this page, and the breadcrumb is plain text, so no link goes to a page that doesn't exist.
- **Adding opens the cart:** the main add-to-cart opens the mini cart, and a confirmation also appears under the button. The related products only show "Added" in place, so you can keep browsing.

**Checks:** I ran an automated accessibility and usability check (tap-target sizes, contrast, labels, keyboard focus, response time, layout at phone width) at desktop and phone width. All measured checks pass on the start page, after pressing add-to-cart with no size, in the filled cart, and in the cart after removing an item. I looked at the desktop screenshot. I also confirmed by reading the code that the cart's empty state, keyboard use, Escape to close and the order confirmation work, but those weren't covered by the automated runs.
