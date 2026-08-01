# The Museum of Us

A private, cinematic exhibition website — a gift for Mathilde, built for International Girlfriend Day.

Seven galleries, museum doors, hidden easter eggs, and a soft piano soundtrack, all wrapped in a warm cream-and-brass "luxury storybook" look.

## 1. Add your own photos

All images live in `public/images/`. The site currently ships with soft placeholder images so it runs and looks complete out of the box — replace them with real photos **using the same filenames**, or change the paths in `src/data/content.json`.

| File | Used in |
|---|---|
| `beginning.jpg` | Gallery I — The Beginning |
| `wall-1.jpg` … `wall-6.jpg` | Gallery II — Learning Each Other |
| `adventure-1.jpg` … `adventure-4.jpg` | Gallery III — Our Adventures |
| `little-1.jpg` … `little-4.jpg` | Gallery IV — The Little Things |
| `version-1.jpg` … `version-5.jpg` | Gallery V — My Favorite Versions of You |
| `final.jpg` | The closing room |

For best quality, use photos at least 1200px wide. They lazy-load automatically.

## 2. Add your own words

Everything else — dates, titles, memories, letters, future plans, and the easter-egg messages — lives in one file:

```
src/data/content.json
```

Open it and replace anything that says "Replace with...". No component code needs to change. A few notes:

- In `letters[].body`, use `\n\n` for paragraph breaks — they're preserved and rendered in a handwritten font.
- `futureWing[].status` can be any short label (defaults use "Coming soon" / "Reserved for our future").
- `easterEggs` holds the text for the three hidden surprises (see below).

## 3. Add the music (optional but recommended)

Drop a soft piano/ambient MP3 at:

```
public/audio/piano.mp3
```

The mute/unmute button in the top-right corner controls it. If the file is missing, the site plays silently — nothing breaks.

Good royalty-free sources: Pixabay Music, YouTube Audio Library, or any track you've licensed.

## 4. Hidden surprises already built in

These are intentionally not explained anywhere in the UI:

- A small flower near Gallery I opens a secret note.
- Five faint hearts are tucked into different galleries — finding all five unlocks a hidden room.
- Double-clicking the final photo in the closing room reveals one more message.

Edit their text in the `easterEggs` block of `content.json`.

## 5. Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## 6. Publish it to GitHub Pages

**Option A — GitHub Actions (recommended, fully automatic):**

1. Create a new GitHub repository and push this project to it:
   ```bash
   git init
   git add .
   git commit -m "The Museum of Us"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**, and under "Build and deployment" set **Source** to **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab). The included workflow (`.github/workflows/deploy.yml`) builds and deploys automatically.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.

**Option B — manual `gh-pages` branch:**

```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```
Then set **Settings → Pages → Source** to the `gh-pages` branch.

> `vite.config.js` already uses a relative `base: './'`, so the build works correctly at a project subpath without further edits.

## Tech stack

React 19 + Vite + Tailwind CSS v4 + Framer Motion, fully componentized under `src/components`, with reusable data in `src/data/content.json` and small hooks in `src/hooks`.

## Project structure

```
src/
  components/     one file per gallery + shared pieces (frames, envelopes, modals, ambience)
  data/
    content.json  everything you'll want to personalize
  hooks/
    useAudio.js          background music + mute state
    useHiddenHearts.jsx  the "5 hearts" easter egg
  App.jsx
  main.jsx
  index.css       design tokens (colors, fonts) + global styles
public/
  images/         photo slots
  audio/          piano.mp3 goes here
```

Happy International Girlfriend Day. 🤍
