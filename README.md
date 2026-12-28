# Birthday Stories ✦

A configurable, static birthday experience. Works with GitHub Pages: no backend, package manager, build step, or paid services.

## Quick start
1. Open `config.js` and edit the recipient, sender, greeting, cards, prayers, wishes, stars, and letter.
2. Choose `theme`: `moonlight`, `rose`, `ivory`, or `aurora`.
3. To add photos, put JPG/PNG/WebP files in `assets/`, then populate `photos` in `config.js` with `{ src: 'assets/photo1.jpg', caption: 'Our day out' }`.
4. To add music, place an MP3 in `assets/` and set `music: 'assets/music.mp3'`. The visitor must click the music button to start playback.
5. Set individual `show` flags to `false` to hide chapters. Change card entries to add, remove, or reorder cards.
6. Open `index.html` locally to preview. Internet is needed for the optional Google Fonts; local fallback fonts are provided.

## Deploy on GitHub Pages
1. Create a public GitHub repository, for example `birthday-stories`.
2. Upload the *contents* of this folder to the repository root, including `index.html`.
3. Go to **Settings → Pages → Build and deployment**; choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
4. Visit `https://YOUR-USERNAME.github.io/birthday-stories/` after deployment.

## Notes
- The public theme is fixed by `config.js`; visitors cannot switch themes.
- The default prayers are original personal supplications, not quotations attributed to the Quran or hadith.
- The site is public if published to a public GitHub Pages repository. Do not include private images or messages you do not have permission to share.
- Generated botanical illustration is in `assets/botanical-night.png`. Visual in this file was generated with Microsoft Copilot.
- Google Fonts are loaded from a CDN; the site remains usable without them.

## Visual Creator Studio
Open **`studio.html`** to use the visual editor. It provides a live *design* preview, recipient presets, four themes, card and photo editors, animation controls, wish editing, and chapter toggles.

1. Make changes in the Studio.
2. Click **Export config.js**. Your browser saves a new configuration file.
3. Replace the existing `config.js` with that downloaded file.
4. Open or refresh `index.html` to see the full interactive result.
5. Commit/upload the updated files to GitHub Pages.

**Important:** The design preview is not a full interactive iframe and does not automatically save your edits. Export to keep changes. Use **Backup as JSON** to save your work and **Restore JSON backup** to import it later. Photo paths refer to files you must upload separately. No personal data is sent to a server by the editor.

## Guided Story Mode
The site now opens as an interaction-driven journey, not a long scrolling page. Visitors progress through one full-screen chapter at a time. They must open a message card, select a memory, touch a star, draw a wish, and blow out all three candles before the next chapter unlocks. A progress indicator and Previous chapter button keep navigation clear. Chapters disabled in `config.js` are automatically skipped.

## Cinematic Edition
This edition adds a glowing envelope reveal, drifting petals, a twilight garden environment, animated card entrances, Polaroid reveals, a richer celestial scene, and an iris-like full-screen transition between chapters. Animation intensity is configured using `motion: 'cinematic' | 'balanced' | 'calm'`. The visitor's reduced-motion system preference is honored.

The garden and botanical backgrounds were generated for this project. Visual in this file was generated with Microsoft Copilot.

The entire site is static and works on GitHub Pages. For best results, test on a phone after deploying. The package includes no paid assets or required JavaScript libraries.

## Popup Carousels (new)
The cards and memory room now open as full popup galleries, with animated next/previous slides, captions, keyboard arrow navigation, and automatic numbering. Add 1–30+ photos or any number of message cards through the Creator Studio. See **AUDIO-AND-GALLERY-GUIDE.md** for exact photo, card and MP3 setup instructions.

## Heirloom Book & Album Edition
Prayer cards now resemble gilded stationery with 3D page-turn transitions. Photo slides animate as layered album prints. Subtle synthesized interaction chimes are controlled with `soundEffects` in the Studio or `config.js`. No additional sound library is needed.

## Journey update
The cake now comes immediately after the welcome. Once the visitor blows out all candles, the configured background music is requested automatically from that interaction (browser audio rules still apply). Cards and photos advance directly from the last carousel slide into the next story chapter without requiring a separate close or Continue button. The star chapter is a full-screen dark celestial environment with 210 decorative stars plus configurable interactive wish stars.

## Fixed visitor experience and deployment
The visitor-facing theme picker has been removed. All content and visual settings are configured before publishing via `config.js` or the local Creator Studio. Default star field: 600 decorative stars plus 24 configurable interactive wishes. See **DEPLOY-TO-GITHUB.md** for the full local configuration workflow, exact publish file list, GitHub Pages setup, and update instructions.
