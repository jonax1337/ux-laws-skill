I've built the team management screen as `index.html` in the current directory. It's one file with no external resources, and everything works in the browser on fake in-memory data. I checked it with the bundled browser audit at desktop and phone width: 11 of 11 checks pass on the main page, 10 of 10 with an invalid invite entered, and 7 of 7 with the remove dialog open. I also looked at the screenshots, and the layout holds up at 320 px.

**What's on the screen**
- **Seat meter:** shows "14 of 15 seats used · 1 seat left", split between 12 members and 2 pending invitations. I counted pending invitations as seats, which is how most tools do it, so you can't over-invite. If you'd rather only count members, it's a one-line change.
- **Invite form:**
  - **Addresses:** you can enter several, separated by commas or spaces. Extra spaces and capital letters are cleaned up automatically.
  - **Role:** defaults to Member, and a line under the picker explains what the chosen role can do.
  - **Problems:** if an address is invalid, already belongs to a member, already has an invitation, or there aren't enough seats left, the message appears under the email field and what you typed is kept.
  - **Sending:** the button shows "Sending…" briefly, then a confirmation appears and the invitation is added to the pending list.
- **Members:** 12 sample people with name, email, role and last active time. Hovering the time shows the exact date. There's a search box and a role filter, and a message with a "Clear search" button when nothing matches.
  - **Changing a role** takes effect immediately and shows a message with an Undo button.
  - **Removing someone** asks first, names the person and what they lose, and the safe "Keep member" button is the default. Undo is also offered afterwards.
  - **The Owner row** (the signed-in user, marked "You") can't be removed or have its role changed. Admins can only give out the Admin, Member and Guest roles.
- **Pending invitations:**
  - **Resend** shows "Sending…" and then "Sent just now".
  - **Revoke** happens immediately, frees the seat and can be undone.
  - **Old invitations:** ones older than 7 days are marked with when their 14-day link expires.
  - **Empty list:** a short note explains what will appear there.
- **Role guide:** a collapsible "What can each role do?" section at the bottom.

**Design choices**
- Only "Send invite" is a filled button. The Remove, Resend and Revoke buttons in each row stay quiet and turn red only on hover, which keeps the page calm.
- On phones, each table row becomes a compact block with the role picker and Remove side by side.

The sample data is fixed to 28 Nov 2026, so the "last active" times stay realistic. The audit gave one advisory note, which I left as is: it counts all 13 controls on the page as one long form, but they're really separate small tools, not a form to split up.
