# Beads N Charmss — Redesign documentation (REDESIGN.md)

**Site:** beadsncharmss.com
**Repository:** GitHub `sumair95/beadsncharmss`
**Audit date:** 30 November 2026
**Audience:** The owner (Sumair) and any future AI assistant or developer working on this site
**Status at time of writing:** Redesign prototype built and verified separately. This document describes what the redesign changes, what it does not change, and how to ship it. Read the deployment and approval sections before pushing anything to `main`.

This file is the reference for the redesign. If this document and an older chat, preview, or audit PDF disagree, check the live site and the live Supabase data first — they are the source of truth for products, prices, and codes — and update this file.

## Contents

- [1. Purpose and status](#1-purpose-and-status)
- [2. What was audited on 30 November 2026](#2-what-was-audited-on-30-november-2026)
- [3. Verified snapshot of the live business](#3-verified-snapshot-of-the-live-business)
- [4. Audit problems and the fix for each](#4-audit-problems-and-the-fix-for-each)
- [5. What did not change: Supabase database](#5-what-did-not-change-supabase-database)
- [6. What did not change: admin panel](#6-what-did-not-change-admin-panel)
- [7. Design direction](#7-design-direction)
- [8. Colour palette](#8-colour-palette)
- [9. Typography](#9-typography)
- [10. Design tokens and components](#10-design-tokens-and-components)
- [11. Revised navigation and sitemap](#11-revised-navigation-and-sitemap)
- [12. Homepage architecture — 11 sections in order](#12-homepage-architecture--11-sections-in-order)
- [13. Key e-commerce UX](#13-key-e-commerce-ux)
- [14. File-by-file changes](#14-file-by-file-changes)
- [15. Prototype verification](#15-prototype-verification)
- [16. Before vs after](#16-before-vs-after)
- [17. Deployment: making it live on the domain](#17-deployment-making-it-live-on-the-domain)
- [18. Pre-launch checklist](#18-pre-launch-checklist)
- [19. Prioritised implementation plan](#19-prioritised-implementation-plan)
- [20. Open decisions and constraints](#20-open-decisions-and-constraints)
- [21. Notes for a future AI assistant](#21-notes-for-a-future-ai-assistant)

## 1. Purpose and status

The live site worked as a business — real products, real checkout, real discount codes, and an admin panel — but its presentation held it back: no product photography, a blank first load, broken sale-price ordering, and filters that disappeared on mobile.

The redesign keeps the business logic, the database, and the admin panel, and rebuilds the storefront experience: visual presentation, navigation, product discovery, product pages, cart, and responsive behaviour.

Three boundaries were set by the owner and must be respected:

1. Do not update the GitHub repository until the owner approves the redesign.
2. Do not change the live site on beadsncharmss.com until that approval and deployment step.
3. Do not invent products, reviews, statistics, discounts, or business claims. Use only content verified from the live site, the repository, or Supabase.

The prototype built for review is **storefront only**. It was not a rebuild of the admin panel, and it required **no Supabase schema change**. Sections 5 and 6 explain both points in full, because they are the two questions the owner asked directly.

## 2. What was audited on 30 November 2026

The audit covered both the live site and the repository, before any redesign was proposed.

Areas reviewed:

- Current technology stack and project structure
- Existing pages, components, navigation, and menu structure
- Product categories and collections
- Homepage structure and section order
- Current branding, typography, colours, and imagery
- Mobile responsiveness at phone, tablet, and desktop widths
- Product discovery and the shopping journey from landing to checkout
- Calls to action (CTAs)
- Trust signals and social proof
- Accessibility and usability
- Search engine optimisation (SEO) and performance considerations
- Elements worth retaining versus elements that should be redesigned

Elements worth retaining, and retained in the redesign:

- The vanilla stack and single-page structure — no framework migration
- Supabase as the database and storage backend
- Cash on Delivery (COD), EasyPaisa, and JazzCash payment options
- Delivery pricing: PKR 300, free above PKR 2,000
- Discount codes and the WhatsApp order confirmation flow
- The admin panel and its product, price, stock, sale, category, discount, order, email, and review management
- The brand basics: deep plum and cream — typography is updated in the redesign to Fraunces for headings and Plus Jakarta Sans for body / UI (see Section 9), replacing Cormorant Garamond and Inter
- Instagram handle `@beads_ncharmss` and the WhatsApp number held in configuration

## 3. Verified snapshot of the live business

Only the facts in this section were verified on 30 November 2026. Do not add to this list without re-checking the live source.

### Technology stack

- Vanilla HTML, CSS, and JavaScript — no framework
- Supabase (PostgreSQL database + Storage)
- Hosting on Railway / Netlify; Railway builds the Dockerfile and redeploys on push to `main` (see Section 17)
- Single-page application in `index.html`

Repository files:

| File | Role |
| --- | --- |
| `index.html` | Single-page app shell, pages, modals, product form |
| `css/styles.css` | All storefront and admin styling |
| `js/config.js` | Configuration, including Supabase and WhatsApp settings |
| `js/ui.js` | Shared UI helpers |
| `js/pages.js` | Page rendering and storefront journeys |
| `js/admin.js` | Admin panel logic |
| `js/policies.js` | Policy pages / content |
| `supabase.sql` | Database schema definition |

### Catalogue — 8 unique products, 9 rows

| Product | Price | Was | Note |
| --- | ---: | ---: | --- |
| Pearl Beaded Bracelet | PKR 850 | — | |
| Moon & Star Charm Bracelet | PKR 1,200 | — | |
| Permanent Jewellery Bracelet | PKR 2,500 | — | |
| Butterfly Charm Bracelet | PKR 499 | PKR 650 | −21% |
| Crystal Drop Earrings | PKR 950 | — | |
| Layered Pearl Necklace | PKR 1,150 | — | |
| Strawberry Charm Bracelet | PKR 750 | — | |
| Beaded Friendship Bracelet | PKR 501 | PKR 650 | −23%, listed twice |

The ninth row is a duplicate of Beaded Friendship Bracelet. That is a data problem, not a code problem — see Section 5.

### Categories

Bracelets, Necklaces, Earrings, Phone Charms, Keychains, and Permanent Jewellery, with Charms as a parent entry in the navigation.

Do not create new categories or products in the redesign. If a category has no products in the live catalogue, do not present it as a stocked collection.

### Pricing, delivery, and payment rules

- Delivery: PKR 300 nationwide
- Free delivery: orders above PKR 2,000
- Payment: Cash on Delivery (COD), EasyPaisa, JazzCash
- Order confirmation flow includes WhatsApp

### Discount codes — verified active

| Code | Benefit | Condition |
| --- | --- | --- |
| `WELCOME10` | 10% off | — |
| `SAVE200` | PKR 200 off | Orders over PKR 1,500 |
| `FREESHIP` | Free delivery | — |
| `BNC20` | 20% off | Orders over PKR 2,000 |

Do not publish any other code, percentage, or promotion unless it exists and is active in the live `discount_codes` table.

### Social proof — what can and cannot be used

Testimonials may only be used from these three customers, in their own words:

- Ayesha K. — Lahore
- Mahnoor S. — Karachi
- Zainab A. — Islamabad

The live `reviews` table was empty at audit time. Therefore:

- No star ratings were invented for those testimonials in the redesign.
- Do not add review counts, star averages, or individual star ratings unless real rows exist in `reviews`.

The live site displays these statistics: **500+ Happy Customers**, **100% Handmade**, and **4.9 star average rating**.

> [!WARNING]
> Those three statistics are flagged as **unverified**. Do not reuse the 4.9 rating, in particular, without a review count from the live `reviews` table to support it. The owner should confirm the source for each statistic before it appears in the shipped redesign.

### Contact channels

- Instagram: `@beads_ncharmss`
- WhatsApp: the number held in `js/config.js` — read it from there, do not copy a number into this document or hard-code a different one

## 4. Audit problems and the fix for each

| # | Problem found | Fix in the redesign |
| ---: | --- | --- |
| 1 | No real product photography; every product, category, and hero visual was an emoji on a pastel gradient | Use art-directed product imagery as an interim visual in the prototype, and prioritise real photography uploaded through the admin panel to Supabase Storage for launch. Emoji is no longer the product image. |
| 2 | Blank white first paint while the catalogue loads from Supabase, with no loading state | Add skeleton / loading states for the homepage, shop grid, and product page so the first paint is structured, not blank. |
| 3 | Duplicate product: Beaded Friendship Bracelet appears twice, including twice in Related Products | Delete the duplicate row in Supabase / admin (data fix only, Section 5), and de-duplicate Related Products by product so the same item cannot appear twice. |
| 4 | Sale price shown in reverse order — original price first, then sale price | Show the sale price first and prominent, then the original price struck through, with the percentage saving (for example −21%, −23%) where a sale exists. |
| 5 | No New or Best Seller badges | Add badge slots on product cards. Only apply a badge where the underlying product data supports it; do not badge every product. |
| 6 | No stock indicator | Show stock / availability on the product card and product page using `stock_qty`, including a clear out-of-stock state that disables add to bag. |
| 7 | A 5.0 rating shown with no review count | Remove unsupported rating displays. Show a rating only with its review count, from real `reviews` data. |
| 8 | Mobile shop sidebar hidden with `display: none` at ≤1024px, so filters disappear on mobile | Replace the hidden sidebar with a mobile filter drawer / panel that contains the same category, price, sale, and in-stock filters as desktop. |
| 9 | Hero visual hidden on mobile | Keep a hero visual on mobile, stacked below or behind the headline and CTA, sized for a 375px viewport. |
| 10 | Product grid drops to 1 column at 480px | Use a 2-column product grid on small phones, with card content sized to fit. |
| 11 | Hidden admin forms and an order-success modal sit in the DOM on every page | Keep admin and success markup out of the storefront DOM until needed, or clearly isolate it so it does not affect storefront load, accessibility, or focus order. Do not change admin functionality to do this (Section 6). |
| 12 | Footer copyright says © 2025 | Update to the current year at launch, and keep it maintained. |

## 5. What did not change: Supabase database

**Answer to the owner's question: no Supabase change was required for this redesign.**

- No schema change
- No migration
- No new tables, columns, or relationships
- No change to `supabase.sql` is required to ship the storefront redesign

The redesign reads and writes the same tables and fields that the live site already uses:

| Table | Fields / use relied on by the redesign |
| --- | --- |
| `products` | `name`, `category_id`, `price`, `on_sale`, `sale_percent`, `description`, `tags`, `emoji`, `color`, `image_url`, `stock_qty`, `featured`, `has_variants`, `variants` |
| `categories` | Category list and navigation |
| `discount_codes` | Code, benefit, and conditions checked at cart / checkout |
| `orders` | Orders placed through checkout |
| `order_items` | Line items for each order |
| `reviews` | Reviews — empty at audit time, see Section 3 |
| `email_subscribers` | Newsletter signups |

### The one data fix required

Delete the duplicate Beaded Friendship Bracelet row.

- This is done in Supabase or through the admin panel, **not in code**.
- Keep one row only: PKR 501, was PKR 650, −23%.
- After deleting it, check the shop grid and Related Products: the product should appear once in each.
- Back up or note the row ID being deleted before removing it, so the deletion can be explained or reversed from records if needed.

No other data changes are part of this redesign. Prices, sale percentages, stock quantities, and discount codes stay exactly as they are in Supabase unless the owner changes them separately through the admin panel.

## 6. What did not change: admin panel

**Answer to the owner's question: no functional change to the admin panel was required, and the admin panel was not rebuilt in the prototype.**

The prototype is storefront only. Do not claim otherwise in any handover, commit message, or future work.

The existing admin panel — `js/admin.js`, with the product form modal in `index.html` — continues to do everything it did before:

- Upload and add products
- Change price
- Change SKU / stock quantity (`stock_qty`)
- Apply and remove sales (`on_sale`, `sale_percent`)
- Manage categories
- Manage discount codes
- Manage orders
- Manage emails / subscribers
- Manage reviews

### What may change visually, and only visually

If the CSS variables in `css/styles.css` are updated to the new palette, radius, and button styles, the admin panel inherits those tokens. That is styling inheritance, not a functional change. Before shipping, check the admin screens after any token change so forms, tables, and modals remain readable and usable.

### One recommended admin habit, not a code change

In the product form, prefer uploading a real product image to Supabase Storage and using its `image_url`, over relying on the `emoji` and `color` fields. The fields already exist; this is a content practice that fixes audit problem 1 at the source. New products added with a real photo will automatically look correct in the redesigned cards and product pages.

## 7. Design direction

The goal is a premium, vibrant, youthful, and contemporary jewellery and lifestyle experience — not a generic e-commerce template, and not a cosmetic recolour of the old site.

The design should feel:

- Colourful and energetic, with vibrant colour used strategically rather than everywhere
- Premium but approachable
- Modern and editorial
- Playful without looking childish
- Highly visual
- Easy to browse on mobile first

What was kept from the live brand:

- Deep plum `#3D2467`
- Cream `#F7F3EE`

What was added:

- Typography updated to Fraunces for headings / display and Plus Jakarta Sans for body / UI, replacing Cormorant Garamond and Inter (see Section 9)
- Berry and marigold as sparing accents — for CTAs, badges, sale markers, and small highlights, not for large background fills
- Art-directed product imagery in place of emoji tiles, until real photography replaces it
- A consistent token system for colour, spacing, radius, shadow, and hover states, so desktop and mobile feel like one site

## 8. Colour palette

### Brand colours kept from the live site

| Name | HEX | Use |
| --- | --- | --- |
| Deep Plum | `#3D2467` | Primary brand colour, headings, header elements |
| Cream | `#F7F3EE` | Page background, warm neutral |

### Palette documented in the audit PDF

| Name | HEX | Suggested use |
| --- | --- | --- |
| Ink Plum | `#2B1530` | Dark text, footer, high-contrast surfaces |
| Berry | `#C2185B` | Primary accent, main CTAs, sale emphasis |
| Deep Berry | `#8E1247` | CTA hover / pressed state |
| Coral | `#FF6B4A` | Small highlights only |
| Marigold | `#F2A900` | Badges and small accents only |
| Teal | `#0E7C7B` | Secondary accent, sparingly |
| Cream | `#FFF9F2` | Light background in the PDF palette |
| Blush | `#FDF0F3` | Soft section / card background |
| Success | `#1B7A43` | In-stock, success, and confirmation states |

Notes on the palette:

- There are two cream values because they come from two sources: `#F7F3EE` is the live site's cream, and `#FFF9F2` is the cream in the audit PDF palette. Pick one as the token value when shipping and record the choice in `css/styles.css`; do not use both interchangeably.
- Berry, coral, marigold, and teal are accents. If every section uses a strong colour, none of them stand out and the premium feel is lost.
- Check text on Berry, Deep Berry, and Teal for readable contrast before using those colours behind text.

## 9. Typography

| Role | Typeface | Status |
| --- | --- | --- |
| Headings / display | Fraunces | Decided by the owner on 30 November 2026 |
| Body / UI | Plus Jakarta Sans | Decided by the owner on 30 November 2026 |

> [!NOTE]
> **Decision closed — typography.** The owner chose **Fraunces** as the display font and **Plus Jakarta Sans** as the body / UI font for the redesign, replacing Cormorant Garamond and Inter throughout. The prototype and the shipped CSS must be aligned to this single pairing. Do not ship Cormorant Garamond or Inter as the redesign fonts, and do not mix display faces as headings.

Hierarchy principles:

- Headings carry the editorial feel; body text stays plain and highly readable on mobile
- Product names, prices, and CTAs must remain legible at small card sizes on a 375px screen
- Price is never styled smaller or lighter than the product name in a way that hides it — and the sale price is always first (Section 4, problem 4)

## 10. Design tokens and components

Implement the redesign through tokens in `css/styles.css`, not one-off values per page. Token groups to define and reuse:

- Colour: brand, accent, background, surface, text, success, and sale colours from Section 8
- Typography: heading font, body font, and a small set of sizes / weights
- Spacing: a consistent scale for section padding, card padding, and gaps
- Border radius: one radius for cards, one for buttons / inputs, one for badges / pills
- Shadows: a soft card shadow and a stronger drawer / modal shadow
- Hover states: a visible change for cards, buttons, and links on desktop, without relying on hover for anything essential on mobile
- Focus states: a visible keyboard focus style on links, buttons, inputs, and drawer controls

Core components in the redesign:

- Announcement bar
- Header with navigation, search, and cart
- Mobile navigation drawer
- Hero
- Category tiles
- Product card / product tile
- Product listing grid with filters and sorting
- Product detail page (PDP)
- Cart drawer with free-delivery progress bar
- Search overlay / results
- Breadcrumbs
- Related products rail
- Testimonial block (named customers only, no invented ratings)
- Instagram / social-style gallery using the existing `@beads_ncharmss` presence
- Newsletter signup writing to `email_subscribers`
- Multi-column footer
- Empty, loading, and error states (Section 13)

## 11. Revised navigation and sitemap

Only sections supported by the existing catalogue and business are included. No invented collections, gift ranges, or product lines.

### Primary navigation

- Home
- Shop
- New Arrivals
- Best Sellers
- Collections / Categories:
  - Bracelets
  - Necklaces
  - Earrings
  - Phone Charms
  - Keychains
  - Permanent Jewellery
  - Charms (parent category, as in the live navigation)
- About Us
- Contact

New Arrivals and Best Sellers are views over the existing catalogue — for example using `featured` and product ordering already available in the data — not new products. Do not label a product New or Best Seller in navigation or badges without a data basis for it.

### Sitemap

- Home
- Shop (all products, with category, price, sale, and in-stock filters, plus sorting)
- Category pages for each category listed above
- Product detail page per product
- About Us
- Contact
- Policy pages (existing content in `js/policies.js`)
- Cart and checkout flow, ending in the WhatsApp confirmation step
- Admin (existing, not part of the public sitemap)

## 12. Homepage architecture — 11 sections in order

1. Announcement / promotional bar — delivery message: PKR 300 delivery, free above PKR 2,000. Do not add a promotion that is not an active discount code.
2. Header and navigation — logo, primary navigation (Section 11), search, and cart with count.
3. Hero — strong headline, one primary CTA into Shop, and a visual that is also visible on mobile.
4. Shop by Category — tiles for Bracelets, Necklaces, Earrings, Phone Charms, Keychains, and Permanent Jewellery.
5. New Arrivals — a product rail / grid from the existing catalogue.
6. Best Sellers — a product rail / grid from the existing catalogue, using the existing featured / ordering data.
7. Featured Collection — one focused collection from the existing categories, led by Permanent Jewellery or the strongest stocked category at launch.
8. Brand / storytelling section — About content already used by the business. Do not add new claims, numbers, or history.
9. Promotional banner — only a verified offer: an active discount code from Section 3, or the free-delivery threshold.
10. Social proof — testimonials from Ayesha K. (Lahore), Mahnoor S. (Karachi), and Zainab A. (Islamabad) in their own words, with no invented star ratings; followed by an Instagram / social-style gallery for `@beads_ncharmss` where appropriate.
11. Newsletter signup and footer — signup writing to `email_subscribers`, then a modern multi-column footer with shop, help / policies, contact, and social links, with the current-year copyright.

The order is deliberate: discover categories first, then new and proven products, then story and proof, then signup. Do not move the newsletter or story sections above product discovery.

## 13. Key e-commerce UX

The priority is reducing friction on the path: landing → product discovery → product evaluation → add to cart → checkout.

### Product listing and product cards

- 2-column grid on small phones, expanding at tablet and desktop; never the old 1-column drop at 480px
- Card shows: product image, name, sale price first (original struck through, percentage where applicable), badge slot, and stock indicator
- Whole journey tested at 375px (mobile), 768px (tablet), and 1440px (desktop)

### Product detail page

- Image, name, correct sale-price order, description, stock state, quantity / variant handling using the existing `has_variants` and `variants` data, add to bag, and delivery / payment reassurance (PKR 300, free above PKR 2,000; COD, EasyPaisa, JazzCash)
- Breadcrumbs: Home / Shop / Category / Product
- Related Products: same or nearby category, de-duplicated so no product appears twice

### Search, filters, and sorting

- Search is reachable from the header on mobile and desktop, and returns real products from the live catalogue only
- Filters: category, price, on sale, and in stock — available on mobile through a filter drawer, not a hidden sidebar
- Sorting options operate on the products already loaded; changing a filter or sort must not require a page reload

### Cart and checkout

- Cart is a drawer: line items, quantity changes, remove, subtotal, delivery, discount, and total
- Free-delivery progress bar in the cart drawer, calculated against the PKR 2,000 threshold — for example, how much more is needed to reach free delivery
- Discount codes are applied in the cart and carried through checkout, including into the WhatsApp confirmation step
- Checkout keeps the existing payment options and order creation in `orders` and `order_items`; the redesign does not change that data flow

### Mobile navigation, states, and accessibility

- Mobile navigation is a drawer with the full primary navigation and categories; no nav item exists only on desktop
- Empty states: a clear message and a way back to Shop for an empty cart, no search results, and a filter combination with no products
- Loading states: skeletons for the homepage, grid, and PDP instead of blank white paint
- Error states: a readable message and a retry / back action when Supabase data fails to load, and clear form validation at checkout instead of a silent failure
- Semantic structure: landmarks, headings in order, labelled form fields, and alt text for product imagery
- Keyboard navigation: all interactive elements reachable and operable by keyboard, with visible focus and sensible focus handling when drawers and modals open and close
- Colour contrast: body text, prices, and CTAs must remain readable on cream, blush, and accent backgrounds

## 14. File-by-file changes

This is the shipping guide. It describes what changes in each existing file when the owner approves and the redesign is applied to the repository. It does not describe a framework rewrite — there is none.

| File | Change when shipping | What does not change |
| --- | --- | --- |
| `index.html` | New homepage section order (Section 12), header / mobile nav markup, hero, category tiles, product templates, cart drawer markup, search markup, footer year and columns. Move or isolate hidden admin forms and the order-success modal so they are not in the storefront DOM on every page. | Overall single-page app structure; admin product form modal remains and keeps working. |
| `css/styles.css` | New design tokens (Section 10), palette, radius, shadows, hover / focus states, 2-column small-phone grid, mobile filter drawer (replacing the `display: none` sidebar at ≤1024px), hero visual visible on mobile, loading skeletons, cart drawer and progress bar. Admin screens inherit token changes only. | No separate stylesheet or CSS framework is introduced. |
| `js/config.js` | No redesign change expected. Verify Supabase and WhatsApp values are the live ones before shipping. | Supabase connection and WhatsApp number stay as configured. Do not hard-code replacements. |
| `js/ui.js` | Shared UI updates for drawers, toasts / feedback, badges, stock indicators, and empty / loading / error states, as needed by the new components. | Existing helper responsibilities are kept, not replaced with a library. |
| `js/pages.js` | Homepage rendering in the new order, shop grid with mobile filters and sorting, correct sale-price order, de-duplicated Related Products, PDP breadcrumbs and stock state, search results. | Data still comes from the same Supabase tables and fields (Section 5). |
| `js/admin.js` | **No functional change.** Optional visual check only, after token updates in `styles.css`. | Upload, price, SKU / stock, sale, category, discount, order, email, and review management all stay as they are. |
| `js/policies.js` | No content change expected. Check policy pages render correctly in the new layout and footer links still reach them. | Policy wording is the business's own content; do not rewrite it as part of the redesign. |
| `supabase.sql` | **No change.** | Schema, tables, and fields stay exactly as defined. The duplicate-product fix is a data deletion in Supabase / admin, not a change to this file. |
| `REDESIGN.md` | Add this file to the repository root when shipping, so the owner and future assistants have the record inside the repo. | — |
| `README.md` | Update when shipping to point to `REDESIGN.md`, summarise the stack, how to run / deploy, and where Supabase and admin are documented. Keep it short; detail lives here. | Do not duplicate the full audit into the README. |

Assets: reuse existing repository and site assets where suitable. Replace emoji product visuals with art-directed imagery in the prototype and with real photography for launch, stored through the existing Supabase Storage / `image_url` flow.

## 15. Prototype verification

The prototype was checked as a working storefront, not only as a visual mock-up. Verified:

- Add to bag works, with cart count / drawer updating
- `WELCOME10` applies exactly −10%
- Checkout carries the discount through to the WhatsApp confirmation step, so the discounted total is the total the customer confirms
- Responsive behaviour at 375px, 768px, and 1440px
- Search, filters, and sorting operate on the verified catalogue

Not verified end-to-end:

- The final WhatsApp handoff itself was **not** clicked through to `wa.me`. The checkout step that prepares it was verified; the external handoff was not completed. Test it once, with a real test order, during pre-launch checks (Section 18) and before announcing the redesign.

Also not done in the prototype:

- Admin panel rebuild — not attempted, not required (Section 6)
- Supabase migration — not attempted, not required (Section 5)
- Repository push or live deployment — held until owner approval

## 16. Before vs after

| Area | Before (live site, 30 Nov 2026) | After (redesign) |
| --- | --- | --- |
| Product imagery | Emoji on pastel gradients | Art-directed imagery in prototype; real photography for launch |
| First load | Blank white paint, no loading state | Skeleton loading states |
| Sale price | Original price first, sale price second | Sale price first, original struck through, % shown |
| Badges / stock | No badges, no stock indicator, 5.0 rating with no count | Badge slots, stock from `stock_qty`, ratings only with real counts |
| Mobile filters | Sidebar hidden at ≤1024px, filters gone | Mobile filter drawer with the same filters |
| Mobile hero | Visual hidden | Visual kept and stacked for mobile |
| Small-phone grid | 1 column at 480px | 2 columns |
| Duplicate product | Friendship Bracelet listed twice | One row after the Supabase data fix; Related Products de-duplicated |
| Cart | Standard cart interaction | Drawer with free-delivery progress to PKR 2,000 |
| Footer | © 2025, older structure | Multi-column footer, current year |
| Database | Supabase, existing schema | Unchanged — same schema |
| Admin panel | Full product / price / sale / order management | Unchanged functionally; inherits new styling tokens only |

## 17. Deployment: making it live on the domain

**Answer to the owner's question: yes, it can go live on beadsncharmss.com, and no domain change is needed.**

How deployment works for this site:

- Railway builds the Dockerfile and redeploys on every push to `main`.
- That means pushing the redesign to `main` in `sumair95/beadsncharmss` makes it live on the existing domain.
- There is no separate domain, DNS, or hosting step in this redesign, provided the existing Railway / domain setup is untouched.

Recommended shipping sequence:

1. Owner approves the redesign. Typography is already decided — Fraunces (display) and Plus Jakarta Sans (body / UI), see Section 9.
2. Do the Supabase data fix: delete the duplicate Beaded Friendship Bracelet row (Section 5).
3. Work on a branch, apply the file changes in Section 14, and add this file as `REDESIGN.md` plus the short `README.md` update.
4. Open a pull request and review the diff — especially `index.html`, `css/styles.css`, and `js/pages.js`.
5. Run the pre-launch checklist (Section 18) on the branch / preview.
6. Merge to `main`. Railway redeploys automatically.
7. Check beadsncharmss.com on a phone and a desktop immediately after the deploy, including one test add-to-bag and discount-code flow.

### Rollback

- If the live site is broken after merging, revert the merge / redesign commit on `main` and push — Railway will redeploy the previous version.
- The redesign makes no database migration, so rollback does not require a database rollback. The only data change is the duplicate-row deletion, which should not be undone; the duplicate was an error.
- Keep the pre-redesign commit hash recorded in the pull request so rollback is one known step, not a search.

## 18. Pre-launch checklist

Do not merge to `main` until every item is checked.

Catalogue and data:

- [ ] Duplicate Beaded Friendship Bracelet row deleted in Supabase; only one row remains
- [ ] All 8 unique products show once in Shop, with correct name, price, and sale price order
- [ ] Stock quantities in Supabase match what the owner wants shown
- [ ] All four discount codes still active: `WELCOME10`, `SAVE200`, `FREESHIP`, `BNC20`

Storefront flows:

- [ ] Homepage loads with no blank white screen; skeletons appear while data loads
- [ ] Search finds real products; a search with no results shows the empty state
- [ ] Filters and sorting work on desktop and in the mobile filter drawer
- [ ] Product page shows stock, correct prices, breadcrumbs, and Related Products with no duplicates
- [ ] Add to bag, quantity change, and remove work in the cart drawer
- [ ] Free-delivery progress bar updates correctly around the PKR 2,000 threshold
- [ ] `WELCOME10` applies exactly −10% and the discount carries into checkout and the WhatsApp step
- [ ] One complete test order placed end-to-end, including the WhatsApp (`wa.me`) handoff
- [ ] Checkout validation shows a clear error for an incomplete form

Admin and database:

- [ ] Admin login and product form still work after the CSS token changes
- [ ] Admin can still add a product, change a price, change stock, and apply a sale — and each change appears correctly on the storefront
- [ ] A new product image uploaded to Supabase Storage displays in the new card and PDP layouts
- [ ] No Supabase schema change was introduced by the redesign branch

Responsive, accessibility, and content:

- [ ] Checked at 375px, 768px, and 1440px with no horizontal overflow and no hidden hero or filters
- [ ] Keyboard-only pass: header, mobile nav, filters, product cards, cart drawer, and checkout are reachable with visible focus
- [ ] No invented products, reviews, ratings, statistics, discounts, or claims anywhere in the shipped pages
- [ ] The unverified statistics in Section 3 are either confirmed by the owner or removed
- [ ] Footer shows the current year, and Instagram (`@beads_ncharmss`) and policy links work
- [ ] Decided typography applied consistently — Fraunces for headings / display and Plus Jakarta Sans for body / UI

## 19. Prioritised implementation plan

### P0 — must fix to ship

- Delete the duplicate product row in Supabase
- Correct sale-price order, with percentage saving
- Mobile filters (drawer replacing the hidden sidebar)
- Loading states instead of blank first paint
- 2-column small-phone grid and a mobile hero visual
- Cart drawer with free-delivery progress and discount carried to checkout / WhatsApp
- Footer year update
- Decided typography applied consistently — Fraunces (display) and Plus Jakarta Sans (body / UI)

### P1 — should ship with the redesign

- Real product photography uploaded through admin to Supabase Storage, replacing interim imagery
- Badges and stock indicators driven by existing product data
- Search, breadcrumbs, de-duplicated Related Products, and empty / error states as specified in Section 13
- Admin visual check after token changes, with the product-image-over-emoji practice adopted

### P2 — after launch, only with real data

- Star ratings and review counts, once real rows exist in `reviews`
- Reuse of the 500+ / 100% / 4.9 statistics, once the owner verifies each one and its source
- Any new category, collection, or gift section — only if the business adds real products to support it

## 20. Open decisions and constraints

Typography is decided and is no longer an open decision: Fraunces is the display font and Plus Jakarta Sans is the body / UI font throughout the redesign (see Section 9).

Decisions still owned by the owner:

1. **Cream token:** live `#F7F3EE` or PDF palette `#FFF9F2` as the single shipped value. See Section 8.
2. **Unverified statistics:** confirm the source for 500+ Happy Customers, 100% Handmade, and 4.9 star average rating, or remove them. See Section 3.
3. **Approval to ship:** no repository push or live change until the owner approves the redesign.

Constraints that apply to all future work on this redesign:

- Do not invent products, reviews, statistics, discounts, or business claims
- Do not add a framework, a new database, or a new payment method as part of this redesign
- Do not change the Supabase schema for a visual change; if a future feature genuinely needs a schema change, document it here first with the migration and its rollback
- Keep the experience consistent across desktop and mobile; a feature that only works on desktop is not finished
- Prioritise UX, conversion, accessibility, performance, and maintainable code equally with aesthetics

## 21. Notes for a future AI assistant

Read this section first before doing any work on this site.

### Where the source of truth lives

| Question | Source of truth |
| --- | --- |
| What products, prices, sales, and stock exist? | Live Supabase `products` table — not this file, not a preview, not an old chat |
| Which discount codes are active? | Live Supabase `discount_codes` table |
| What categories exist? | Live Supabase `categories` table and the live navigation |
| What did customers actually say? | Live `reviews` table and the three named testimonials in Section 3 — nothing else |
| How is the site built and deployed? | The repository (`index.html`, `css/`, `js/`, `supabase.sql`, Dockerfile) and Section 17 of this file |
| WhatsApp number and Supabase connection | `js/config.js` — read it there; do not copy secrets or numbers into chats, commits, or documents |
| What did the redesign change and why? | This file, `REDESIGN.md` |

### Rules for future work

- Start by re-checking the live site and Supabase. This document is a snapshot from the audit on 30 November 2026; prices, stock, codes, and products may have changed through the admin panel since then, and that is normal — the admin panel is how the business updates itself.
- Respect the approval gate: the owner said not to update the repository until he approves the redesign. A request to "ship it" must be explicit before anything is pushed to `main`, because a push to `main` goes live on beadsncharmss.com through Railway.
- Never claim the admin panel was rebuilt or that Supabase was migrated for this redesign. Neither happened, and neither was needed.
- If you change a design token, a component, or a page structure, update this file in the same commit, with the date and the reason.
- If you find a new duplicate product, wrong price order, hidden mobile control, or unsupported claim on the live site, treat it as a regression against Section 4 and Section 13, fix the cause, and note it here.
- Keep this file in the repository root as `REDESIGN.md`, and keep `README.md` as the short entry point that links to it.

---

*Document created from the Beads N Charmss audit and redesign work of 30 November 2026. Catalogue, codes, and rules above were verified on that date; re-verify live data before acting on them.*
