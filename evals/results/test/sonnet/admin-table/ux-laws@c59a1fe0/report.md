I've built the orders screen as a single `index.html` in the current directory, with inline CSS and JS and nothing loaded from outside. The UX audit script passes all 10 measured checks at desktop and phone width. That audit only looks at rendered layout; I did not test the interactions by clicking through them. I also opened the detail dialog and the bulk-delete confirmation through the audit, and both passed 7 of 7 checks.

- **Data:** 60 seeded sample orders held in memory, with dates spread over the last ~90 days. One customer has a very long name and email to test truncation.
- **Table:** order number, customer, email, date, items, total, payment status and fulfillment status, as you listed. Every column header sorts, and clicking again flips the direction.
- **Search and filters:** search matches customer name, email or order number; "10427" finds HC-10427. Payment and fulfillment dropdowns, an ordered-from/to date range, and a Clear filters button. A reversed date range shows an error at the field.
- **Paging:** page numbers with ellipses, Previous/Next, and 10, 25 or 50 rows per page.
- **Row actions:** View, Mark shipped, Refund and Delete. Clicking the order number or the row also opens the details.
- **Bulk actions:** the checkbox column selects rows, and the header checkbox selects the current page. The selection bar offers Mark shipped, Export selected and Delete. Export downloads a real CSV file.

A few behaviours you might not assume:
- **Disabled row actions:** Mark shipped is available only for unfulfilled, paid orders, and Refund only for paid orders. A disabled button says why in its tooltip. Bulk Mark shipped skips ineligible orders and says how many it skipped.
- **Refund and cancel:** refunding an unshipped order also cancels it, and the confirmation says so.
- **Delete and Undo:** Delete and Refund ask first, naming the order and what will happen. Mark shipped, refund and delete also show an Undo toast for about 9 seconds.
- **One filled button:** the only filled blue button on the page is Mark shipped in the bulk bar, so row actions stay quiet.

I checked these by reading the code: empty state when filters match nothing, Escape and focus return on dialogs, and keyboard-only use. There is no loading state because the data is local.
