I've built the team screen as `index.html` in the current directory. It's one file with no outside resources. The JavaScript passes a syntax check, but I haven't clicked through it in a browser, so it's worth a quick look before you rely on it.

**Sample data**
- The workspace is called "Fernhill Studio" and has 12 members: one Owner, two Admins, seven Members and two Guests from outside companies. Each has a realistic email and a last-active time, ranging from "Active now" (with a green dot) to "23 days ago".
- You're viewing the page as Priya Raman, an Admin, whose row is marked "You".
- There are 2 pending invitations, and one is already past its 7-day expiry.

**Seats**
- The seat bar shows 14 of 15 used. Members and pending invitations are drawn differently, and the count of free seats is shown next to them.
- I counted pending invitations as using a seat, which is common practice. That's my assumption, so tell me if your plan works differently. A note on the page explains it.
- A warning appears when one seat is left. When all 15 are used, the "Invite people" button is disabled and the warning says how to free a seat.

**Managing members**
- **Invite:** you enter an email and pick Admin, Member or Guest; each role has a short description. The form rejects invalid emails, people already on the team and people who already have an invitation, and says which seat the invite will use.
- **Change role:** a dropdown on each row applies the change straight away, with an Undo toast. The Owner's role is locked, and there's no way to make someone Owner here, since that would mean transferring ownership.
- **Demoting yourself:** you're asked to confirm first. If you go ahead, the whole page becomes view-only, with a note explaining why.
- **Remove:** asks for confirmation, then shows an Undo toast. You can't remove the Owner or yourself.

**Pending invitations**
- Expired invitations are labelled. "Resend" resets the sent time and then shows "Sent" for a minute so it can't be clicked twice.
- "Revoke" happens immediately with an Undo toast rather than asking first, because it's low-stakes.

**Other details**
- You can search members by name or email, filter by role, and members are sorted by role and then name.
- Times update every minute, but the list won't redraw while you're using a dropdown or a dialog.
- On narrow screens the tables turn into stacked cards. Dialogs and toasts work with a keyboard and screen readers.
- The look is warm neutrals with a muted teal accent.

All data lives in memory, so reloading the page resets it.
