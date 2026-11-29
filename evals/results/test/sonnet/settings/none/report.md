I've written `index.html` in the current directory. The script passes a Node syntax check, but I haven't opened the page in a browser, so none of it has been clicked through yet. It's a single file with inline CSS and JS and no external resources.

The sample user is Mara Lindqvist (`@mara.lindqvist`), a Berlin photographer with 482 photos. All data lives in memory, so a page reload brings the sample user back.

- **Profile:** Display name, username, email and bio (160-character counter) are validated. Username rules are 3–20 lowercase letters, numbers, dots or underscores, and a few names like `admin` are treated as taken. The Save and Discard buttons only enable when something has changed. "Change photo" accepts an image file up to 5 MB and shows it immediately, with a Remove option that goes back to initials.
- **Notifications:** A grid of five rows (new followers, comments, likes, weekly digest, product news), each with an email and a push toggle. Changes save instantly and show a short confirmation.
- **Security:**
  - **Password:** The change-password form checks the current password, a 10-character minimum, a strength meter and the confirmation field. The demo password is `lumio-demo-2024`, and it's shown on the page.
  - **Two-factor authentication:** Turning it on opens a setup dialog with a sample QR code and a key, and asks for a code. Use `123456`. Turning it off asks for confirmation.
  - **Active sessions:** Four sessions with device, location and last active. "This device" can't be signed out. Each other session has its own Sign out button, and "Sign out all other sessions" asks for confirmation first.
- **Delete account:** The dialog lists what will be lost and only enables "Delete forever" once you type the username. After deleting, the settings screen is replaced by a goodbye page. Its "Create a new account" button resets everything to the sample user so you can test again.

It also has a dark theme that follows the system setting, a responsive layout for narrow screens, and keyboard and screen-reader support.
