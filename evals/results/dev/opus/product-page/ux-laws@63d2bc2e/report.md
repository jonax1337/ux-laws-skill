I've built the Ridge 38 product page as `index.html`, a single file with no external resources. The accessibility and usability audit passed every measured check at desktop and phone width: 9 of 9 on the page as it loads, and again with the cart open after adding a pack. The other checks, including "remove asks first or offers undo", had nothing to test in those states.

**What's on the page:**
- **Photos:** coloured placeholders with a drawn backpack. There are four views (front, back panel, side, detail), and they change to match the chosen colour.
- **Colours and sizes:** Moss, Slate, Ember and Glacier, in S/M, M/L and L/XL, each with a stock count. Slate S/M, Ember M/L and L/XL, and Glacier M/L are sold out.
- **Price and quantity:** €189 with a quantity stepper. Add to cart opens a mini cart on the right, where you can change quantities, remove an item, and see the subtotal, shipping and total. There's also a "free shipping from €150" progress bar.
- **Below the purchase box:** description with key features, a 13-row specs table, shipping/returns/warranty, and 8 reviews with a rating breakdown and filter/sort. The average (4.1) is calculated from the reviews.
- **Related products:** four items (rain cover, poles, bottle, hip pack), each with its own Add to cart.
- **Look:** dark forest green and rust, a faint topographic line pattern, and condensed uppercase headings.

**Choices you might not expect:**
- **Size starts unselected.** Pack size depends on torso length, so guessing it would be wrong for many people. Pressing Add to cart without a size shows a message next to the size options. A size guide is right below them, with the tip that most people of 170–185 cm take M/L. Colour starts on Moss, the first colour with stock.
- **Stock shows before you click.** Each option shows its stock ("Only 3 left", "Sold out in Ember"), and sold-out sizes can't be selected. If you switch to a colour where your size is sold out, the size is cleared and a note says why.
- **Quantity limits are shown, not applied silently.** The page shows the cap of 10 per order or the remaining stock. If you type too many, the number is corrected and the change is explained beside the box.
- **Remove offers Undo** in the cart instead of asking first.
- **Checkout leads to a demo order confirmation.** I added this so the Checkout button isn't dead: it shows an order number and summary, says no payment was taken, and reduces the in-memory stock.
- **The breadcrumb is plain text.** There are no other pages to link to. The top navigation jumps to sections on this page.

**What I checked by hand:** the empty cart message, the order confirmation, the review filter showing no results, quantities hitting the stock limit, Undo after removing, and that the cart closes with Escape and returns focus to the button that opened it. I haven't tested it in a real mobile browser or with very long product names.
