# Supreme Rolling Shutters — Website

Static marketing site for **Supreme Rolling Shutters** (Rajapalayam HQ · Madurai · Bangalore), a manufacturer and installer of motorized, gear, manual, high-security, polycarbonate and fire-rated rolling shutters.

Zero build step — plain HTML, CSS and vanilla JavaScript. Open `index.html` in a browser or serve the folder with any static host (Netlify, Vercel, GitHub Pages, cPanel, S3).

## Files

```
index.html            Markup, SEO meta, Open Graph, JSON-LD (LocalBusiness + FAQPage)
styles.css            Original design system (kept intact)
upgrade.css           Upgrade layer loaded after styles.css: layout fixes, responsive rules, new UI
script.js             App logic: i18n (EN ⇄ தமிழ்), calculator, map, sliders, concept studio, forms
enhancements.js       Progressive DOM decorations: mobile menu, tel links, FAQ keyboard, shutter motion
img/                  Optimised WebP photos (before1–4, after1–4, material)
favicon.svg           Inline SVG favicon
manifest.webmanifest  PWA manifest
robots.txt            Crawler rules
sitemap.xml           Sitemap
before*.png / after*.jpeg   Original full-resolution photos (not referenced by the page — archive only)
```

## Features

- **Price calculator** — operation type × material × size, live recalculation, optional 18% GST, itemised breakdown, copy-to-clipboard and a pre-filled WhatsApp quote.
- **Contextual recommendations** — appears under the calculator with relevant add-ons (UPS, smart remote, photo-beam, anti-lift lock…) and a one-tap "Add to inquiry" that pre-fills the contact form.
- **Concept studio (Product Lab)** — upload a shop photo (or use the built-in demo storefront), choose mechanism + colour finish, and generate a canvas mock-up. Drag the shutter to move it, drag the gold corner handle to resize, then download the PNG or send the design on WhatsApp. Runs 100% in the browser; the photo never leaves the page.
- **Animated shutter configurator** — inline SVG shutter with Open / Auto / Close controls, 3 mechanisms and 6 colour finishes; "Enquire About This Build" pre-fills the contact form.
- **Service network map** — clickable / keyboard-accessible city nodes positioned on a South India schematic, with per-city stats and a back button.
- **Before & After sliders** — real project photos, pointer-drag and keyboard control (arrow keys, Home/End), captions with location / type / size.
- **Bilingual EN ⇄ தமிழ்** — text-keyed translation engine, remembers the choice in `localStorage`, updates `<html lang>`, placeholders and dynamic widgets.
- **Contact form** — validation with inline status, WhatsApp hand-off, fallback link if the pop-up is blocked.
- **Accessibility** — skip link, focus-visible rings, ARIA states on toggles/sliders/accordion, reduced-motion support, keyboard support for map, sliders and FAQ.
- **SEO** — canonical, Open Graph, Twitter card, JSON-LD `LocalBusiness` + `FAQPage`, sitemap, robots, manifest.
- **Performance** — photos converted to WebP (≈130 KB each instead of 7–8 MB PNGs), lazy loading and async decoding.

## Content to update before launch

- **Domain** — `https://supremeshutters.example/` in `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` and `sitemap.xml`.
- **Contact details** — phone `98948 61777` / `94863 21681`, WhatsApp `919894861777`, email `supremeshutters777@gmail.com` (search `index.html`, `script.js`, `enhancements.js`).
- **Statistics** — 10,000+ installations, 38 districts, map city numbers, prices in `PRICES` (`script.js`). The "years" figures are calculated from the founding year (2003) automatically.
- **Testimonials / project captions** — sample copy; replace with verified reviews and real project details.
- **JSON-LD address** — add the full street address and PIN code.

## Notes

- Fonts load from Google Fonts via `@import` in `styles.css`; Font Awesome 6.5.2 and GSAP 3.12 load from cdnjs. If GSAP fails to load, `script.js` falls back to a stub and the page still renders fully.
- `prefers-reduced-motion` disables the preloader animation, counters, marquee, parallax and shimmer.
- To change photo slots, replace the matching file in `img/` (same filename) and update `width`/`height` on the `<img>` tags if the aspect ratio changes.
