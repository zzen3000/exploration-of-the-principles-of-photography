# Testing report

Run on the final code, in this workspace, 12 December 2026.

## Commands

| Command | Result |
| --- | --- |
| `npm run lint` (oxlint) | 0 errors, 0 warnings — 30 files, 116 rules |
| `npm test` (vitest) | 4 files, 24 tests passed, 448 ms |
| `npm run build` (tsc -b + vite) | passed in 386 ms |
| `BASE_PATH=/exploration-of-the-principles-of-photography/ npm run build` | passed; `dist/index.html` references `/exploration-of-the-principles-of-photography/assets/…` |

Build output: `index.html` 0.42 kB, CSS 25.94 kB (6.15 kB gzip), app JS 365.50 kB (123.96 kB gzip), 3D chunk 920.46 kB (243.42 kB gzip, lazy — only fetched when the contact sheet scrolls into view), Fraunces latin 121 kB and Instrument Sans latin 30 kB (self-hosted, `unicode-range` subsetting).

## What the tests cover

- `src/data/photographs.test.ts` — four frames in order, unique ids matching the generated manifest, every description present and intact, all four principles once, a filter for every category in use, EXIF fields present, series lists every photo, image placeholders are dark (relative luminance < 0.12).
- `src/lib/images.test.ts` — base-path prefixing, one `srcset` candidate per width, pixel widths (not long edges) for portrait frames, landscape widths, largest-JPEG fallback, intrinsic dimensions.
- `src/lib/viewer.test.ts` — forward/backward stepping with wrap-around, single-photo case, full cycle stability.
- `src/App.test.tsx` — hero renders exactly one `h1` containing the name and the series title; `Photo` emits AVIF/WebP/JPEG sources, intrinsic width/height, eager + high-priority loading, and the alt text.

## Browser checks

Run through the built-in browser at 390×844, 768×1024 and 1440×900.

- **Layout:** no horizontal overflow, 0 clipped text, 0 overlapping elements, 0 low-contrast findings, 0 broken images, no fonts failed to load, no layout-shift findings, no small-tap-target findings, no axe serious or moderate violations — at all three widths.
- **Viewer:** opens from a frame (dialog with caption and EXIF), `→` steps to the next photograph, `Escape` closes it, close button works, and the page is interactive again afterwards (a filter click succeeded after closing).
- **Filtering:** `Travel` leaves one frame and shows its caption; `Seascape` restores the three seascapes.
- **Mobile:** the `Index` panel opens and navigates to a chapter; the viewer opens and closes at 390 px.

## Not verified here

- **Reduced motion** in a real browser: no emulation was available in this session. The branch is exercised by code (`useReducedMotion`, `gsap.matchMedia`, CSS `prefers-reduced-motion`) but not observed.
- **The static contact sheet on a reduced-motion machine**: the phone-width run does prove the fallback renders, since the 3D sheet is wide-screen only there.
- **Real devices and browsers** (iOS Safari, Firefox): not available.
- **Deployment**: the workflow is written and the sub-path build is verified, but nothing was pushed and no published URL was opened.
- **Lighthouse numbers**: not measured here; the payload figures above are from the build output.
