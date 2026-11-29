I've written the pricing page to `index.html` in the current directory. I haven't opened it in a browser or tested it, so it's untested.

- **Plans:** Starter ($12), Team ($39) and Business ($99) each list six features: clients, seats, recurring invoices, and support level among them. Team carries a "Most popular" badge and a highlighted border. On mobile the cards stack with Team first.
- **Billing switch:** Yearly applies the two months free (10 × the monthly price). Starter shows $10/mo, Team $32.50/mo and Business $82.50/mo. Each card also says what is billed per year and what you save.
- **Comparison table:** It sits below the cards and covers clients, seats, recurring invoices, expense tracking, reminders, multi-currency and tax reports, and support. Team's column is tinted.
- **Signup:** Clicking a plan's button opens a dialog that already shows the plan and price. It asks for name, work email and password (8+ characters), with inline errors and focus on the first bad field. Escape, the close button and clicking outside all close it.
- **Welcome screen:** It greets the user by first name and names the chosen plan, the billing period (monthly or yearly), the price after the 14-day trial, and the email entered.
- **Data and resources:** Accounts live only in an in-memory array, so nothing is stored or sent. The file has no external resources, uses system fonts and works offline.

The "14-day free trial, no card needed" wording is copy I made up to make the signup flow read realistically. Change it if that isn't your offer.
