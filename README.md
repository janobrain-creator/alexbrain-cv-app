# Alex Brain — Executive CV App (PWA)

An installable, offline-capable Progressive Web App (PWA) recreating [www.alexbrain.se](https://www.alexbrain.se) as a native-feeling executive CV application.

## Highlights
- **Native Tabbed App Shell:** Fixed side rail on desktop and frosted bottom tab bar on mobile across five focused screens (`Overview`, `Deal Playbooks`, `Career`, `Leadership`, `About`).
- **Interactive Deal Explorer:** Step through the 4 stages of Barclays ($6.4M), Sandvik ($1.5M), and Securitas ($4.2M), toggle full-stage scan mode, or compare all three deals side by side.
- **Contact & Export Sheet:** One-tap copy for email and phone, `.vcf` vCard contact download, native Web Share / link copy, and a dedicated print-ready **1-Page Executive CV PDF** layout (`@media print`).
- **Light & Dark Mode:** Executive light and dark palettes with saved preference and crisp brand logo plates.
- **Offline & Installable PWA:** Includes `manifest.webmanifest`, PNG/SVG app icons, local bundled images, and `sw.js` service worker caching.

## Running Locally
Because this is a zero-build app, you can open `index.html` directly in any modern browser, or serve it locally to test PWA service worker / installability:

```powershell
# Using Python (if installed)
py -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to www.alexbrain.se
Upload the entire contents of this folder (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `assets/`) to any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel, or your existing web host). All paths are relative and require no build step.
