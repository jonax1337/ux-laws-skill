The team management screen is at `index.html` in the current directory. It's one self-contained file with inline CSS and JS, no external resources, and all data is fake and in memory. The UX audit passes 11 of 11 measured checks at desktop and phone width. The remove dialog also passes 7 of 7 when audited separately. I ran the audit and did not click through the screen by hand.

**What's on it**
- **Seats:** shows "14 of 15 seats used" with a bar split into 12 members and 2 pending. Pending invitations count toward the seats, since they reserve one.
- **Invite:** an email field and a role select with Member preselected. A one-line description under the select changes with the role. Submitting shows "Sending…", then adds the invitation and updates the seat count.
- **Invite errors:** a bad email, an existing member, a duplicate invitation or a full plan each get a specific message at the field.
- **Members:** 12 people with name, email, role and last active (hover for the exact time). A search box and a role filter sit above the list. Admins change a role from a select in the row.
- **Role changes:** a change applies at once and shows an Undo toast.
- **Locked rows:** the Owner row and your own row (you are signed in as Admin Mara Lindqvist) have no role select or Remove button, with a short note saying why.
- **Remove:** a quiet text link opens a dialog that names the person and the consequence. The safe "Keep member" button has focus, and Escape closes the dialog.
- **Pending invitations:** Resend shows a brief busy state and refreshes the sent time. Revoke applies immediately with an Undo toast. There is an empty state for no pending invitations.
- **Phone width:** the table becomes stacked cards and every control is 44 px.

**Check yourself:** I reviewed the empty states, the remove dialog and keyboard focus in the code only, not in a browser. I did not test very long names or a full plan.

Revoking an invitation uses Undo rather than a confirm dialog, because it can be undone. The audit accepted this.
