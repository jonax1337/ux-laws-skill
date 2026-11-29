I've written the orders admin screen to `index.html` in the current directory. The script passes a Node syntax check. I haven't opened it in a browser, so none of the interactions have been tried by hand.

It's one self-contained file with inline CSS and JavaScript and no external resources. It holds 60 generated orders in memory, so every change resets when you reload the page.

- **Table:** it shows order number, customer, email, date, items, total, payment status and fulfillment status as coloured badges.
- **Search and filters:** one box searches customer name, email and order number. There are dropdowns for payment and fulfillment status, and from/to date fields. "Clear filters" resets them all.
- **Sorting:** click any column header. Clicking again reverses the direction.
- **Paging:** choose 10, 20 or 50 rows per page, with numbered pages and Prev/Next.
- **Row actions:**
  - **View:** opens a detail panel with items, address, totals and an activity log. You can also ship, refund or delete from there.
  - **Ship:** only works on unfulfilled orders that haven't been refunded.
  - **Refund:** only works on paid orders. It asks for confirmation, and an unfulfilled order is also cancelled.
  - **Delete:** asks for confirmation, then offers an Undo in the toast.
- **Bulk actions:** tick rows, or tick the header box to select the page, or use "Select all N matching" to select every filtered order. Then you can:
  - **Mark shipped:** skips ineligible orders and tells you how many it skipped.
  - **Export selected:** downloads a CSV.
  - **Delete:** asks for confirmation, with Undo.

I also added an "Export filtered" button and a small stats strip above the table, both beyond what you asked for.
