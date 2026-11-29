I've written `index.html` in the current directory. It's one self-contained file with inline CSS and JS and no external resources. I haven't opened it in a browser or run it, so none of it has been tested.

**What's on the screen**
- **Seats:** a header meter shows "14 of 15 seats used" with a bar split into members and pending invitations. At 15 the invite form is disabled and a notice explains why.
- **Invite:** the form takes an email and a role (Admin, Member or Guest), with a one-line description of the selected role. It rejects invalid emails, people already on the team, and addresses that already have a pending invitation.
- **Members:** 12 sample people with avatar initials, name, email, role and last active, plus a search box. Last active reads "Active now", "3 hours ago", "2 weeks ago" and so on. Changing someone's role takes effect immediately through a dropdown on their row. Removing a member asks for confirmation first.
- **Pending invitations:** 2 sample invitations, each with Resend and Revoke. Resend resets the sent time, and Revoke asks for confirmation. Each invitation shows when it expires.
- **Feedback and layout:** toasts confirm each action. On narrow screens the tables turn into stacked cards.

**Choices I made that you didn't specify**
- Pending invitations count toward the 15 seats, so 12 members plus 2 pending gives 14. The seat meter says so.
- The viewer is Priya Raman, an Admin, marked "You". Admins can't change or remove the Owner or themselves. Their roles show as plain badges.
- Data lives only in memory, so a page reload resets it.
