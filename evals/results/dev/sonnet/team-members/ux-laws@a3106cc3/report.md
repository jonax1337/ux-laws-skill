I built `index.html` in the current directory. It's one self-contained file with inline CSS and JS, no external resources, and all data is held in memory in the browser. I couldn't finish my own check of the clicking flows, so those are untested.

**What's on the screen**
- **Seat meter** at the top: "14 of 15 seats used", a bar, and "1 seat left · 12 members, 2 pending". Pending invitations count toward seats. If you go over 15, the invite shows an inline error instead of sending.
- **Invite form** with email and a role dropdown, defaulting to Member. It is the only filled button on the screen. Email is trimmed and lowercased. Empty, malformed, already-a-member and already-invited emails each get their own message next to the field, with focus moved to it.
- **Members** (12 realistic people, one Owner, two Admins, guests, and one person inactive for months):
  - Name and email.
  - A role dropdown that applies immediately, with an Undo toast. The Owner's role is fixed.
  - Last active, shown as "Online now", "26 minutes ago" or "2 weeks ago".
  - Remove, which opens a dialog: "Remove Priya Raman from the team?" The safe button, "Keep member", has focus by default and Escape closes the dialog.
- **Pending invitations**: Resend (a short "Sending…" state, then a toast) and Revoke (with Undo). With none pending, an empty message appears.
- **Phones:** the tables turn into stacked cards with 44 px controls.

**Audit**
I ran the bundled audit: 9 of 11 measured checks pass at desktop and phone widths. The passes include target sizes, touch targets, contrast, reflow, focus, feedback time and the delete guard. The two that fail are deliberate:
- **Role dropdowns in table rows:** the audit wants a visible label on each. The visible label is the "Role" column header (or the "Role" caption on phones), and each select has an accessible name such as "Role for Daniel Okafor". Repeating "Role" in 12 rows would only add clutter.
- **Invite email field:** the audit wants `autocomplete="email"`. I left it as `off`, because that would make browsers offer your own address in a field meant for someone else's.

I did not verify the clicking flows (invite, remove, revoke with undo, the dialog) in a browser. My script for that failed to load Playwright, and a retry was blocked by the permission mode. I also did not look at a phone screenshot.
