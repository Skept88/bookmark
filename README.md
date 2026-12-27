# Bookmark

![Bookmark: a thumbnail list of the links you save](cover.png)

A thumbnail list of the links you save. It installs on a phone and saves pages from the share menu.

## Get it

Open **https://skept88.github.io/bookmark/** on your phone.

- **Android:** in Chrome, tap the menu, then **Add to Home screen** and **Install**. After that, share any page and choose **Bookmark**.
- **iPhone:** tap **Phone setup** in the app and follow the one-time shortcut steps. After that, share any page and choose **Bookmark**.

## How it works

- `index.html` is the whole app. Links are kept in the browser's own storage on each device.
- `sw.js` keeps it working offline. It asks for the page without the shared link, so the host doesn't receive saved links.
- `manifest.webmanifest` makes it installable and adds it to Android's share menu.

Thumbnails come from WordPress.com's mShots service, or from YouTube for its videos.
