# Valentine Website (GitHub Pages friendly) 💘

A tiny, playful "Will you be my Valentine?" website — **static HTML/CSS/JS** (no build tools needed).
It uses your photo at `assets/photo.jpg`.

## Customize
Open `script.js` and change:
- `toName`
- `fromName`
- `askLine`
- `yesTitle`
- `yesText`

You can also pass names via URL:
- `?to=HerName&from=YourName`
- optional: `&msg=CustomMessage` and `&title=CustomTitle`

Example:
`https://YOUR_USERNAME.github.io/YOUR_REPO/?to=Sunflower&from=Charles`

## Deploy on GitHub Pages
1. Create a new GitHub repo (public is easiest).
2. Upload these files/folders to the repo root:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/`
3. Go to **Settings → Pages**
4. Set **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` (or `master`) / **root**
5. Open the URL GitHub gives you 🎉

## Replace photo
Just overwrite `assets/photo.jpg` with your own image (same filename).

Happy Valentine's Day! ✨
