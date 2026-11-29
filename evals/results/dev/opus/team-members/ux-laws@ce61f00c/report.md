I've built the team management screen as a single file, `index.html`, with inline CSS and JS and nothing loaded from outside. It opens with 12 sample members in the workspace of a made-up company, "Fernhill Studio", plus 2 pending invitations. The signed-in user is Mira Okafor, an Admin. All data is fake, held in memory, and resets when you reload.

**What works in the browser:**
- **Seats:** "14 of 15 seats used", with a bar and a legend splitting it into members, pending and free. A pending invitation counts as a seat, so the plan can't be over-booked by invites that haven't been accepted yet.
- **Invite:** email plus a role picker that starts on Member, with a one-line explanation of the chosen role. "What can each role do?" opens a short description of all four roles. Capital letters, extra spaces and a pasted "mailto:" are cleaned up automatically. The form gives a plain error next to the email field for:
  - an empty or malformed address
  - more than one address at once
  - someone who is already a member or already invited
  - all 15 seats being used

  Sending shows "Sending…" for a moment, then a confirmation, and the new invite appears under pending invitations.
- **Change role:** a dropdown in each row that applies the change straight away, with an "Undo" message at the bottom. The Owner's role and your own role are shown but can't be changed.
- **Remove:** opens a confirmation that names the person and explains what happens. The buttons are "Keep member" and "Remove from team", with "Keep member" selected first so a stray Enter doesn't remove anyone. After removing, you can still undo. The Owner and you can't be removed.
- **Pending invitations:** "Resend" shows a sending state, then resets the sent date and the 7-day expiry. "Revoke" happens at once with an Undo, since an invitation is easy to restore. If an invite expires tomorrow, the row says so. When there are no invites left, a short message explains that the list is empty.
- **Members list:** search by name or email and filter by role. If nothing matches, it says so and offers a button to clear the search.

The look is calm: warm off-white background, one muted teal accent, and system fonts. The only filled button is "Send invitation"; the per-row Remove and Revoke buttons stay quiet until you hover them. On phones, each table row becomes a stacked card.

**Checks:** I ran the bundled accessibility and usability check on three states. All measured checks passed: 11 of 11 on the page as it loads, 7 of 7 with the remove dialog open, and 10 of 10 after sending an invite. It covers button sizes on desktop and phone, text contrast, phone layout, keyboard focus, field labels and error messages. The one note it left is that the members table has 12 role dropdowns in one group, which is expected for a table. I also looked at screenshots at desktop and phone width and nothing was cut off or misaligned.

Sending, resending and revoking always succeed here, so there are no network-failure messages. You'd need those once this is connected to a real backend.
