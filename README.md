# Bookmark

A thumbnail list of the links you save. It installs on a phone and saves pages from the share menu.

Open it at https://skept88.github.io/bookmark/

- `index.html` is the whole app. Links are kept in the browser's own storage on each device.
- `sw.js` keeps it working offline. It asks for the page without the shared link, so the host doesn't receive saved links.
- `manifest.webmanifest` makes it installable and adds it to Android's share menu.

Thumbnails come from WordPress.com's mShots service, or from YouTube for its videos.
