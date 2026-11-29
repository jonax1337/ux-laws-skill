I've built the pricing page as one self-contained file, `index.html`, with no external resources. I checked that the JavaScript parses without errors, but I haven't opened the page in a browser or clicked through it, so give it a quick run-through before launch.

**Pricing cards**
- **Plans:** Starter ($12), Team ($39) and Business ($99), each with a one-line description, six features and its own signup button. Team has a "Most popular" badge and a highlighted border.
- **Monthly/yearly switch:** Yearly charges 10× the monthly price, so the cards show $10, $32.50 and $82.50 a month. Under each price it shows the full yearly price crossed out, the actual yearly charge ($120, $390, $990) and the amount saved.
- **Comparison table:** Below the cards, grouped into Usage, Invoicing, Expenses & reporting and Support. I also added four short FAQ entries (trial end, switching plans, fees, what counts as a client).

**Signup**
- **Form:** Clicking a plan opens a signup box showing the chosen plan and price, with a link to switch billing period on the spot.
- **Fields:** Name, work email and password (at least 8 characters, including a number). Errors show next to each field. There's also a show/hide toggle and a strength meter for the password.
- **Fake accounts:** Two made-up accounts are kept in memory. Signing up with `priya@brightfold.co` or `dan@okafor.design` shows an "account already exists" error.
- **Personal email tip:** A Gmail-style address gets a gentle suggestion to use a work domain, but it doesn't block signup.
- **Keyboard:** Escape and clicking outside close the box, and Tab stays inside it while it's open.

**Welcome screen**
- **Summary:** It greets the user by first name and shows the plan, billing period and first charge, with a trial end date 14 days after signup.
- **Setup checklist:** Three steps that change with the plan. Starter gets "Send your first invoice"; Team and Business get "Invite your team" with their seat count. Each step can be marked done.
- **Navigation:** A link takes the user back to the pricing page.

A few details on the page are my own placeholders, so check they match your real offer: the 14-day free trial, the extra-seat prices ($8 on Team, $6 on Business), and the QuickBooks/Xero integrations on Business.
