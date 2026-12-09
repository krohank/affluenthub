# Affluent Hub — the jungle website (Next.js)

## Run it on your computer
1. Install Node.js 20 or newer (https://nodejs.org).
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:6969

## Build the live site
```
npm run build
```
This writes the finished site to the `out` folder — plain HTML, CSS, JS and images. Upload the contents of `out` to any host (Vercel, Netlify, Hostinger, cPanel). To preview the build locally: `npm start`.

On Vercel you can also import the folder as a Next.js project; it detects everything itself.

## Where things are
- `components/IntroFilm.js` + `components/introXf.js` — the opening scroll film (golden AFFLUENT HUB monolith, flying through the "U" into the jungle). The frames are in `public/intro/d` (desktop) and `public/intro/m` (phone). It plays on every fresh visit to the home page, then scrolls into the lion hero. Add `?intro=0` to the address to skip it, `?intro=1` to force it. The Skip intro button jumps straight to the lion.
- `components/WalkThrough.jsx` — the old "Welcome to the jungle" walk-through. No longer used: the home page now opens straight on the lion hero.
- `components/Site.jsx` — page logic: smooth scrolling (Lenis), the lion hero, the specialists film, routing, the contact form.
  - WhatsApp number: `WA_NUMBER`, contact email: `MAIL_TO`, form relay: `FORM_URL` (FormSubmit) — all at the top of the file.
  - WhatsApp messages per section: `waLinks()`; per service: search for `I would like to talk about`.
- `components/View.jsx` — the page markup (all pages).
- `app/globals.css` — all styles. The sticky WhatsApp button, chapter "Email us" bark signs and hero fixes are at the end.
- `lib/routes.js` — the list of pages and their titles.
- `public/assets` — images, frame sheets and videos.
