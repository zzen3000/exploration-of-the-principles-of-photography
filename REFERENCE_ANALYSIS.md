# Reference analysis

## Method and its limit

Each site below was read through a text extraction of its live page, not rendered in a browser: the workspace reaches the public web through an allowlisted proxy, and this session had no render access to these domains. So the notes separate **what the page source shows** from **what is inferred**, and nothing here claims to have watched an animation run. Fonts, exact easing, shader work and transition timing are therefore unverified. Each entry says what would be needed to settle it.

## Primary references

### Sofia Shcherbak — phsofia.com
- **Shown:** a single-word logotype broken as `S(o) f ia`, one line of copy ("Capturing moments, one click at a time. Explore my portfolio"), no navigation text.
- **Inferred:** the logotype is the whole navigation; work is entered through the image, not a menu. The brief describes an animated filmstrip and a WebGL layer — plausible for this type of site but not verifiable from text.
- **Complexity:** high (WebGL filmstrip, image transitions).
- **Relevance:** the idea of *typing out* authorship — name as the interface — and of entering the work through a single gesture.
- **Adopt:** name-first entering, minimal chrome. **Reject:** a fully WebGL-driven first screen; too heavy for four photographs.

### Richard Prescott — richardprescott.com
- **Shown:** `RICHARD PRESCOTT /`, an all-caps strap `ADVERTISING, COMMERCIAL PHOTOGRAPHY / FOLIO '24`, then a counting sequence — `0 1 2 3 …` twice over.
- **Inferred:** an index driven by a numbered ticker, where the count *is* the navigation metaphor; images swap behind a fixed typographic rail.
- **Complexity:** medium (stateful index, crossfades, no 3D required).
- **Relevance:** strongest fit. A four-frame exhibition wants numbered chapters, not a grid of tiles.
- **Adopt:** numeric index as structure, hairline rules, one typeface carrying the whole interface. **Reject:** agency-scale density.

### Elizaveta Porodina — porodina.com
- **Shown:** a bare editorial list — DAZED × CHANEL BEAUTY, VOGUE RUSSIA, CAROLINA HERRERA × VANITY FAIR — closing with `SELECTED WORKS` and a credit line.
- **Inferred:** text list as gallery; images arrive on selection. Whitespace does the composing.
- **Complexity:** low technically, high editorially.
- **Relevance:** how little is needed around strong images.
- **Adopt:** the discipline of an unadorned caption. **Reject:** hiding the photographs behind a list — this exhibition has four, they should be seen.

### Peter van Alphen — petervanalphen.com/en/intro
- **Shown:** only the name in the extracted text; the `/intro` route suggests a gate before the work.
- **Inferred:** scroll-controlled sequence after an intro state.
- **Complexity:** unknown, unverified.
- **Relevance:** an explicit intro state rather than a hero banner.
- **Adopt:** the notion of a held opening frame that releases on scroll. **Reject:** a gate the visitor must clear before content — it taxes the assessor.

### LAYR Media — layrmedia.com
- **Shown:** repeated `PHOTO. VIDEO. CONTENT.` bands, numbered service sections `01 Ideation`, `02 Scripting & Strategy`, counter figures (50+, 6M+), testimonial blocks.
- **Inferred:** scroll-driven sections with marquee repetition.
- **Complexity:** medium.
- **Relevance:** the numbered-section rhythm and the confidence of repeated type.
- **Adopt:** numbered chapters, one repeated motif. **Reject:** commercial density, counters and testimonials — wrong genre.

### Bruno Simon — bruno-simon.com
- **Shown:** a fully spatial portfolio — a drivable world with an options panel (audio, quality, renderer WebGPU/WebGL), touch instructions, achievements, a behind-the-scenes stack note naming Three.js and TSL.
- **Inferred:** everything is 3D; the page is the scene.
- **Complexity:** very high.
- **Relevance:** proof that 3D can be a *place*, and a warning about cost.
- **Adopt:** the discipline of an off switch (quality/reduced-motion), and a real fallback. **Reject:** the world-as-navigation — four photographs do not need a game.

## Synthesised direction

Numbered editorial chapters (Prescott), captions kept bare (Porodina), name as the opening gesture (Shcherbak), a held first frame (van Alphen), numbered rhythm (LAYR), and one 3D moment that can be switched off or replaced by a static sheet (Simon). Nothing copied: no layout, typeface pairing, copy or code is taken from these sites; only structural lessons.

## What could not be verified

Fonts, colour values, easing curves, WebGL technique and mobile behaviour on all six sites. Settling any of them needs the domains allowed for a real browser render — one tap per domain — after which this document can be revised with measurements instead of inferences.
