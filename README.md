# Beads N Charmss

Pinterest-inspired handmade jewellery store for the Pakistan market.

- **Live site:** [beadsncharmss.com](https://beadsncharmss.com)
- **Repository:** `sumair95/beadsncharmss`

This README is the reference for the owner and for a future AI assistant working on this project. Keep it accurate: do not add products, reviews, statistics, or discounts that are not in the live catalogue or in Supabase.

For the full redesign audit, palette, sitemap, before/after comparison, and implementation plan, see [REDESIGN.md](REDESIGN.md).

## Tech stack

Vanilla HTML, CSS, and JavaScript — no framework.

| Layer | Technology |
| --- | --- |
| Frontend | Vanilla HTML / CSS / JS, single-page app |
| Database | Supabase PostgreSQL — products, orders, customers |
| Product images | Supabase Storage |
| Hosting | Railway / Netlify |
| Domain | beadsncharmss.com |

## Features

- Full product catalogue
- Product variants — size and colour
- Stock quantity tracking, with low stock alerts
- Discount codes — percentage, fixed amount, and free delivery
- Order tracking page
- Customer reviews
- Abandoned cart capture
- WhatsApp owner notifications on every order
- Email collection compulsory at checkout
- Analytics dashboard
- Checkout with Cash on Delivery (COD), EasyPaisa, and JazzCash
- Admin panel — products, orders, emails, discounts, and reviews
- SEO optimised for Pakistan

## Project structure

```text
index.html       Single-page app entry point
css/styles.css   All styles and design tokens
js/config.js     Supabase config and database layer
js/ui.js         Cart, navigation, search, and product cards
js/pages.js      Page renderers
js/admin.js      Admin panel
supabase.sql     Database schema and seed data — run in Supabase
```

## Setup

1. In Supabase, open the SQL Editor and run `supabase.sql`.
2. Create the admin user in Supabase Auth.
3. For local development, open `index.html` directly, or serve the folder:

```bash
npx serve
```

## Deployment and going live

Railway builds the `Dockerfile` and redeploys on every push to `main`. Once a push to `main` has deployed successfully, the change is live on beadsncharmss.com through the existing Railway / Netlify hosting.

See `DEPLOY.md` for the apex domain note and the deployment details for this project. Check that file before changing any domain or DNS setting.

## Discount codes

These codes are pre-seeded in `supabase.sql`:

| Code | Offer |
| --- | --- |
| `WELCOME10` | 10% off all orders |
| `SAVE200` | PKR 200 off orders above PKR 1,500 |
| `FREESHIP` | Free delivery on all orders |
| `BNC20` | 20% off orders above PKR 2,000 |

## WhatsApp notifications

The owner receives a WhatsApp notification on every order. To change the number, update `CONFIG.WHATSAPP_NUMBER` in `js/config.js`.

## Environment variables and keys

There are no environment variables.

The Supabase URL and anon key in `js/config.js` are public by design. Row Level Security (RLS) in Supabase protects the data.

> [!WARNING]
> Never put the Supabase `service_role` key in this repository, in `js/config.js`, or in any client-side file.

## Redesign — 30 Nov 2026

On 30 Nov 2026 the storefront was redesigned as a premium, mobile-first e-commerce experience. The business, catalogue, checkout methods, and backend did not change — the presentation and shopping journey did.

### Design system

- New plum / berry / marigold design system, using the vibrant accents sparingly on a plum and cream base
- Mobile-first layout, checked at mobile (375 px), tablet (768 px), and desktop (1440 px)
- Refreshed design tokens for colour, buttons and calls to action, cards, product tiles, spacing, border radius, shadows, and hover states

Typography — decided 30 Nov 2026: **Fraunces** is the display font and **Plus Jakarta Sans** is the body / UI font, throughout the redesign. This replaces Cormorant Garamond + Inter.

See [REDESIGN.md](REDESIGN.md) for the full colour palette with HEX codes and the complete component system.

### Homepage

- Announcement / promotional bar and a modern responsive header and navigation
- High-impact hero section with a strong call to action
- Shop by Category, New Arrivals, Best Sellers, and Featured Collection sections, using only categories and products in the existing catalogue
- Brand / storytelling section, promotional banner, and social proof where supported by real content
- Newsletter signup and a modern multi-column footer

### Shopping experience

- Shop with search, category / price / sale / in-stock filters, and sorting
- Redesigned product listing grid and product cards
- Product detail pages with breadcrumbs and related products
- Cart drawer with a free-delivery progress indicator — delivery is PKR 300, and free above PKR 2,000
- Working promo codes at cart and checkout (see Discount codes above)
- WhatsApp checkout handoff to complete the order
- Improved mobile navigation, and empty, loading, and error states

Full detail — existing-site audit, problems and opportunities, revised sitemap and navigation, homepage section architecture, recommended code and component changes, before vs after improvements, prioritised implementation plan, and constraints — is in [REDESIGN.md](REDESIGN.md).

## Supabase — no schema change required

**No Supabase schema change was required for this redesign, and no migration is needed.**

The redesign is a frontend change. It reads and writes the same products, orders, customers, discount codes, and reviews through the existing database layer in `js/config.js`, using the existing tables defined in `supabase.sql`.

The only data fix is separate from the schema:

- Delete the duplicate Beaded Friendship Bracelet row in Supabase, so the product appears once in the catalogue and once in Related Products.

Do not create new tables, columns, or migrations for the redesign unless a future feature genuinely needs them and the owner approves it first.

## Admin panel — no functional change required

**No functional change to the admin panel was required for this redesign.**

The admin panel in `js/admin.js` still does everything it did before, and it works against the same Supabase data:

- Upload and edit products and product articles / listings
- Change prices and SKUs
- Change stock quantities
- Apply sales
- Manage categories
- Manage discount codes
- Manage orders, emails, and reviews

Only the design tokens were refreshed so the panel matches the new plum / berry / marigold system. If a price, sale, stock level, or product changes in the admin panel, the redesigned storefront picks it up from Supabase as before — no extra step is needed.

## Notes for a future AI assistant

- Preserve the existing stack: vanilla HTML / CSS / JS, Supabase, and the project structure above. Do not introduce a framework without the owner's approval.
- Preserve useful business content and functionality. Do not invent products, reviews, statistics, discounts, or business claims.
- Use only categories and products supported by the existing catalogue in Supabase.
- Read [REDESIGN.md](REDESIGN.md) before making further design changes, and keep the experience consistent across mobile, tablet, and desktop.
- Never add a secret key to this repository. The `service_role` key must never appear in client-side code.
- A push to `main` redeploys the live site on Railway — treat every push as going live on beadsncharmss.com.
