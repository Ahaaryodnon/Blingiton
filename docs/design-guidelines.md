# Design System

## Colour Palette
- Noir Ink `#111111` – primary text.
- Midnight Slate `#0f1115` – deep backgrounds.
- Atelier Plum `#5d3d53` – brand accent & CTA.
- Blush Quartz `#d9b9a2` – highlights & gradients.
- Bone Ivory `#f7f3ef` – primary background.
- Soft Fog `#e4ddd7` – cards, dividers.
- Warm Grey `#aba39b` – secondary text.

## Typography
- Serif display: Playfair Display (400/600/700) for headings, letter-spacing +0.5px.
- Sans body: Source Sans 3 (300/400/600) for paragraphs, buttons, nav.
- Line lengths capped at 65ch; leading 1.6 for readability.

## Layout & Components
- 12-column fluid grid capped at 1200px, 90vw gutters on mobile.
- Hero variations: split grid (desktop) to stacked (mobile) with `grid-two` utility.
- Cards use 1rem radius, drop shadow 0 10px 25px rgba(17,17,17,0.06).
- Buttons adopt pill shape with 0.85rem vertical padding; outlines invert on hover.
- Accordion and filters leverage accessible buttons (aria-expanded toggled in JS).
- Forms use 0.75rem inputs with focus outlines in Atelier Plum for WCAG AA.

## Interactions
- 300ms ease transitions for buttons, nav, accordion reveals.
- Sticky header with mobile slide-in nav triggered via `.nav-toggle` (see `assets/js/main.js`).
- Gallery filters rely on `data-category` attributes; degrade gracefully without JS (all visible).

## Accessibility
- Skip link for keyboard navigation.
- Minimum colour contrast ratio 4.5:1 on GC backgrounds; light sections use dark text.
- Motion kept subtle; no autoplaying media.

## Performance
- Font loading via Google Fonts `display=swap` to avoid FOIT.
- Hero images referenced via CSS `data-img` tokens for easy swapping and lazy integration with a CMS.
