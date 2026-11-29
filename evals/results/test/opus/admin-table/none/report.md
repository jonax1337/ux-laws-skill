I've built `index.html` in the current directory: a Harbor & Co orders admin screen in one file, with no external resources. The script passes a syntax check, and I loaded the page in headless Edge to screenshot the first view, which looks right. I haven't clicked through the interactions (filters, bulk actions, refunds, undo) in a real browser, so give those a quick try.

**What's on screen**
- **60 sample orders**, the same every time you load the page, dated from late August to Nov 28, 2026. Each has an order number like HC-10562, customer name and email, phone, shipping address, card, 1–4 home-goods products with tax and shipping, tracking numbers, and an activity history. Payment and fulfillment statuses are consistent with each other (for example, refunded orders are either cancelled or delivered).
- **Four summary tiles** at the top: All orders, Ready to ship, Payment pending, and Paid revenue for the last 30 days. Clicking a tile applies that filter.
- **Search** by order number (with or without `#`), customer name or email. Pressing `/` jumps to the search box.
- **Filters** for payment status, fulfillment status, and a date range (From/To, plus "Last 7/30/90 days" shortcuts). Active filters show as removable tags, with a "Clear all" option.
- **Sorting**: click any column header to sort; click again to reverse.
- **Paging** at 10, 25 or 50 rows per page, with a "1–25 of 60" count.

**Row actions**
- The eye icon or the order number opens a side panel with the customer, items, totals and activity history, plus action buttons.
- The `⋯` menu offers Mark as shipped, Mark as delivered (only on shipped orders), Refund, Export CSV and Delete.
- Actions that don't apply are greyed out with the reason shown, such as "Awaiting payment" or "Already refunded".
- Refunding asks for confirmation. If the order hasn't shipped yet, the refund also cancels it.
- Deleting asks for confirmation, and the notice that follows has an Undo button for about 8 seconds.

**Selecting several orders**
- Use the checkboxes, click anywhere on a row, or shift-click to select a range. The header checkbox selects the current page, and a link offers "Select all N matching" across all pages.
- The bulk bar has Mark shipped, Export CSV (downloads a real file) and Delete. Mark shipped handles only the orders that qualify, shows a count like "(3 of 5)", and reports how many it skipped.
- Changing a filter drops any selected orders that no longer match, so a bulk action never touches orders you can't see.

All changes are held in memory only, so reloading the page resets the data.
