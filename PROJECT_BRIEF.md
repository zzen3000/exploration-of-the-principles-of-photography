# Project brief — Exploration of the Principles of Photography

## Objective

A single-page digital exhibition for four photographs by **Muhamad Syazmi Rafizee Bin Rasid**, made for GKU1033 Digital Photography & Social Media Imaging at UNIMAS, Faculty of Applied and Creative Arts. The site is not a commercial portfolio: it exists so a visitor reads the four photographs as four studies, one per principle of art — harmony, variety, contrast, emphasis.

The photographs are the content. Everything else — type, colour, motion, the 3D sheet — exists to pace how they are seen.

## Audience

- Course assessors and classmates, who need the principle, the title and the reading of each frame quickly.
- Photographers and designers arriving from a link, who judge the work on reproduction quality and restraint.
- Phones first in practice: most arrivals are mobile, so the mobile composition is the primary one, not a reduction of the desktop one.

## Content inventory

| Item | Status | Source |
| --- | --- | --- |
| Four photographs, 3024×4032 / 3607×2705 | Available | `assets/source/`, derived from the supplied originals |
| Titles, descriptions, principle per photograph | Available | Supplied captions, used verbatim |
| Camera, lens, exposure, date per frame | Available | EXIF of the originals |
| Photographer's name, genre, programme | Available | Brief |
| Instagram `@roughmidnight13` | Available | Brief |
| Contact email | **Missing** — shown as a labelled placeholder, no address invented | Brief |
| Biography, statement, awards, equipment list | **Not available** — the About section carries no invented biography; a labelled slot marks where it goes | Brief |

Locations are read from EXIF GPS and named at country/city level only: Kuala Lumpur for the train frame, the Sabah coast for the boat frame. The other two carry no GPS, so no location is shown for them.

## Constraints

- React + Vite + TypeScript, GSAP + ScrollTrigger (+ `@gsap/react`), Three.js with React Three Fiber for one scene only.
- Static output, no backend, deployable to GitHub Pages under a repository sub-path.
- CSS custom properties and modular stylesheets; no UI framework.
- Supplied photographs only. No stock, no generated imagery presented as the photographer's work.
- No e-commerce, booking, client management.

## Success criteria

1. The four frames are reproduced at full quality, in native proportions, at every viewport.
2. A visitor can read the exhibition without touching a hover state.
3. Keyboard and screen-reader users can open, move through and close the viewer.
4. No console errors, no failed requests, no broken asset paths; production build passes.
5. The 3D sheet never blocks first paint and degrades to a static sheet.

## Non-goals

A blog, a print shop, a CMS, a multilingual edition, a separate page per photograph. One page, four chapters, one viewer.
