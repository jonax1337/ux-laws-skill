I've built `index.html` in the current directory as one self-contained file, with no external resources. It opens with a sample user, Lena Hartmann (@lena.frames), a photographer from Leipzig. Every control works on fake in-memory data, and reloading the page restores the sample account.

I ran a scripted pass through the main flows and they all work: saving the profile with mistakes and then with fixes, turning on two-factor, signing out one session and undoing it, signing out all other sessions, changing the password, and deleting the account. The UX audit passes all its measured checks at desktop and phone width (11 of 11 on the page). It also passes with the delete dialog, the two-factor dialog and the password form open.

**What's on the page**
- **Profile:** display name, username, email, bio (with a 160-character counter) and a photo. "Change photo" opens a file picker for an image up to 5 MB; "Use initials" replaces the photo. All changes wait for **Save profile**. "Discard changes" can be undone. Mistakes show a message next to the field, and the cursor moves to the first one. Input is cleaned up rather than rejected: a leading `@`, capital letters and extra spaces are fine. A few usernames, like `lena` or `admin`, count as already taken.
- **Notifications:** five rows, each with an Email and a Push switch. Switches apply immediately, and a short message confirms each change.
- **Security:**
  - **Change password:** the demo's current password is shown under the field. There's a strength meter, a "Show passwords" option and an option to also sign out other devices.
  - **Two-factor:** turning it on opens a two-step setup. Any 6 digits work as the code, and you then get backup codes you can download. Turning it off asks first.
  - **Sessions:** "This device" can't be signed out. Signing out one session can be undone. "Sign out all other sessions" asks first and names the devices.
- **Deleting the account:** a dialog lists what will be lost (1,284 photos, 37 albums, 2,431 followers), offers a download of your data as a file, and asks you to type the username. The safe "Keep my account" button is selected when it opens. Afterwards a signed-out screen shows what was deleted, the date, a reference number and where the receipt went. A button there restarts the demo with the sample data.

**Choices you might not expect**
- Profile changes need a Save, but notification and two-factor switches apply at once. Each section says which applies.
- The password form stays closed until you click "Change password", which keeps the Security section short.

**Bugs I found and fixed along the way**
- Buttons that should only appear in some states, like "Discard changes", were always visible.
- The delete dialog didn't open because of a broken element reference.
- When leaving a field showed an error, the message pushed the Save button down mid-click, so the click missed. Errors from leaving a field now wait if you're pressing a button, and Save checks everything anyway.

On phones, the section tabs at the top scroll sideways, so "Delete account" starts partly off-screen. Nothing is committed yet.
