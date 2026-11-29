I've built `index.html`: one self-contained file with inline CSS and JS and nothing loaded from outside. I checked it with an automated browser audit at desktop and phone width. 9 of 10 checks pass on the main view, and every check passes with the order details open, with the refund confirmation open, and when a search finds nothing.

**What's in it**
- **Orders:** 62 made-up home goods orders (linen, stoneware, a cast iron Dutch oven and so on). Each has a subtotal, shipping that's free over $150, sales tax, a shipping address and a history of what happened to it. The data is generated the same way on every load, and changes only last until you reload the page.
- **Search:** finds orders by order number (with or without the "HC-" prefix), customer name or email. Pressing `/` jumps to the search box.
- **Filters:** payment status, fulfillment status, and an order date range. If the start date is after the end date, an error appears next to the date fields. "Clear filters" resets everything, and the empty-results message has the same button.
- **Sorting:** click any column header. Click it again to reverse the order.
- **Paging:** 10, 15, 25 or 50 rows per page, with "Showing 1–15 of 62 orders (filtered from …)" underneath.
- **Row actions:** View, Mark shipped, Refund and Delete. Each action only appears when it applies; for example, you can only ship an order that's paid and not yet shipped. Clicking anywhere on a row also opens its details.
- **Details window:** shows the items, totals, history, customer, shipping address and tracking number, and has the same actions. It closes with Escape.
- **Bulk actions:** tick some rows (or the header box for the whole page, then "Select all 62 matching orders"). You can then mark them shipped, export them as a CSV file, or delete them. Orders that can't be shipped are skipped, and the message says how many.

**Decisions you might not expect**
- **Delete doesn't ask first.** It happens straight away, and an "Undo" link stays up for 8 seconds. Marking as shipped works the same way.
- **Refund asks first.** It's the one action that can't be undone, so a confirmation names the amount and the customer, with "Refund $234.88" and "Keep order" buttons. If the order hasn't shipped yet, the refund also cancels it, and the confirmation says so.
- **Only one action is highlighted.** The repeated row actions are plain text links with Delete in red, and the only filled button is "Mark as shipped" in the details window.
- **Phone layout:** buttons grow to 44 px tall, and the table scrolls sideways inside its panel so the page itself doesn't.

**Left as is**
- **Row checkboxes:** the audit flags them because they have no visible text label. That's the normal pattern for selecting table rows, and each one has a screen-reader label such as "Select order HC-10429".
- **Long names and emails:** these are cut off with "…" on purpose to keep the table compact. Hover to see the full text, and the details window shows everything. One deliberately long name is included to test this.

I also checked keyboard focus returning to the row after the details window closes, the "no orders" message, selections being dropped when orders are deleted, and that a refund updates both the table and the open details window.
