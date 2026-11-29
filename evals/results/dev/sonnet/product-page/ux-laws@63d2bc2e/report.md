I've built the Ridge 38 product page as one self-contained `index.html` in the current directory, with inline CSS and JS and no external resources. The UX audit passes 9 of 9 measured checks at desktop and phone width. It also passes on the filled-cart drawer and after clicking Remove. I looked at the desktop screenshot, where the layout holds up. I didn't open the phone screenshot, and I didn't run the page by hand in a browser outside the audit's clicks.

**What's on the page**
- **Product:** four colours (Moss, Granite, Ember, Dusk blue) and three torso sizes (S, M, L) at €189.00. The placeholder pack picture changes with the colour, and four thumbnails switch between front, side, back and detail views.
- **Sold-out combinations:** each combination has its own stock count, and sold-out sizes are struck through and labelled "Sold out" before you click. Colours show "M sold out" or "2 left in M" once a size is chosen.
- **Quantity and add-to-cart:** a stepper limited to 10 per order, and stock counts are respected.
- **Mini cart:** it opens as a side panel from the header. You can change quantities and remove items. A remove can be undone instead of asking for confirmation. It shows the subtotal and a free-shipping progress bar (free over €100). "Check out" ends on a demo order confirmation with an order number.
- **Below the fold:** description, specs, shipping and returns, eight reviews with an average rating, distribution bars and a sort dropdown, and four related products with working "Add to cart" buttons.
- **Look:** dark forest green, bark brown and sand with an orange action colour, uppercase condensed headings and a faint contour-line texture. It uses system fonts only.

**Decisions you might not expect**
- **Colour is preselected, size is not.** Size is a personal fit, so the page doesn't guess. Add-to-cart without a size shows a message at the size picker and moves focus there. The page also states the torso ranges and the typical size for 170–182 cm.
- **Changes are never silent.** Switching to a colour where your size is sold out clears the size and tells you why. A quantity over the stock or the limit shows a message at the quantity field rather than being capped quietly.
- **Header links point only at sections on the page.** I left out search and category links because nothing sits behind them.

**Left as is**
- The audit's advisory checks show no issues.
- The checkout is a demo confirmation only, with nothing real behind it, and the cart resets on reload.

I left `audit/` (screenshots and measurement files) and the `.claude/skills/ux-laws` folder from the audit in the working directory; delete them if you don't want them.
