`index.html` is in the current directory: one self-contained file with inline CSS and JS and no external resources. I checked it with the bundled audit, but only through the audit's automated clicks and one dialog run. I did not click through every flow by hand.

The audit reports 11 of 11 measured checks passing at desktop and phone width. A second run with the delete dialog open reported 9 of 9. Two checks were "not applicable": `error-messages`, because the forms use `novalidate` instead of `required`, and `link-distinguishable`, because there are no links in running text.

**What's in it**
- **Profile:**
  - The sample user is Mara Lindqvist, `@maralindqvist`, a film photographer in Gothenburg.
  - Display name, username, email and bio are validated when you leave a field or press Save. Errors sit under the field, and focus jumps to the first bad one.
  - Typed input is kept, and the username is normalised to lowercase without a leading `@`. Try `admin` to see a "taken" error.
  - Swapping the avatar applies at once. The file type and size (5 MB) are checked, and there is a Remove option that falls back to initials.
- **Notifications:** five rows, each with an Email and a Push switch. Every switch saves as soon as you flip it and says what changed.
- **Security:**
  - Change password has a hint for the demo current password, `lumio-demo-1`.
  - The two-factor switch opens a setup dialog where any 6 digits are accepted. Turning it off asks first.
  - Active sessions lists device, location and last active. You can sign out one session, or all others after a confirmation that names the devices.
  - Once the others are gone, the list shows an empty state.
- **Delete account:**
  - The dialog is titled "Delete @maralindqvist?" and lists the photos, comments and followers that go with it.
  - You must type your username to confirm.
  - The safe button, "Keep my account", has focus when the dialog opens.
  - After deletion you land on a confirmation screen showing the account, the confirmation email address and the removal date.
  - From there you can restore the account or reset all the prototype data.

**Choices you might not expect**
- Deletion has a 30-day grace period, which is what makes "Restore my account" work. The dialog says that nothing can be restored after those 30 days.
- Saving the profile and updating the password take a short fake delay, with the button showing "Saving…" or "Updating…" so a double click does nothing.
- "Update password" is an outlined button, so "Save changes" is the one filled button on the page.
- Each switch is a 56×44 px target, and every button and field is at least 44 px high, so phone use meets the touch-size check.

Not covered: there is no real storage, so everything resets on reload. The logo and the left navigation links are the only things that don't behave like a full app, since there are no other pages to go to.
