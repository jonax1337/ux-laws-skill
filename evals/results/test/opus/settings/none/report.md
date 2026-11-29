I've built `index.html` in the current directory as a single file of about 52 KB. Everything is inline: no fonts, scripts or images load from anywhere, and the icons and avatars are drawn in code. I ran it in headless Chrome through profile edits, an avatar upload, notification toggles, signing out sessions, changing the password, turning on two-factor, and deleting and restoring the account. Each step behaved as expected and there were no console errors.

I then fixed two layout bugs: the avatar "Remove" button showed even when there was no photo, and the side menu highlighted the wrong section near the bottom of the page. I re-ran the same test afterwards and it passed, but I didn't take new screenshots to check those two fixes visually.

The sample user is **Maya Lindqvist (@maya.lindqvist)**, a film photographer in Gothenburg. Her password is `sunset-harbor-42`, which is shown in a "Demo mode" note at the top of the page. All data is fake, and reloading the page resets it.

- **Profile**
  - **Saving:** "Save changes" and "Discard" only turn on once something has changed, and the browser warns you if you try to leave with unsaved edits.
  - **Avatar:** you can upload a JPG, PNG, WebP or GIF up to 5 MB, which is cropped to a square. "Remove" goes back to initials.
  - **Checks:** names are required, usernames are checked for format and against a list of taken names (try `admin`), and emails are checked for format.
  - **Email change:** a new email shows as "Pending" until confirmed, with options to resend the link or cancel the change.
- **Notifications:** email and push switches for each of the five activity types, which save immediately with an "Undo" option. There are also "Turn off all email" and "Turn off all push" buttons.
- **Security**
  - **Change password:** you must enter your current password, and there's a strength meter and show/hide buttons. An option, on by default, signs out your other sessions after the change.
  - **Two-factor:** turning it on shows a fake QR code and key; any 6-digit code works, and you then get backup codes to copy. Turning it off asks for your password.
  - **Sessions:** your current device is labelled "This device" and can't be signed out from here. You can sign out any other single session, or all others after a confirmation.
- **Delete account** (at the bottom of the page)
  - **Download data:** saves your profile and settings as a JSON file first.
  - **Delete:** the dialog lists what will be lost, such as 1,284 photos. The button only turns on once you type your username and enter your password, and a wrong password shows an error.
  - **After deletion:** the data is wiped and a "Your account has been deleted" page explains what happened. "Create a new account" there brings back the sample user so you can try again.

Two choices to check: deletion happens immediately with no grace period or undo, as you described. The page also shows all three sections on one scrolling page with a side menu, not separate tabs, so that "Delete account" sits at the bottom. On phones the menu becomes a strip along the top.
