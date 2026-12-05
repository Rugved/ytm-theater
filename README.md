# Theater Mode for YouTube Music

A Chrome extension that clears away everything on music.youtube.com except the album art and the playback controls.

<p align="center"><img src="icons/icon128.png" width="96" alt="icon"></p>

## Features

- Large, sharp album art over a soft blurred backdrop
- Previous, play/pause and next. Nothing else.
- Controls and cursor fade out when you stop moving the mouse
- Stays on after you reload the page

## Usage

| Action | How |
| --- | --- |
| Turn theater mode on/off | Click the toolbar icon, or press **Alt+T** |
| Exit | **Esc** |
| Play/pause, seek, volume | YouTube Music's own shortcuts keep working |

To change the shortcut, go to `chrome://extensions/shortcuts`.

## Install from source

1. Clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the repo folder.

## Privacy

Collects nothing and makes no network requests of its own. See [PRIVACY.md](PRIVACY.md).

## Packaging for the Chrome Web Store

```bash
zip -X -r store/ytm-theater-$(jq -r .version manifest.json).zip manifest.json background.js content.js theater.css icons
```

Raise `version` in `manifest.json` before every new upload. The listing text is in [store/LISTING.md](store/LISTING.md).

---

This is an independent project, not affiliated with or endorsed by Google or YouTube.
