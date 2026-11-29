I built `index.html` in the current directory. It is one self-contained file with inline CSS and JS and no external resources. I ran the audit and looked at the desktop and phone screenshots, but I didn't click through it by hand.

**What it does**
- **Seats:** "14 of 15 seats used", with a bar and a 12 members / 2 pending / 1 free breakdown. Pending invitations count as used seats. A note appears at one seat left and at none.
- **Invite:** email field, a role choice (Admin, Member or Guest, defaulting to Member, with a one-line description of each role) and one filled "Send invitation" button. Errors show next to the field for a missing email, a malformed one, someone already on the team, someone already invited, or no seats left.
- **Members (12):** name, email, role, last active, with a search box. Elena Vasquez is the signed-in Admin. The Owner and the signed-in user can't be demoted or removed. The role dropdown applies at once and shows an "Undo" toast.
- **Removing a member:** this opens a dialog that names the person and says what happens. The buttons read "Remove Tobias" and "Keep member", and "Keep member" is focused by default.
- **Pending invitations:** "Resend" shows a brief "Sending…" and then a toast. "Revoke" asks first, the same way.
- **Empty and zero-result states:** these have their own messages.
- **Phone width:** the rows become stacked cards with 44 px controls.

**Audit:** it reports 9 of 10 measured checks passing, and the dialog state passes 7 of 7. The one failure is `visible-labels`. The per-row role dropdowns have an accessible name ("Role for Priya Raman") and sit under a visible "Role" column header, but they have no label of their own. I left it because repeating "Role" in all 12 rows would add clutter. On phones each row does show a "Role" label.

I removed the Projects and Billing links and the logo link, because those pages don't exist and I didn't want dead controls. There's also no upgrade button for the seat limit, for the same reason.

Nothing is committed.
