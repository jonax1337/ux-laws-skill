I've built `index.html` in the working directory as one self-contained file, with no external resources. It's not committed.

**What's on the page**
- **Gallery:** drawn placeholder pictures of the backpack in the selected colour (front, back, side and a close-up of the buckle and zip), with thumbnails to switch between them.
- **Colours and sizes:** the four colours are Lichen Green, Granite Grey, Fjord Blue and Ember Orange. Each option shows its name and its stock on the option itself ("Sizes S, M", "Only 3 left", "Sold out"), so nobody has to click to find out. Sold-out choices are struck through and can't be selected. A line under the sizes says where a sold-out size is still available ("…available in Granite Grey and Fjord Blue").
- **Sample stock:** Ember Orange is sold out in every size, so you can see that case too. Lichen L, Granite S and Fjord M are also sold out, and a few combinations are low.
- **Quantity:** − / + buttons, capped at the stock left and at 5 per order. If it changes a number someone typed, it says so next to the field.
- **Add to cart:** the button shows "Adding…", then "Added to cart". A short confirmation appears under the button, the cart count in the header goes up, and the mini cart slides open.
- **Mini cart:** each line shows a picture, the colour and size (changeable right there), quantity buttons, the line total and Remove. Remove has an Undo instead of a confirmation prompt. Picking a colour and size that's already in the cart merges the two lines, still within the stock limit. The cart also shows the subtotal, shipping, the VAT included and a bar towards free shipping at €200, plus an empty-cart message. Escape closes it and returns focus to the button that opened it.
- **Content:** a description, a specs table, a size table, three cards for shipping, returns and warranty, and 8 reviews (4.1 average). The reviews have rating bars you can click to filter by stars, sorting, a fit meter and "Helpful" votes. The four related products each have an add-to-cart button.

**Decisions you might not expect**
- **Colour is preselected, size is not.** Colour is cheap to change. Torso size is a personal fit, so I didn't want to guess it. Until a size is chosen the main button reads "Choose a size". Pressing it anyway shows an error at the size options and moves focus there.
- **Checkout is a dead end.** The checkout button says honestly that this is a demo and nothing was ordered, rather than pretending an order went through.
- **No search or category links in the header.** They would have led nowhere, so the header only links to sections of this page.
- **Assumed rules:** free shipping from €200, 19% VAT and the shipping rates are my own sample values.

**Testing:** I ran an automated accessibility and usability check on four states: the initial page, a failed add with no size chosen, a filled cart, and a cart after Remove. All of its measured checks pass at desktop and phone width (9 of 9 on the page; 6 of 6 for the cart after Remove). It covers things like tap-target sizes, text contrast, field labels, keyboard focus and no sideways scrolling on a 320 px screen. The first rounds failed on small quantity buttons and missing visible labels in the cart, and the "Read all 8 reviews" link was too small to tap. I fixed those and then looked at screenshots at both widths. I didn't check every browser by hand; the headings use the Rockwell font where it's installed and fall back to Georgia elsewhere.
