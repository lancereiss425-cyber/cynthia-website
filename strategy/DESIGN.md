# DESIGN — Quiet Radiance

Status: PROVISIONAL concept for Cynthia's direct review.

## Design thesis

A **trauma-informed house of witness**: not a museum of trauma, an NDE proof machine, or a generic Christian-ministry template.

The visual system should feel like entering a quiet room just before sunrise—darkness is real, but it is not dominant. The recurring distinctive asset is **The Thread of Love**: one luminous line that begins as an enclosing curve, passes through shadow, opens toward a horizon, and becomes a musical staff or intercession circle.

## Palette

| Token | Hex | Use |
|---|---|---|
| Midnight | `#121A2F` | Primary dark field and footer |
| Deep indigo | `#263250` | Secondary dark surfaces |
| Warm ivory | `#F7F1E6` | Page background |
| Paper | `#FFFDF8` | Cards and reading surfaces |
| Antique gold | `#B8914B` | Thread, rules, quiet emphasis |
| Terracotta | `#B86145` | Human warmth and sparse CTAs |
| Plum | `#63435B` | Music accents |
| Ink | `#20283A` | Body text |
| Mist | `#D9DCE5` | Lines and muted surfaces |

## Typography

- Display: a literary serif with warmth and high legibility.
- Body/UI: a restrained humanist sans.
- Large type uses fluid `clamp()`; never rely on image text.
- Reading width: 62–72 characters.

## Composition

- Mobile first; generous vertical rhythm and one decision per viewport.
- Wide asymmetric hero with copy on a quiet field and original symbolic art.
- Small caps/eyebrow text for provenance, not hype.
- Soft rectangular cards with restrained radii; avoid floating-glass template aesthetics.
- Subtle paper grain and hairline gold rules; no parallax or decorative noise.
- Real Cynthia appears only through verified embedded media or approved photography.

## Original imagery

1. Hero: symbolic passage from deep indigo shadow to warm dawn, joined by a luminous thread; no literal heaven or people.
2. Music: intimate grand piano in morning light; thread becomes a musical staff.

Every generated image is labeled in alt text and source notes as symbolic AI-created artwork, not a photograph or reconstruction.

## Motion

- One gentle reveal system and slow thread drift only.
- Respect `prefers-reduced-motion`; no animation is required to understand content.
- No autoplay audio/video, flashing, pulsing, or scroll capture.

## Route architecture

- `/` — Home / begin where you are
- `/story` — Gentle overview, timeline, “See you later,” full interview
- `/music` — Verified releases and listening links
- `/ministry` — Historic fruit and verified current public identity
- `/watch` — Interviews and media
- `/connect` — Prayer, speaking/media, social, optional public support link
- `/stewardship` — How claims are framed, sources, corrections, AI disclosure

## Technical gates

- SSR/raw HTML contains the content, internal links, and visible-content-only JSON-LD.
- Semantic landmarks, one H1 per route, strict heading order, visible focus, keyboard operation.
- WCAG 2.2 AA; 44px tap targets; no horizontal scroll at 390px.
- QA at 390 / 768 / 1280.
- Explicit image dimensions; no layout shifts; target LCP <2.5s, INP <200ms, CLS <0.1.
- Metadata, canonical paths, Open Graph, sitemap, robots, and `llms.txt`.

## B3P web rubric

| Dimension | Weight |
|---|---:|
| Agape integrity + core burden | 20 |
| Claim/source/theological integrity | 18 |
| Trauma safety + consent | 17 |
| Design / visual craft | 15 |
| Usability / accessibility | 12 |
| Brand coherence + distinctiveness | 10 |
| Content usefulness | 5 |
| Technical/AEO fit | 3 |

Ship threshold: at least 90/100 for this private concept; visual-craft rollup at least 4.5/5 with no AIC Website Design Rubric dimension below 4.0. Public release remains blocked on Cynthia's direct review regardless of score.

