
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
