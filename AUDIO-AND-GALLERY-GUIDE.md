# Photos, Cards and Audio: Simple Setup

## Add 1 to 30+ photographs
1. Place your photos in `assets/` with names such as `photo01.jpg`, `photo02.jpg` and so on.
2. Open `studio.html`, choose **Add a photo** for each image, and enter the path and caption.
3. Click **Export config.js** and replace the existing `config.js` in the project folder.
4. Refresh `index.html` to see the gallery.

Alternatively, edit the `photos` array in `config.js`:

```js
photos: [
  { src: 'assets/photo01.jpg', caption: 'Our favorite day together' },
  { src: 'assets/photo02.jpg', caption: 'A little moment worth remembering' },
  { src: 'assets/photo03.jpg', caption: 'More adventures ahead' }
]
```

The carousel automatically supports 1, 5, 30, or more photos. Each slide has its own caption and Previous/Next controls. Use compressed WebP/JPEG photos (roughly 150–500 KB each) to keep mobile loading quick. Photos are **not** embedded by the Studio: upload the actual image files too.

## Add prayer cards and notes
Open `studio.html` and edit **Prayers & message cards**. Add as many as you like. Each becomes a separate animated card in the popup carousel. Or edit `cards` in `config.js`:

```js
{ icon: '☾', category: 'Prayer', title: 'For your new year', text: 'May Allah grant you peace, good health and barakah. Ameen.' }
```

## Add background music
1. Use an MP3 file you own or have permission to use.
2. Put it in `assets/` as `birthday-music.mp3`.
3. In `studio.html`, set **Optional music file path** to `assets/birthday-music.mp3`, then export `config.js`.
4. Or directly edit `config.js`:

```js
music: 'assets/birthday-music.mp3',
```

5. Refresh the website. A **♫ Music** button appears in the upper-right corner. The visitor clicks it to start or pause music.

**Important:** Browsers restrict audio autoplay. Music will not begin automatically without a user interaction. For best compatibility, use MP3 at 128–192 kbps and keep the file reasonably small. Leave `music: ''` to hide the control.

## Publish on GitHub Pages
Upload the full site folder contents to the repository root, including all files in `assets/`. Enable GitHub Pages from `main` / `/(root)`. Remember: a public GitHub Pages site makes its uploaded images, audio and messages publicly accessible.

## Optional page-turn sounds
The website includes subtle, synthesized page-turn chimes that require **no additional audio files**. They play after a visitor interacts with the gallery and can be switched off in the Creator Studio under **Subtle card and page-turn sound effects**, or by setting `soundEffects: false` in `config.js`. They are separate from optional background MP3 music. Calm animation mode and reduced-motion preferences also suppress these effects.
