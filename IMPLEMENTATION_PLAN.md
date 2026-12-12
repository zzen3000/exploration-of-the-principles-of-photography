# Implementation plan

## Architecture

```
/
├─ assets/source/          stripped sRGB masters (2400px long edge), no GPS
├─ public/images/<id>/     generated derivatives: avif, webp, jpg at 4 widths
├─ scripts/process-images.mjs   sharp pipeline: masters → derivatives
├─ src/
│  ├─ data/photographs.ts  typed content: photographs, series, photographer
│  ├─ components/          TopRail, Hero, Statement, Series, Chapters, About, Contact,
│  │                       Viewer (lightbox), ContactSheet (3D + fallback), Cursor, Footer
│  ├─ hooks/               useReducedMotion, useInView, useFocusTrap, useScrollLock
│  ├─ lib/                 image helpers (srcSet, sizes), motion setup, cn
│  ├─ styles/              tokens.css, base.css, per-component modules
│  └─ App.tsx, main.tsx
└─ .github/workflows/deploy.yml
```

Single route. Chapters and the viewer are sections and an overlay, not pages — a four-frame exhibition does not need routing. Escape, the close button and the arrows are the viewer's exits; browser history is not touched, so Back leaves the page rather than closing the overlay.

## Data model

```ts
type Photograph = {
  id: string                 // 'harmony', used in URLs (#harmony) and image folders
  index: string              // '01'
  principle: 'Harmony' | 'Variety' | 'Contrast' | 'Emphasis'
  title: string
  description: string        // supplied copy, verbatim
  alt: string                // written from what the frame shows
  category: 'Seascape' | 'Travel'
  location?: string
  width: number; height: number
  ratio: number
  dominant: string           // placeholder colour measured by the pipeline
  exif: { camera, lens, exposure, aperture, iso, focal, date }
}
type Series = { id, title, year, cover, photographIds, summary }
```

Filtering is by `category` (All / Seascape / Travel). With four photographs, the filter is honest: three seascapes, one travel frame.

## Phases

1. **Assets.** Sharp: apply EXIF orientation, convert to sRGB (two frames are Display P3), strip all metadata including GPS, cap at 2600px, save masters to `assets/source/`. Derive 480/960/1600/2400 in AVIF + WebP + JPEG, record dominant colour and dimensions to a JSON the data layer imports.
2. **Shell.** Tokens, base styles, fonts (self-hosted via Fontsource), top rail, footer, skip link.
3. **Content.** Hero, statement band, series strip, four chapters, about, contact — semantic HTML first, motion later.
4. **Viewer.** Dialog semantics, focus trap, escape, arrows, swipe, CSS fade/scale entrance, thumbnail strip.
5. **Motion.** GSAP context per section, `ScrollTrigger` with `matchMedia` breakpoints; cleanup on unmount; reduced-motion path that leaves everything visible.
6. **3D.** One `ContactSheet`: four textured planes on a shallow arc, slow drift, pointer/scroll influence. Loaded lazily when scrolled into view, skipped on reduced motion, touch and narrow screens; static 2×2 sheet otherwise, generated from the same derivatives.
7. **Deploy.** `base` from `BASE_PATH` env (default `/`), Pages workflow, README.

## Risks and decisions

- **Bundle weight.** Three.js is deferred to a lazy chunk behind an intersection observer; the contact sheet is the only consumer.
- **Portrait frames on wide screens.** Full-bleed never crops a portrait to landscape; the frame is height-capped at `92vh` and letterboxed by the dark ground.
- **P3 sources.** Converting two HEIC frames to sRGB without the profile handling produces dull output; the pipeline converts explicitly and the result is compared against the originals.
- **GitHub Pages base path.** Assets are addressed through a `asset()` helper that prefixes `import.meta.env.BASE_URL`, so a repository sub-path deploy does not 404. The deploy is not claimed until a published URL is checked.
- **Missing content.** No biography, and the contact email is unknown; both appear as visibly labelled placeholders rather than invented text.

## Verification

- `npm test` — data integrity (four photographs, unique ids, every description non-empty, native ratio maths) and viewer keyboard logic.
- `npm run build` — `tsc -b` strict, then Vite production build.
- Browser pass at 390 / 768 / 1280: no overflow, no overlap, viewer opens and closes by keyboard, images load at every breakpoint, no console errors.
- Lighthouse-style checks: LCP is the hero photograph, fonts preloaded, no render-blocking third party.
