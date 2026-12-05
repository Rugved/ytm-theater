# Chrome Web Store listing: copy-paste sheet

## Store listing tab

**Name** (from manifest): Theater Mode for YouTube Music

**Summary** (from manifest, max 132 chars):
A distraction-free view for YouTube Music: just the album art and playback controls.

**Category:** Entertainment (alternative: Productivity → Tools)

**Language:** English

**Description:**

YouTube Music is busy: the queue, lyrics, comments, recommendations, search bar and sidebar all compete with the music. Theater Mode clears it all away.

Turn it on and you get:
• The album art, large and sharp, over a soft blurred backdrop
• Previous, play/pause and next. Nothing else.
• Controls and cursor fade away when you stop moving the mouse

How to use it:
• Click the toolbar icon or press Alt+T to turn theater mode on or off
• Press Esc to exit
• YouTube Music's own keyboard shortcuts keep working (space, j/k/l and more)
• Theater mode stays on after you reload the page

Privacy: the extension runs only on music.youtube.com, collects no data, and makes no network requests of its own. The only thing it saves is whether theater mode is on, kept in your browser.

This is an independent extension. It is not affiliated with or endorsed by Google or YouTube.

**Graphic assets** (you have to make these yourself):
- Store icon 128×128: `icons/icon128.png`
- At least 1 screenshot, 1280×800 or 640×400 (PNG/JPEG). Take it on music.youtube.com with theater mode on, in a window sized to 1280×800.
- Optional: small promo tile 440×280

## Privacy practices tab

**Single purpose:**
Shows a minimal full-screen view of the currently playing track on music.youtube.com, with only the album art and playback controls.

**Permission justifications:**
- `storage`: Saves one setting (whether theater mode is on), so it stays on after the page reloads.
- `scripting`: Adds the theater view to a music.youtube.com tab that was already open when the extension was installed or updated, so the toolbar button works without a page reload.
- Host permission `https://music.youtube.com/*`: The extension's only job is to change how music.youtube.com looks. It reads the current album art and forwards button clicks to the page's own player controls.

**Remote code:** No, I am not using remote code.

**Data usage:** Leave every data-type box unticked (the extension collects nothing). Tick all three certification boxes (no selling data, no unrelated uses, no creditworthiness).

**Privacy policy URL:** Not required when no user data is collected. If the dashboard asks for one anyway, use https://github.com/Rugved/ytm-theater/blob/main/PRIVACY.md
