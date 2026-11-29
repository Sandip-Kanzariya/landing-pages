MAISON ELAN
==========

A separate, photo-led luxury perfume catalogue inspired by Scentido's structure.
Existing Still Room, Serein, Set Club, and Northline Build projects are unchanged.

OPEN THE WEBSITE
Double-click index.html or shop.html. Keep the whole project folder together.
The product data and images are local; no server, build, or dependencies are needed.
Optional local server:
  python3 -m http.server 4174 --bind 127.0.0.1
  Open http://127.0.0.1:4174/

PAGES
index.html                  Photographic campaigns and featured fragrance edit
shop.html                   Catalogue, scent/designer/audience filters and search
product.html?id=PRODUCT_ID   Individual product details, photo crop, notes and enquiry
designers.html              Five designer collections
about.html                  Brand story and approach
contact.html                Product-specific enquiry drafts and FAQs
credits.html                Photography credits and catalogue disclosures

FEATURES
Six real perfume sample entries, with matching licensed photographs.
Header search, product quick-view dialogs, manual campaign slider, related products.
Multiple filters, filter chips, sorting, empty states, shareable filter URLs.
For-her and for-him edits also include unisex fragrances.
Responsive navigation, keyboard focus, native dialog focus handling, reduced motion.
No account, shopping basket, ordering, checkout, tracking, or payment collection.

CONTENT AND CONTACT
catalog.js contains products, designers, image paths, descriptions, sizes, and email.
site.js contains shared UI and interactions. Classic deferred scripts support file://.
styles.css contains the design system and responsive layouts.
images/ contains downloaded real photography. See images/SOURCES.txt.
Fonts are Google Fonts (Jost and Cormorant Garamond), with local system fallbacks.

Set ELAN.email in catalog.js to the client's verified address before launch.
Without it, the form explicitly prepares a draft only; nothing is sent or stored.
With it, the form offers a mailto link. Visitors send from their own email app.
For automatic email delivery, a separately configured form service/backend is needed.

CLIENT HANDOVER
Replace the working brand name and approve the real product range.
Verify notes, sizes, ingredients, permissions, authorised retailer claims and availability.
Do not remove sample-catalogue disclosures until the actual business facts are confirmed.
Do not claim brand affiliation simply because a product is shown.
The photography is free under Unsplash's license; review trademark and model releases
for the intended commercial use. Prefer client-approved product imagery for launch.
No client address, telephone number, reviews, store locations, sales or stock were invented.
Publish the entire directory on an HTTPS static host.

DESIGN REFERENCES
https://scentido.com/ — centred header, designer discovery, product catalogue hierarchy,
photographic campaign sections and fragrance-family browsing. No assets or text copied.
https://github.com/emilkowalski/skills — restrained ease-out transitions, touch-safe
hover states, keyboard feedback, native interaction patterns and reduced motion.
