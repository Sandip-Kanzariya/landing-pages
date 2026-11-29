SEREIN - FRAGRANCE WEBSITE CONCEPT

A standalone, responsive HTML/CSS/JavaScript website. Still Room is unchanged.
No build step, checkout, tracking, cookies, backend, or dependency installation.

Preview:
  Open index.html or shop.html directly in your browser. No server is required.
  Keep the entire directory together so scripts, styles, and artwork can load.
  Alternatively, from this directory:
    python3 -m http.server 4173 --bind 127.0.0.1
    Open http://127.0.0.1:4173/

Pages:
  index.html                 Homepage
  shop.html                  Collection, scent-family filters, search, sorting
  product.html?scent=ID       Product story, notes, sizes, related fragrances
  about.html                 Brand story
  contact.html               Enquiry draft preparation

Content:
  data.js contains the six sample fragrances and brand.contactEmail.
  app.js contains shared navigation, product rendering, filters and enquiries.
  Each page loads data.js before app.js using deferred classic scripts.
  This supports both direct file opening and HTTP hosting without module CORS restrictions.
  style.css includes responsive layouts, keyboard focus and reduced motion.
  assets/*.svg are original illustrations created for this concept.
  Fonts: Google Fonts (DM Sans and Italiana), with system fallbacks.

Before a client launch:
  Replace sample branding, product names, notes, sizes, and illustrations as needed.
  Have the client approve all copy and provide verified contact information.
  Set brand.contactEmail in data.js to enable a direct mailto link and draft email link.
  The contact form does NOT deliver email: it prepares a draft, which the visitor
  can copy or open in their email app after an address is configured.
  If direct delivery is required, connect a backend and update the privacy copy.
  No submitted details are stored, logged, or sent by this preview.
  Remove concept/sample notices only after the client verifies actual products.
  Publish this entire directory to a static host over HTTPS.

Design approach:
  Original editorial direction: warm ivory, olive, amber, expressive serif type,
  generous spacing, distinctive bottle artwork, and restrained interactions.
  Inspired by the supplied Still Room reference without modifying or copying it.
  Interaction guidance consulted: github.com/emilkowalski/skills,
  emil-design-eng (responsive press states, touch-safe hover, reduced motion,
  explicit transition properties, and short ease-out transitions).
