`index.html` is written in the current directory. The script passes `node --check` for syntax, but I haven't opened the page in a browser, because none was available here. Please give it a quick click-through before you rely on it.

**Product and options**
- **Colours and sizes:** four colours (Pine Green, Granite Grey, Ember Rust, Fjord Navy) and three sizes (S/M/L).
- **Sold-out combinations:** these are greyed out and struck through. Picking a colour or size that clashes switches the other option to an available one and tells you so.
- **Stock and price:** each combination has its own stock, and low stock shows "Only N left". The price is €189.00, and the quantity stepper is capped at the stock.
- **Gallery:** a colour-matched placeholder backpack with four views (front, side, back, detail) that changes with the colour.

**Mini cart**
- **Open and close:** it slides in from the right. Add to cart opens it, and so does the header cart button.
- **Changing items:** each line has a quantity stepper and a Remove link with an Undo toast.
- **Totals:** the subtotal and the cart count in the header update as you go.
- **Free-shipping bar:** progress towards the €250 free-shipping threshold (a threshold I picked).
- **Duplicates and limits:** adding the same colour and size again merges into one line, and no line can go above its stock.
- **Checkout:** the button only shows a "demo" message.

**Content below the fold**
- Description, specs table, shipping and returns (three cards plus an FAQ).
- Eight reviews with ratings, an average, a star-distribution chart, sorting, and "Helpful" toggles.
- Four related products, each with a working Add to cart.

The look is forest green, sand and rust with condensed uppercase headings and contour-line backgrounds. It is responsive down to phone width. All data is fake and in memory only, so a reload resets the cart. There are no external resources, and fonts come from the system stack.
