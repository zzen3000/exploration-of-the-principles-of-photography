# Exploration of the Principles of Photography

A single-page exhibition of four photographs by **Muhamad Syazmi Rafizee Bin Rasid**, made for GKU1033 Digital Photography & Social Media Imaging at UNIMAS, Faculty of Applied and Creative Arts.

Each chapter is one principle — harmony, variety, contrast, emphasis — with the supplied title, description and camera metadata. React + Vite + TypeScript, GSAP for scroll motion, one Three.js contact sheet, deployable to GitHub Pages.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # vitest
npm run build      # tsc -b && vite build
npm run preview    # serve the production build
npm run images     # regenerate responsive images from assets/source
```

## Content

All copy lives in one typed file: `src/data/photographs.ts` — photographer, the four photographs (title, description, alt, category, location, EXIF), the series and the filter categories. Descriptions are the photographer's supplied text, unchanged.

Two items are deliberately marked, not invented:

- **Contact email** — shown as "To be added" in `Contact`.
- **Biography and equipment list** — the About section states that a longer statement is unavailable and reserves the space.

## Images

The four camera originals are HEIC/JPEG, two of them Display P3 with GPS EXIF. `assets/source/` holds **masters**: EXIF orientation applied, converted to sRGB, capped at 2600 px, all metadata (including GPS) stripped.

`npm run images` (Sharp) derives 480/960/1600/2400 in AVIF, WebP and JPEG into `public/images/<id>/`, and writes `src/data/images.generated.ts` with intrinsic dimensions, the width list and a darkened dominant colour used as the placeholder behind each frame. Every `<picture>` offers AVIF → WebP → JPEG. The whole gallery is ~5.3 MB on disk; a visitor downloads one format per frame.

To swap a photograph, replace the master `assets/source/<id>.jpg`, run `npm run images`, and update the entry in `src/data/photographs.ts`.

## Deploy

`.github/workflows/deploy.yml` builds on push to `main`, sets `BASE_PATH=/<repo>/` so project-site URLs resolve, and publishes with GitHub Pages actions.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Local build with a sub-path: `BASE_PATH=/exploration-of-the-principles-of-photography/ npm run build`. Every asset goes through `asset()` in `src/lib/images.ts`, which prefixes `import.meta.env.BASE_URL`, so nothing 404s under a sub-path.

The site has **not** been deployed from this workspace; no published URL has been checked.

## Accessibility

- Single `<h1>`, landmark sections, visible skip link, focus-visible amber ring on every control.
- Viewer is a labelled `aria-modal` dialog: focus is trapped, Escape closes, arrows step, thumbnails carry `aria-current`, and focus returns to the trigger.
- Contrast measured against the final palette: bone/ink 15.68:1, muted/ink 6.39:1, amber/ink 6.83:1; the reversed bone band uses ink at 15.68:1 and muted-ink at 5.70:1.
- `prefers-reduced-motion` removes parallax, wipes and drift; the 3D sheet is replaced by a static four-up.
- The 3D sheet only loads on wide screens with WebGL, no reduced-motion preference, after scrolling near it; it is a separate lazy chunk.

## Credits

Photographs © Muhamad Syazmi Rafizee Bin Rasid. Type: Fraunces and Instrument Sans, self-hosted via Fontsource.
