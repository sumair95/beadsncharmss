# Beads N Charmss Redesign — History and Decisions

> **Read `PROJECT-REFERENCE.md` first** — it is the single authoritative
> project reference (live version, do-not-touch list, design rules,
> change process, revert guide). This file is the redesign history
> beneath it.
>
> **Status: LIVE since 21 Dec 2026.** The exact-match redesign (v4
> below) plus chatbot went live in PR #4 (merge `c01e6781`), followed
> by PR #5 (`3158dd9e`, voice + Our Story colours) and PR #6
> (`a25af7a0`, admin colours). Latest working revert point: branch
> `live-working-2026-12-21` → `a25af7a0`. Sections below are kept as
> the historical record, including superseded v2.

---

## Redesign v2 — 1 December 2026: port of the 30 November preview

### Why v2 exists
PR #1 (merge `ecee8c8`) only changed fonts, tokens, sale-price order,
mobile filters, lazy modals and skeletons. It kept the old homepage:
hero mosaic, category pills, Featured-only grid, generic sale banner,
emoji About visual, emoji Instagram strip and the old footer. The live
site therefore looked the same as before, even though the preview at
`beads-n-charmss-redesigned-store` was a different, more elegant design.
The user reported exactly that. This branch ports the preview itself.

### Gap list — preview vs what PR #1 shipped
| Preview (30 Nov) | PR #1 shipped |
|---|---|
| Hero: "Wear what you pin." + lede + two CTAs + framed artwork with two shoppable product chips | Old hero: headline + 4-tile emoji mosaic |
| Trust strip: Handmade in Pakistan / COD / PKR 300 delivery / WhatsApp confirmation | No trust strip |
| Shop by category: 6 image category tiles with live piece counts | Category pills with emoji |
| Featured as a horizontal rail | Featured grid only |
| Sale band naming the live sale pieces, "Up to 30% off" | Generic "Sale is Live" banner |
| The Collection: all 8 pieces on the homepage | No collection grid on home |
| Permanent Jewellery editorial feature ("Welded on. Forever yours.") | Small About card only |
| Our Story with 3 values, How ordering works (4 steps), FAQ (5 Q&As) | Old About grid + emoji Instagram strip |
| Newsletter "The Bead Letter / New drops, first" | "Get Exclusive Offers" box |
| Header: Shop All / Bracelets / Necklaces / Phone Charms / Permanent / Sale / Our Story; text wordmark | Old header: logo image, Home / Shop / Collections dropdown / About / Contact |
| Product cards: image tile, sale + Featured badges, name in Fraunces, sale-first price, "Add to Bag" button | Emoji tile (4rem emoji on a gradient), "+ Add to Cart" quick bar on hover |
| Footer: Shop / Help / Good to know, plum-deep, © 2026 | Old dark footer, © 2026 (kept) |
| No emoji anywhere in the customer-facing store | Emoji tiles, emoji About/Instagram, emoji payment labels |

### What v2 ports, and what it deliberately does not
- Homepage structure, hero, trust strip, category tiles, featured rail,
  sale band, collection grid, permanent feature, story, steps, FAQ and
  Bead Letter newsletter — all from the preview, driven by the **live**
  Supabase catalogue, not the preview's data.
- **Data caution:** the preview's embedded catalogue was the repo's
  fallback data, not the live database — e.g. it called p2 "Moon & Star
  Charm Set" at PKR 455 and p5 "Butterfly Keychain" at PKR 450, and
  invented a "Strawberry Phone Charm" at PKR 380. v2 uses live names and
  prices only: Moon & Star Charm Bracelet PKR 1,200, Butterfly Charm
  Bracelet PKR 499, Strawberry Charm Bracelet PKR 750, Permanent
  Jewellery Bracelet PKR 2,500. No product, price or claim was invented.
- **Artwork:** the preview's product/category images are AI-generated
  WebP data-URIs (~6 MB, baked into the preview). Those cannot and should
  not be shipped as product photos. v2 replaces them with a deterministic
  SVG bead-art system (`beadArtSVG` in `js/ui.js`): a bead strand in the
  category palette with a charm drawn from the product name/tags
  (moon, star, butterfly, strawberry, crystal, pearl, chain, heart,
  ring). Real `image_url` photos win whenever one is uploaded — upload
  real photography in the admin panel to replace the illustrations.
- Header, footer, product cards, PDP gallery, cart/search/checkout
  thumbnails: all bead art, no emoji in customer-facing pages. The
  admin panel keeps its emoji picker field (data field, not storefront).
- Design system: prototype tokens verbatim — bg `#fdfbfa`, plum
  `#45225e`, plum-deep `#331743`, grape `#7440b8`, berry `#c2275e`,
  marigold `#b96f00`, mint `#177a5c`, line `#e8def3`, radius 18/26px,
  Fraunces display + Plus Jakarta Sans body (already decided).
  Dark mode follows the OS setting, as in the preview.
- Unchanged: `js/config.js` (Supabase), `js/admin.js` (admin
  functionality), `js/policies.js`, discount codes, payment methods,
  delivery rules, WhatsApp flow, checkout/order logic.

### Verification (before merge)
- `node --check` passes on all 6 JS files.
- Node smoke test rendering `renderHome`, `renderShop` and
  `renderProductPage` against the live catalogue shape: hero, trust,
  6 category tiles, sale band, collection, permanent feature, story,
  steps, FAQ, newsletter, footer all present; no emoji in rendered
  home/shop; sale price first (PKR 501 before PKR 650); duplicate
  Beaded Friendship Bracelet appears as one card.
- Not verified: a live browser render (Railway deploys `main` only, so
  there is no branch preview URL — run `npx serve` locally, or check
  after merge). No end-to-end test order was run on this branch.
- Still pending (data, not code): delete the duplicate Beaded
  Friendship Bracelet row in Supabase.

---

## Redesign v4 (exact match) — 1 December 2026: the live store, rebuilt to match the preview exactly

### Why v4 exists
v2 ported the preview's structure and v3 fixed the four live defects v2
introduced (duplicate product, squeezed shop grid, cart badge, search
overlay). The live store after PR #3 was correct in structure, but the
user reported it was still not right and had "a lot of errors": the
preview was more awesome, the live one was not. The remaining gap was
visual, not structural — the preview's watercolour product photography,
its exact shop / cart / checkout / PDP layouts, and several small live
defects the port had left behind. v4 is a clean rebuild against the
preview itself, not another token tweak.

### Correction to the v2 record above
The v2 section claims the preview's embedded catalogue was the repo's
fallback data and differed from the live database (e.g. "Moon & Star
Charm Bracelet PKR 1,200"). That was wrong. The exact-match inspection
extracted the preview's catalogue and compared it with the live DB:
**they are identical** — 8 products, same names and prices (Pearl
Beaded Bracelet PKR 850; Moon & Star Charm Set PKR 650, −30% → PKR 455;
Permanent Gold Bracelet PKR 2,500; Butterfly Keychain PKR 450, −22% →
PKR 351; Crystal Drop Earrings PKR 700; Layered Chain Necklace PKR
1,200, −21% → PKR 948; Strawberry Phone Charm PKR 380; Beaded
Friendship Bracelet PKR 650, −23% → PKR 501), same 6 categories, same
codes (WELCOME10 / SAVE200 / FREESHIP / BNC20), same delivery
(PKR 300, free above PKR 2,000), same WhatsApp number. No
name/price discrepancy was found, so no live value was changed and
nothing had to be flagged. The live shop after PR #3 already showed
these values; v4 keeps them.

### What v4 changes
- **Real preview artwork, shipped.** The preview's 10 watercolour
  illustrations (hero flat-lay, hands-stringing-beads story photo, and
  one image per product) were extracted from the preview, resized for
  the web (hero/story 1200px wide, products 800px, WebP quality 78 —
  527 KB total, ~703 KB as base64) and shipped as data URIs in two new
  files, `js/artwork-a.js` and `js/artwork-b.js` (split only to keep
  each file small enough to push through the GitHub connector).
  A real `image_url` uploaded in Supabase still wins over artwork;
  bead-art SVG survives only as a last-resort fallback for products
  the preview never drew (e.g. a future admin addition).
- **`css/styles.css` is the preview CSS verbatim** (40,410 chars),
  plus a curated legacy appendix containing only the rules the admin
  panel, policy pages, modals, forms, About/Contact pages and loading
  skeletons still need. Removed: every legacy shop / PDP / checkout /
  cart / search rule, the two aspect-ratio overrides that distorted
  the preview proportions (hero frame 4/3.4 → 4/4.6; permanent feature
  4/3 → min-height 320px), and the legacy toast. Also fixed in the
  appendix: classes the live code uses but no stylesheet ever defined
  (`.btn-fill`, `.btn-outline`, `.btn-white`, `.sec-eyebrow`,
  `.sec-title`, `.sec-hdr`, `.breadcrumb`, `.container`, `.wa-float`,
  `.socials`/`.social-btn`) — these rendered unstyled on the live
  site (plain browser buttons, plain text).
- **`index.html` is the preview shell**: toast with View Bag button,
  scrim, static nav + cart drawers, full-screen `.search-pop`
  overlay, preview font URL (Fraunces 400–700 + Plus Jakarta Sans
  400–800), `<meta name="color-scheme" content="light dark">`.
  Removed: the tagline rotator (it targeted `#announceLeft` /
  `#announceTagline`, which do not exist), `initScrollAnimations`
  (it set cards/tiles to opacity 0 and relied on IntersectionObserver),
  `initCatDropdown`, the legacy cart overlay/drawer and `.search-over`.
- **`js/ui.js` rewritten to the preview's APIs**: preview drawer /
  search / cart / toast, photo-first `productArtHTML` /
  `beadThumbHTML` / `categoryArtHTML`, preview header (wordmark,
  nav, search + bag icons) and preview footer (real page links only —
  the preview's "Redesign Report" and "Current live store" links are
  NOT shipped; the footer instead links to Shop / Help / Good to
  know / Contact / Admin). Cart drawer is the preview's `.drawer.right`
  with free-delivery progress, promo input, totals and
  "Checkout — PKR X" berry button. Promo state is shared between the
  drawer and checkout (`_discountData`, `cartTotals()`); FREESHIP now
  correctly means free delivery only (previously the discount amount
  and the free delivery could both apply).
- **`js/pages.js` rewritten**: home (flat-lay hero, photo category
  tiles, story photo, no report CTA), shop (preview chips toolbar +
  searchbox + sort, no sidebar), PDP (preview `.pdp` grid, price-row
  with Save badge, qty stepper, "Add to Bag — PKR X", SVG-icon
  pdp-points — the old pdp-info-strip used literal "—" dashes),
  checkout (preview `.checkout` grid, form-card, pay-opt radio
  cards, summary-card, "Place Order" — the live Supabase
  `DB.saveOrder` flow, success modal and failure fallback are
  unchanged). Reviews list + write-a-review form are kept on the PDP
  (live-only functionality, preview-styled). Track / About / Contact
  are restyled to the same tokens; About's value icons are now inline
  SVGs instead of ♥/✦/◆ glyphs.
- **Emoji removed from the customer-facing store.** Remaining emoji
  were: checkout ✉️/💵/📲/🔒, contact ◆/◷, About ♥/✦/◆, the
  tagline-rotator emojis (dead code). None remain in the storefront;
  the admin panel keeps its emoji picker field (data field, not
  storefront).
- Unchanged: `js/config.js` (Supabase), `js/admin.js`, `js/policies.js`,
  `js/modals.js`, products, prices, discount codes, payment methods,
  delivery rules, WhatsApp flow, admin functionality.

### Deliberate deviations from the preview (marked in code)
- The preview's "Redesign Report" view is preview-only and is NOT
  shipped; the live footer has no report link.
- Checkout keeps a discount form-card (the preview only has the promo
  input in the bag drawer) so a code can still be applied at checkout.
- The checkout button says "Place Order" (preview: "Place Order via
  WhatsApp") because the live flow saves the order to Supabase and
  notifies the owner on WhatsApp — the customer does not open
  WhatsApp. The order-confirmation note says so.
- The PDP keeps the live reviews list and write-a-review form, and
  the About / Contact / Track pages keep their live functionality;
  the preview has no equivalent pages, so they are styled to the
  preview's tokens instead.
- Product cards show a "Sold Out" badge + disabled button for
  out-of-stock items only (preview cards have no stock line). Live
  stock data governs: Strawberry Phone Charm is out of stock in the
  DB while the preview shows it in stock.

### Verification (before review)
- `node --check` passes on all 8 JS files (config, artwork-a,
  artwork-b, ui, pages, policies, admin, modals).
- Node smoke harness (stubbed DOM/localStorage, live-like 9-row
  catalogue with the duplicate): home renders the flat-lay hero,
  trust strip, 6 photo category tiles, featured rail, sale band,
  collection grid of 8, permanent feature, story photo, 4 steps,
  5-question FAQ, Bead Letter newsletter, footer — no emoji, no
  "Redesign Report" link; shop shows "8 products", Friendship once,
  no sidebar markup; PDP shows price-row, qty stepper, Add to Bag;
  cart drawer shows free-delivery progress and WELCOME10 applying
  exactly −10%; search returns "pearl" once; checkout renders the
  preview layout with live totals.
- Not verified: a live browser render (Railway deploys `main` only —
  this branch is NOT merged, so check the branch by running
  `npx serve` locally, or after the user approves the merge). No
  end-to-end test order was run on this branch.
- Still pending (data, not code): delete the duplicate Beaded
  Friendship Bracelet row in Supabase.

## Update — 21 Dec 2026: dark-mode colour fix and narrow layout

Live since 21 Dec 2026 (PR #4, merge c01e6781). A screenshot then showed
the Our Story/About value cards ("Handcrafted with Love",
"Pinterest-Inspired", "Pakistan-Made") as white cards with almost
invisible pale text in dark mode, and the Permanent Jewellery panel as
light lavender with white text and a pale "Book a Session" button.

Root cause: legacy appendix rules hard-coded `background:#fff` while
text used tokens (`--dk`/`--mid` → `--ink`/`--ink-soft`) that lighten
in dark mode; the permanent banner gradient used `--p1`/`--p2`, which
also lighten in dark mode; white buttons used `--plum-deep` text, which
is near-white in dark mode.

Fix, using tokens so light mode is unchanged in appearance:
- Value cards, contact form card, modal box, admin login/stat/admin
  cards and action buttons now use `background:var(--surface)` with
  `var(--ink)` / `var(--ink-soft)` text and `var(--line)` borders.
- Permanent banner keeps a fixed deep gradient (`#45225e → #7440b8`)
  in both modes, so white text stays readable; white/light buttons use
  fixed deep-plum text (`#331743`) in both modes.
- Admin sidebar is fixed deep plum (`#241233`) in both modes; berry
  buttons/badges and the cart count use dark text in dark mode where
  the berry token lightens; `.btn-fill` gets the same dark-mode
  treatment as `.btn-primary`.
- Product grid/rail tracks are now `minmax(0,1fr)` so cards cannot
  overflow into a half-width single column around 635px; two columns
  where they fit, one full-width column at 360px and below.


## Admin colour fix (21 Dec 2026)

Admin login/dashboard were unreadable in dark mode (white/pale surfaces with pale token text, washed-out sidebar nav, low-contrast lavender buttons). Fixed systematically in `css/styles.css`: token surface + token ink for login card, stat/admin cards, tables, forms and modals (`.modal-form-inner`/`.modal-form-hdr` were previously undefined); fixed deep-plum sidebar (`#241233`) with white text at readable opacity and grape active state; admin primary buttons fixed deep plum `#45225e` with white text in both modes; inputs/placeholders/autofill tokenised. Customer chatbot and WhatsApp floats are hidden in admin via `body.admin-view`. Also: About brand spelling aligned to Beads N Charmss, footer artwork copy made customer-facing, chat placeholder shortened per language. Admin functionality, Supabase, config, policies and modals logic unchanged.
