# Design direction

**Catatan lapangan**: a field notebook for a software and hardware engineer. White
paper, black ink, neutral hairlines, one blue signal colour, editorial serif
headlines with quiet sans body text and mono annotations for data. The identity
comes from typography, hairlines and place coordinates, not from gradients or
glow. No warm or pastel tints: backgrounds are white, dark bands are black.

## Palette

| Token          | Value     | Use                                          |
| -------------- | --------- | -------------------------------------------- |
| `paper`        | `#ffffff` | Page background (pure white)                 |
| `surface`      | `#ffffff` | Raised sheets, image frames, chips           |
| `wash`         | `#f5f5f5` | Hover states on quiet controls               |
| `ink`          | `#0a0a0a` | Text, dark bands (black)                     |
| `sub`          | `#525252` | Secondary text (7.8:1 on white)              |
| `line`         | `#e5e5e5` | Hairlines, borders                           |
| `line-2`       | `#a3a3a3` | Stronger borders                             |
| `accent`       | `#1d4ed8` | Blue signal: primary action, focus, active   |
| `accent-2`     | `#1e40af` | Accent hover state                           |
| `accent-light` | `#60a5fa` | Blue signal on ink surfaces (7.8:1 on black) |

The blue is a signal, not a theme: primary CTA, focus ring, active nav rule, key
numbers. Nothing else. Text checks: ink on white 19.8:1, sub on white 7.8:1,
white on accent 6.7:1, footer copy stays at 60% white or higher on black.

## Type

- Display and headings: **Newsreader** (variable serif), weight around 460 to 500, tight tracking.
- Body and UI: **Instrument Sans** (variable), 400 to 650.
- Data, coordinates, language names, chip keys: system mono, small.

No uppercase section labels, no letter-spaced eyebrows, no mono headlines.

## Copy voice

Plain Indonesian, first person, verbs and facts before adjectives. Say what was
built and with what. No em dashes, no slogan headings, no unsupported claims.
Headings name the content; captions explain what the reader is looking at.

## Layout

Four rhythms, not one template: split hero, numbered work list, two-column
profile, dark closing band. Sections use a hairline system rather than cards and
shadows. Radii stay at 2 to 4px.

## Responsive

Mobile is its own state, not a squeezed desktop. The hero becomes two columns
from 768px so the portrait stays a portrait on tablets; below that the arch is
capped at 380px and centered. Contact and the skills list collapse to one column
through the tablet range (contact rejoins at 1024px), so long emails and skill
names do not break mid-word. Tap targets reach 44px on coarse pointers (footer,
nav, filters, pagination, standalone links, close button), footer lists drop
their extra gap when targets grow, and the mobile menu closes on Escape with
focus returned to the menu button. Verified from 320 to 1440 with no horizontal
overflow.

## Motion (borrowed from majaAI-fe)

- **Entrance:** opacity 0 + 14px rise, 700ms, `cubic-bezier(.22,1,.36,1)`,
  staggered 90ms per element. Hero only.
- **Hero pointer light:** 300px radial accent light following the cursor,
  0.32s opacity fade, fine pointers only.
- **Scroll depth:** each major section is a sticky paper sheet. Overlap is
  `clamp(88px, 16vh, 176px)`; the sheet lifts 24px, scales to 0.984 and darkens
  its bottom edge by 18%. One `--depth` value driven by a rAF scroll listener.
- **Reveal:** one-shot IntersectionObserver per block, same curve, 700ms,
  55 to 70ms stagger for lists and skill meters. Blocks already in view play on
  mount via double rAF.
- **Flow diagram:** three nodes bob 5px, 2.4s, 2 alternate iterations, paused
  until the diagram enters the viewport. The two bridge lines draw in with
  `scaleX(0)` to `scaleX(1)` (700ms, second line delayed 160ms) once the
  diagram is flowing.
- **Kicker line:** the accent rule before section kickers scales in from the
  left after its block reveals.
- **Row hover:** project rows nudge the title 6px right and turn the row number
  blue; skill rows nudge 5px right. Contact links indent 6px, turn their label
  blue, and shift the arrow diagonally. Footer links grow an underline from the
  left and the email link turns light blue.
- **Copy email:** the contact page has a copy button with Clipboard API and
  textarea fallback. It swaps to "Tersalin" for 2.2s and announces the result
  through a polite live region.
- **Footer:** blocks reveal with 90ms delays and a "Kembali ke atas" button
  scrolls to the top smoothly unless reduced motion is set.
- **Hover:** 2px lift and border darkening on real controls only; 3px lift on
  clickable cards. Non-interactive exhibits do not react.
- **Reduced motion:** every animation, the pointer light, reveal classes,
  hover nudges, and the scroll depth layer are disabled when
  `prefers-reduced-motion: reduce`; JS checks the media query and re-evaluates
  on change.
