I've built the Ridge 38 product page as a single `index.html` in the current directory. All CSS, JavaScript and images are inline, with system fonts only. I checked that the script has no syntax errors and took a headless Edge screenshot: the top of the page renders, and the page contains all 8 reviews and 4 related products. I haven't clicked through adding, changing and removing cart items in a browser, so that part is untested.

**Product area**
- **Pictures:** drawn backpack placeholders in four views (front, back, side, on the trail), with clickable thumbnails. They redraw in whichever colour is selected.
- **Colours and sizes:** Fjord Blue, Moss Green, Ember Orange and Granite Grey; sizes S/M, M/L and L/XL, each with its torso length and volume. A size guide opens below them.
- **Sold-out combinations:** Moss in L/XL, Ember in S/M and L/XL, and Granite in M/L.
  - A size that's sold out in the chosen colour is greyed out and can't be picked.
  - Colours sold out in the chosen size get a slash through the swatch.
  - If you switch to a colour where your chosen size is sold out, the size is cleared and a message explains why.
- **Stock and quantity:** a stock line reads "In stock", "Only 3 left" or "Sold out". The quantity can't go above what's in stock (or 10), minus what's already in the cart.
- **Add to cart:** the button shows the total for the chosen quantity, e.g. €378.00 for two. It asks you to choose a size first if you haven't.

**Mini cart**
- It slides in from the right after you add something, or when you click the cart button in the header.
- Each item shows a picture, the colour and size, quantity buttons, and a remove link with an "Undo" option.
- Adding the same colour and size again increases that line's quantity instead of creating a second line.
- It shows a progress bar towards free shipping over €150, then subtotal, shipping and total.
- Checkout only shows a "demo store" message.

**Rest of the page**
- **Description and specs:** a description with four key features, and a specs table.
- **Shipping and returns:** three cards covering shipping, returns, and repair and care.
- **Reviews:** 8 reviews averaging 4.1 out of 5. You can filter by star rating and sort them, and each has a "Helpful" button that counts votes.
- **Related products:** four items that can be added straight to the cart: Tind Carbon Poles, Ridge 22 Daypack, Fors 2 L Bladder and Storm Pack Liner.

**Look and feel**
- **Style:** earthy greens, rust and bone colours, condensed upper-case headings, a topographic-map background pattern and chunky borders. It adapts to phone screens.
- **Keyboard and screen readers:** the colour and size choices are real radio buttons, and the cart can be used fully by keyboard (Escape closes it and focus stays inside it). Status messages are read out by screen readers.

All data lives in memory, so the cart empties when you reload. Links like "Shelter" in the header only show a "demo store" notice, because this is the only page.
