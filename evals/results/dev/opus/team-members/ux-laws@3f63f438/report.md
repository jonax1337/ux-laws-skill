I've built `index.html` in your project folder. It's one self-contained file with no external resources, and it runs on fake in-memory data. I checked it with the bundled browser audit: all 11 measured checks pass at desktop and phone width. The open remove dialog passes 7 of 7, and so does the "not enough seats" error state.

**What's on the screen**
- **Seats card:** shows "14 of 15 seats taken" as a bar, split into 12 members, 2 pending invitations and 1 free seat. It warns you when only a few seats are left, and again when the plan is full.
- **Invite form:** an email field and a role picker that starts on Member, plus a "What can each role do?" section you can expand. You can paste several addresses separated by commas, spaces or semicolons, in any letter case. If something is wrong, a message appears right under the field saying what to fix: a bad address, someone who's already a member, someone who already has an invitation, or more addresses than free seats. Whatever you typed stays in the field.
- **Members list:** 12 sample people sorted by role, with search and a role filter. Each row shows name, email, role, last active ("Active now", "2 hours ago", "Never signed in") and a quiet Remove button.
- **Pending invitations:** shows who sent each invitation and when it expires, highlighted when that's within 3 days. Each one has Resend and Revoke. When none are left, the list shows an "empty" message.

**Decisions you might not expect**
- **You're signed in as Priya Raman, an Admin.** That's why the Owner row and your own row can't be changed or removed, and why Admins can't hand out the Owner role.
- **Pending invitations count toward the 15 seats.** Without that, you could invite more people than the plan allows.
- **Changing a role and revoking an invitation happen right away, with an "Undo" message.** Removing a member asks first, because it cuts their access straight away. The dialog names the person and how many projects they'll lose access to, with the buttons "Keep member" and "Remove from team". "Keep member" is selected by default.
- **Every action pretends to talk to a server for about half a second.** During that time the button shows "Sending…" or "Removing…", which also stops double clicks. The changed row then briefly lights up.
- **On a phone, the table turns into stacked cards** and every button and field is at least 44 px tall.

**What I checked by hand:** that search results and the pending list both have empty states, and that the over-the-seat-limit error works. The remove dialog closes with Escape and puts focus back on the button that opened it. You can do everything with the keyboard alone.

**Left as is:** the audit flags a "chunking" warning because the 12 role menus in the table count as one long form. That's normal for a list of members, so I didn't change anything.
