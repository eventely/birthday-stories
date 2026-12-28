# Birthday Stories: Configure, preview and deploy

## A. Configure locally (before publishing)

1. Extract this ZIP to a folder on your computer.
2. Open `studio.html` in a browser. This is the **authoring tool**, not part of the public birthday experience.
3. Set recipient, sender, relationship, theme, animation, sound, cards, photos, wishes, stars, and chapter visibility.
4. Set **Decorative stars** to 600 by default (100–1000 supported). The **Star messages** box accepts one wish per line. The default configuration includes 24 wishes.
5. Click **Export config.js**. Replace the `config.js` file in the extracted folder with your exported file.
6. Open `index.html` locally and check your story. If you add photos or music, copy those files into `assets/` first.
7. Keep a JSON backup from Studio so you can edit again later.

The public birthday website reads `config.js` when loaded. Visitors cannot change the configured theme, content, or star count from the website. There is **no private server-side backend**: the configuration is a public JavaScript file, so never store secrets in it.

## B. Which files to publish

Upload to the root of your GitHub repository:

- `index.html`
- `config.js`
- `app.js`, `story.js`, `cinematic.js`, `carousel.js`, `starfield.js`
- `style.css`, `story.css`, `cinematic.css`, `carousel.css`, `starfield.css`
- the entire `assets/` folder, including any photos and music

**Do not upload** `studio.html`, `studio.js`, or `studio.css` if you want the configuration editor to remain local-only. Those files are only for the creator.

## C. Publish using the GitHub website (no command line)

1. Sign in to GitHub and create a **new public repository**, e.g. `birthday-stories`.
2. In the repository choose **Add file → Upload files**. Drag in the publishing files above (and the `assets/` folder). Commit them to `main`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then click **Save**.
6. When publishing finishes, visit `https://YOUR-USERNAME.github.io/birthday-stories/`.
7. Test the entire journey on a phone. If the page shows 404, verify `index.html` is in the repository root and Pages is using `main` / `/(root)`.

GitHub's official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository

## D. Publish using Git (optional)

From the folder containing your website files (exclude the Studio files if desired):

```bash
git init
git branch -M main
git add .
git commit -m "Publish birthday story"
git remote add origin https://github.com/YOUR-USERNAME/birthday-stories.git
git push -u origin main
```

Create the empty GitHub repository first. If you initialized it with a README, use clone/pull instead of pushing unrelated histories.

## E. Update later

1. Open your local `studio.html`, edit and export a new `config.js`.
2. Replace `config.js` in the repository via **Add file → Upload files**, or commit/push with Git.
3. Upload new photos/music if you referenced them.
4. GitHub Pages republishes when the selected branch changes. Refresh your website, possibly with a hard reload to bypass browser cache.

## F. Audio and privacy

- Put an MP3 in `assets/birthday-music.mp3`, then set `music: 'assets/birthday-music.mp3'` in Studio or `config.js`.
- The website attempts to start music after the final candle is blown out; browser restrictions may require pressing the Music button.
- Page-turn chimes use the Web Audio API and need no audio file.
- **Everything you publish to public GitHub Pages is public**, including photos, prayers, captions and music. Only use assets you have permission to share.
