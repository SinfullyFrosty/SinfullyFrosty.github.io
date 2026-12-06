# Portfolio

My Roblox programmer portfolio. Static site, hosted on GitHub Pages.

## Editing

Everything on the page comes from **`content.js`**. Change text, games, projects and links there.
You don't need to touch `index.html`, `styles.css` or `main.js`.

Put images and videos in **`assets/`** and reference them by path, e.g. `"assets/game-one.png"`.

- Game thumbnails: 16:9, around 640×360, `.png` / `.jpg` / `.webp`
- Project media: a YouTube video ID works best. Short `.mp4` clips under ~15 MB also work.
  GitHub blocks files over 100 MB, so use YouTube for anything long.

## Preview locally

Open `index.html` in a browser, or run a tiny server from this folder:

```
npx serve .
```

## Publish on GitHub Pages

1. Create a **public** repo named exactly `SinfullyFrosty.github.io`.
2. Push these files to the `main` branch (the files go at the repo root, not in a subfolder).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. After a minute or two the site is live at **https://sinfullyfrosty.github.io**.

Every push to `main` updates the site automatically.

If you'd rather use a different repo name (e.g. `portfolio`), the site will be at
`https://sinfullyfrosty.github.io/portfolio/` instead. Everything still works because all paths are relative.

The empty `.nojekyll` file tells GitHub Pages to serve the files as-is. Leave it in.
