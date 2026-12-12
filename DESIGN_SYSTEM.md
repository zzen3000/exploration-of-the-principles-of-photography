# Design system

## Direction

**A dark room with four windows.** The photographs are warm — amber sunlight, ember red, sand, one cool sheet of daylight through a train window. So the interface is a warm near-black, not neutral grey, and type is bone rather than white: the page reads as an exhibition wall lit by the pictures themselves. One band of the page reverses to bone-coloured paper, to break the dark into chapters and to give the captions a place to be read like a wall label.

Dark was chosen from the photographs, not assumed: three of four frames measure 60–70% deep shadow with a narrow saturated highlight, which disappears against a mid-tone background.

## Colour

Sampled from the four photographs, then adjusted for separation.

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#0C0A09` | Page ground, warm black |
| `--surface` | `#15110E` | Raised panels, viewer chrome |
| `--bone` | `#EDE4D6` | Primary text, the paper band |
| `--muted` | `#9C9184` | Secondary text, metadata |
| `--amber` | `#C98B45` | Accent: principle labels, rules, focus |
| `--ember` | `#A8452C` | Secondary accent, large decorative type only |
| `--sea` | `#6F8A85` | Tertiary, the travel chapter's label |

Measured contrast (WCAG 2.2, sRGB):

| Pair | Ratio | Use |
| --- | --- | --- |
| bone on ink | 15.68:1 | Body and display |
| muted on ink | 6.39:1 | Metadata, captions |
| amber on ink | 6.83:1 | Labels, links, focus ring |
| ember on ink | 3.34:1 | Decorative only, never body text |
| ink on bone | 15.68:1 | Reversed band |
| muted-ink `#5F564C` on bone | 5.70:1 | Captions on the paper band |
| amber-ink `#8A6A3C` on bone | 3.96:1 | Large text only (≥24 px) |

Focus is always `2px solid var(--amber)` with a `2px` offset, on every interactive element, no exceptions.

## Typography

- **Display:** Fraunces Variable — a soft serif with optical sizing; set at weight 300–400 with the `SOFT` axis raised, tight tracking (−0.02em), so the name and chapter titles read as printed matter rather than interface.
- **Text/UI:** Instrument Sans Variable — neutral grotesque for body, captions, navigation and buttons.
- **Numerals:** ui-monospace, for chapter numbers and EXIF values; tabular so they align in a column.

Scale (fluid, `clamp`):

| Step | Size | Use |
| --- | --- | --- |
| `--fs-display` | `clamp(2.9rem, 9vw, 8rem)` | Photographer name |
| `--fs-h2` | `clamp(1.9rem, 4.2vw, 3.2rem)` | Chapter titles, section heads |
| `--fs-h3` | `clamp(1.25rem, 2vw, 1.5rem)` | Collection title |
| `--fs-body` | `1.0625rem` / 1.65 | Descriptions |
| `--fs-meta` | `0.6875rem`, tracking `0.16em`, uppercase | Labels, EXIF, index |

Measure is capped at 34 characters for display and 46 for body copy — captions are short on purpose.

## Grid and spacing

- 12 columns, `max-width: 1680px`, gutter `clamp(16px, 2.4vw, 32px)`, page margin `clamp(20px, 5vw, 80px)`.
- Spacing scale: 4, 8, 12, 20, 32, 52, 84, 136 px (`--s-1` … `--s-8`). Sections use `--s-8` above and below on desktop, `--s-7` on mobile.
- Photographs do not sit on a uniform grid. Chapter 01 spans columns 1–7, 02 spans 6–12 dropped a half-chapter, 03 spans 2–8, 04 spans 7–12. Every frame keeps its native ratio; nothing is cropped to fit a slot.

## Image treatment

- Native aspect ratios preserved: 3:4 portraits and one 4:3 landscape; the layout absorbs the difference.
- No borders, no radii on photographs, no shadows: a 1px `--amber` hairline at 24% only on the active chapter.
- Hover (fine pointers): the frame scales 1.03 inside an overflow mask while the caption's rule draws across; the photograph itself never changes colour.
- Each photograph has a dominant-colour placeholder (`--photo-bg`) so no white flash precedes the image.

## Motion

- GSAP + ScrollTrigger only; CSS for hover and focus.
- Principles: reveal is a `clip-path` wipe bottom-to-top, 0.9–1.2s, `power3.out`; parallax never exceeds 8% of the image height; nothing loops in the periphery.
- Scroll-driven chapter numbers count up once; the hero scales 1.06 → 1 over the first viewport.
- The viewer fades in with a 0.97 → 1 scale on the frame (CSS), and fades out on close; focus returns to the frame that opened it.
- `prefers-reduced-motion: reduce` removes parallax, the wipe and the 3D drift; the page becomes a clean editorial document and the static contact sheet replaces the 3D one.

## Interaction and navigation

- Fixed 64px top rail: wordmark left, index `01 02 03 04 · About · Contact` right, hairline beneath at 12% bone. On mobile it collapses to a mark plus a menu button that opens a full-height panel.
- Links are text with a rule that draws on hover; buttons are rectangular, never pill.
- The custom cursor is a small amber label (`VIEW 01`) that trails the pointer on fine pointers only, and is disabled for reduced motion and touch. Default cursor remains visible.
