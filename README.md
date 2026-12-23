# Internova Lab (Next.js)

The Internova Lab studio site, migrated to [Next.js](https://nextjs.org/) while keeping the original HTML, CSS, and JavaScript (including the scroll film and animations).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Project layout

| Path | Purpose |
|------|---------|
| `app/` | Next.js App Router (`layout.tsx`, `page.tsx`) |
| `app/site-body.ts` | Generated from `second-form-website/dist/index.html` (run `node scripts/extract-body.mjs` after HTML edits) |
| `public/` | Static assets: `styles.css`, `film.css`, `sections.css`, `app.js`, `film.js`, `assets/` |
| `second-form-website/` | Original static export (reference) |

Place font files and `courtyard.jpg` in `public/assets/` if they are not already there (see `second-form-website/START-HERE.txt`).

## Enquiry form (Formspree / Basin / Getform)

1. Create a form in [Formspree](https://formspree.io), [Basin](https://usebasin.com), or [Getform](https://getform.io) and copy its **POST URL**.
2. Add to `.env.local`:

```bash
NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT=https://formspree.io/f/mqpevgow
```

3. Restart `npm run dev` (or redeploy with the same variable in your host’s env settings).

Without that variable, the form stays in **preview mode** (local brief only). When set, submissions POST with fields `name`, `email`, `website`, `goal`, and `message` (full brief text).

## Open Graph / social preview

`app/opengraph-image.tsx` generates a 1200×630 share image (paper palette, brand mark, hero line, concept browser frame). Set your production URL so link previews resolve correctly:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

On Vercel, `VERCEL_URL` is used automatically if `NEXT_PUBLIC_SITE_URL` is unset.
