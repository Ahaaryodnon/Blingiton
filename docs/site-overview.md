# BlingitOn Website Blueprint

## Sitemap & Navigation
1. Home (`index.html`) – hero, craftsmanship story, journey, featured commissions, testimonials, journal preview, CTA.
2. Collections (`collections.html`) – curated collection cards, materials promise, services, FAQ accordion, enquiry CTA.
3. Process (`process.html`) – process hero/timeline, four stages, responsible materials, collaboration tools, care promise, booking CTA.
4. Gallery (`gallery.html`) – portfolio hero, filterable masonry grid, lookbook CTA.
5. Journal (`journal.html`) – editorial hero, long-form articles, newsletter form.
6. Contact (`contact.html`) – enquiry form, contact details, appointment booking cards + modals, concierge services.

## Tone & Messaging Pillars
- Bespoke Craftsmanship: articulate hand-made precision and technical mastery.
- Conscious Luxury: emphasise ethical sourcing, traceable materials, and care services.
- Personal Stories: spotlight clients and milestone storytelling to humanise the brand.

## Component Inventory
- Global header/footer with sticky nav and skip link for accessibility.
- Hero variants (image card, centred hero, editorial hero).
- Feature list + stat card combo.
- Journey/stepper timeline.
- Cards grid with background imagery tokens (`data-img`).
- Accordion, filters, masonry gallery, testimonial figures, CTA pods.
- Forms (enquiry, newsletter, modal appointment requests).

## Content Notes
- All copy authored in British English and sized for SEO scannability (max 160 characters for meta descriptions).
- Testimonials and journal entries use contextual dates (updated October 2025) to feel current.
- Contact page clarifies response times and appointment expectations (two business days, 45–60 minute sessions).

## Accessibility & Performance
- Semantic headings, labelled navigation, aria attributes on interactive components.
- High contrast palette (dark ink on ivory, plum CTA) meeting WCAG AA for text and buttons.
- Images supplied as CSS background placeholders—replace with optimised WebP/JPEG when assets approved.
- JavaScript kept lightweight (under 5 KB minified) and deferred.

## Deployment Checklist
- Replace placeholder social links and map embed with live integrations.
- Connect forms to CRM (e.g., HubSpot or Netlify Forms) and configure spam protection.
- Add favicon + open graph imagery.
- Set up analytics (privacy-friendly) and cookie notice if required.
