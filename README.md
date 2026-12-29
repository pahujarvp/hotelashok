# Hotel Ashok, Ratlam

Static hospitality website for **Hotel Ashok (होटल अशोक)** — 21/2, Station Road, Ratlam, Madhya Pradesh 457001.

- **Live Site:** https://hotelashok.cc.cd

## Structure

- `index.html` — Main single-page site (Hero, Rooms & Gallery, Ratlam Guide, Reviews, About, Contact)
- `blog/places-to-visit-in-ratlam.html` — Top 3 / Top 5 / Top 10 Ratlam sightseeing guide
- `privacy-policy.html` & `terms.html` — Legal pages
- `styles.css` & `tailwind.css` — Pre-compiled Tailwind CSS and custom Rajwadi/paper-cut styles
- `script.js` — Mobile menu, copy-address toast, cookie banner, guide modal, and scroll animations
- `images/opt/` — Optimized WebP photos and paper-cut stickers
- `_headers`, `wrangler.jsonc`, `.assetsignore` — Cloudflare Workers Static Assets config

## Local Preview

```powershell
python -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Smoke Check

```powershell
node --check script.js
node tests/check-dom.js
```

## Deploy

```powershell
npx wrangler deploy
```
