# Beads N Charmss — Project Reference

**This is the single file to read before ANY future change to this
repository.** It records what is live, what must not be touched, the
design and chatbot rules, what is still outstanding, how changes are
made, and how to revert to the latest working version if anything
breaks.

**Standing rule for every future change (human or AI):**

1. Read this file, `REDESIGN.md`, `CHATBOT.md`, and the recent merged
   pull requests before changing anything.
2. Update this file (version table + changelog) **in the same PR** as
   every change. A change without a reference update is not finished.
3. After every verified live change, create a new dated
   `live-working-YYYY-MM-DD` backup branch (or tag, if tooling allows)
   pointing at the verified merge commit, and record it in §2 and §11.
4. Never push piece by piece to `main`. Build clean, show a preview,
   get the owner's approval, then merge once (see §9).

---

## 1. What this project is

- **Store:** Beads N Charmss — handmade jewellery e-commerce for the
  Pakistan market, run by the owner's sister. Live at
  https://beadsncharmss.com, repo `sumair95/beadsncharmss`.
- **Stack:** vanilla HTML/CSS/JS, no framework, no build step.
  Supabase (PostgreSQL + Storage) for products, orders, customers,
  reviews and discount codes. Railway deploys the Dockerfile on every
  push to `main`. Orders are confirmed personally on WhatsApp.
- **Design source of truth:** the 30 Nov 2026 preview
  ("Beads N Charmss — Redesigned Store"). The live store must match
  that preview exactly. Two earlier ports that did not match it
  (PR #1 token-only, PR #2 SVG bead-art) were rejected by the owner —
  do not revive their approach.

## 2. Current live version

| Date | PR | Merge commit | What changed | Verification |
|---|---|---|---|---|
| 1 Dec 2026 | #1 | `ecee8c8` | Token/font-only redesign — **rejected, superseded** | Live check showed old design |
| 1 Dec 2026 | #2 | `8b7e9c3b` | v2 preview port with SVG bead art — superseded by v4 | Homepage live; Shop defects found |
| 1 Dec 2026 | #3 | `e5a5f6bb` | Shop de-dup (8 products), desktop grid, cart badge, search overlay | Live-verified Shop |
| 21 Dec 2026 | #4 | `c01e6781` | **Exact-match redesign + multilingual chatbot live**: watercolour artwork, chips-toolbar Shop, English/Urdu/Roman Urdu assistant, WhatsApp handover | Live-verified homepage, Shop, chatbot price + Roman Urdu delivery |
| 21 Dec 2026 | #5 | `3158dd9e` | Voice fallback (mic always visible, blocked-permission explanation, WhatsApp voice note), Our Story dark-mode colours, exact one-product price answer, narrow grid + chat chips | Live re-verified after deploy settled |
| 21 Dec 2026 | #6 | `a25af7a0` | Admin colours all screens (login, dashboard, tables, forms, modals), chatbot/WhatsApp floats hidden in admin, chat placeholder, brand spelling, footer copy | Admin login live-verified readable; dark-mode dashboard screenshot from owner still pending |
| 21 Dec 2026 | #8 | `1fbffb7b` | **Bead robot logo** in chatbot launcher, header avatar and assistant message avatar (inline SVG `beadRobotSVG()` in `js/chatbot.js`, styles in `css/chatbot.css`; standalone SVG/PNG kept by owner) | Live-verified launcher/header/message avatars; backup branch `live-working-2026-12-21-logo` at this commit |
| 21 Dec 2026 | #9 | `0b4f7151` | **Admin link removed from storefront** for safety: footer "Admin" link deleted, `robots.txt` disallows `/admin`, sitemap contains no `/admin`; admin remains reachable only by typing `/admin` directly (route unchanged, `noindex`) | Live-verified footer/header clean, `/admin` login readable, floats hidden; backup branch `live-working-2026-12-21-no-admin-link` at this commit |
| 21 Dec 2026 | #10 | `5870d434` | **Admin password reset**: "Forgot password?" on `/admin` login via Supabase Auth `/auth/v1/recover` (generic message, no account enumeration), recovery-link handling (`#access_token…&type=recovery` captured at script load before router wipes hash, memory only), set-new-password form (min 8, confirm, show/hide) via `PUT /auth/v1/user`, expired-link banner with request-again. `js/admin.js` now also kept in the exact-match source folder | 14/14 stubbed-auth smoke tests; reset email end-to-end NOT yet tested — owner must verify Supabase Auth URL config (see §7) and test with the real admin email; backup branch `live-working-2026-12-21-password-reset` at this commit |
| 21 Dec 2026 | #11 | (this PR) | **Microphone Permissions-Policy fix**: `nginx.conf.template` `microphone=()` → `microphone=(self)` so chatbot voice input can work on this origin in supporting browsers (Android/desktop Chrome; iPhone Safari still has no SpeechRecognition, fallback unchanged); camera/geolocation stay disabled, CSP/frame/nosniff/referrer unchanged. HSTS deliberately NOT added yet — subdomain/Railway-edge behaviour unverified (audit L1) | Header config verified in repo; live header + real-device voice check pending after Railway redeploy; backup branch `live-working-2026-12-21-microphone-fix` to be created at merge commit |

**Latest working version (revert point):**
branch **`live-working-2026-12-21-password-reset`** → commit
**`5870d434cd92f41680073a11e479a6f22f3ad815`** (PR #10 merge;
forgot-password link live-verified, reset email still owner-test).
Earlier points `live-working-2026-12-21-no-admin-link` → `0b4f7151`
(PR #9), `live-working-2026-12-21-logo` → `1fbffb7b` (PR #8) and
`live-working-2026-12-21` → `a25af7a0` (PR #6) are retained. Created
because the GitHub connector tools available here can create branches
but not tags. If a tag is created later, use the same name. After
PR #11 is live-verified, `live-working-2026-12-21-microphone-fix` at
its merge commit becomes the newest point.

## 3. Architecture and file map

| File | Role |
|---|---|
| `index.html` | App shell, routing/SEO meta, loads CSS/JS in order: config, artwork-a/b, modals, ui, policies, pages, admin, chatbot |
| `css/styles.css` | Preview design system verbatim + legacy appendix (admin, policies, modals, forms, About/Contact) + dark-mode token rules |
| `css/chatbot.css` | Chatbot launcher, panel, chips, mic, owner translator |
| `js/config.js` | **Supabase + store CONFIG** (delivery, threshold, WhatsApp number) — do not touch, see §4 |
| `js/artwork-a.js`, `js/artwork-b.js` | The preview's 10 watercolour illustrations as data URIs (hero, story, one per product). Real `image_url` photos from Supabase win when uploaded |
| `js/ui.js` | Header/footer, product cards, cart drawer, search, toasts, WhatsApp float, promo state |
| `js/pages.js` | Home, Shop, PDP, checkout, track, About/Our Story, Contact rendering |
| `js/chatbot.js` | Catalogue-aware assistant, translation, custom/booking flows, owner translator, voice |
| `js/admin.js` | Admin panel + login/password-reset UI (also kept in exact-match source folder since PR #10) — do not change behaviour except owner-requested auth UX, see §4/§7 |
| `js/policies.js`, `js/modals.js` | Policy pages; lazy-injected success/admin modals — do not touch |
| `REDESIGN.md` | Redesign history v2 → v4 (exact match) + colour-fix notes |
| `CHATBOT.md` | Chatbot reference: behaviour, config, translation/voice limits, pilot reuse, backend upgrade |
| `PROJECT-REFERENCE.md` | **This file — read first, update with every change** |
| `README.md` | Repo readme |
| `nginx.conf.template`, `Dockerfile` | Railway/nginx serving + security headers (CSP, frame, nosniff, referrer, Permissions-Policy `microphone=(self)` since PR #11); Dockerfile copies template to nginx templates dir, envsubst fills `$PORT` |
| `robots.txt`, `sitemap.xml` | Crawler rules / sitemap — `/admin` disallowed in robots and absent from sitemap (PR #9) |
| `supabase.sql`, `supabase/` | Database schema/migrations/functions — data changes are owner's, see §4 |

## 4. Do not touch

- **`js/config.js`** — Supabase connection and store CONFIG, including
  `CONFIG.WHATSAPP_NUMBER`. Never hardcode a different WhatsApp
  number elsewhere; always read it from CONFIG.
- **`js/admin.js` functionality** — product/category/discount/order/
  email/review management. Presentation (CSS) may change; behaviour
  must not, unless the owner explicitly asks.
- **`js/policies.js`, `js/modals.js`** logic.
- **Supabase data** from code. Catalogue, prices, stock and codes are
  data, edited by the owner/sister in admin/Supabase. The storefront
  de-dups by product name, but the duplicate Beaded Friendship
  Bracelet row still needs deleting in Supabase by the owner.
- **No API keys or secrets in frontend code, ever.** AI, translation
  and transcription keys belong server-side only (see §6).
- The Supabase anon key in `js/config.js` is public by design; the
  `service_role` key must never enter this repo.

## 5. Design rules

- Match the 30 Nov preview exactly: hero "Wear what you pin.",
  trust strip, photo category tiles, Featured rail, sale band,
  Collection grid, Permanent feature "Welded on. Forever yours.",
  Our Story, ordering steps, FAQ, Bead Letter, preview footer.
- **Typography:** Fraunces (display) + Plus Jakarta Sans (body/UI).
  No Cormorant, no Inter.
- **Palette:** plum `#45225e`, plum-deep `#331743`, grape `#7440b8`,
  berry `#c2275e`, marigold `#b96f00`, mint `#177a5c`, cream
  background `#fdfbfa`, line `#e8def3`.
- **Artwork:** watercolour illustrations until real product
  photography is uploaded to Supabase Storage. No emoji tiles, no
  SVG bead-strand substitutes, no invented product photos.
- **No emoji in the customer-facing store** (chatbot greeting is the
  one existing exception). No invented products, prices, reviews,
  statistics or discounts — use live catalogue/CONFIG values only.
- **Dark-mode token rule (learned the hard way, PR #5/#6):** never
  pair a hard-coded light surface (`background:#fff`) with text tokens
  that lighten in dark mode, and never pair a lightening gradient
  with white text. Use `var(--surface)` + `var(--ink)` /
  `var(--ink-soft)` / `var(--line)`, or a fixed deep surface with
  fixed white text in both modes. Check every new component in both
  modes, including admin.
- Sale price first, original struck through. Shop is a chips toolbar
  (no sidebar). Cards: artwork, sale/Featured badges, Fraunces name,
  "Add to Bag".
- Preview first, approval, then one clean merge. No piece-by-piece
  pushes to `main`.

## 6. Chatbot summary

Full detail in `CHATBOT.md`. In short:

- "Chat with us" bubble bottom-right on storefront only (hidden in
  admin, along with the WhatsApp float). Welcome, quick replies,
  catalogue-aware answers from `DB.getProds()` / `CONFIG`: product
  and category search, exact price/stock/sale, budget/gift picks,
  delivery, payment, discounts, tracking, permanent jewellery.
- **Languages:** English, Urdu script, Roman Urdu — selector plus
  auto-detection. All built-in answers templated in all three.
  Custom/booking/handover summaries present English first for the
  owner (`CHATBOT_CONFIG.ownerLanguage`, default `en`), original
  customer wording below, language noted. Owner translator view
  translates replies back into the customer's language.
- **Custom flow:** item, colours, size, personalisation, budget →
  summary + prefilled WhatsApp link. Nothing auto-sends.
- **Delivery timing:** `CHATBOT_CONFIG.deliveryTimelineText` promises
  no exact date until the sister confirms the timeline — do not
  invent a day count. Edit that one setting when confirmed.
- **Voice:** mic always visible. Web Speech API where supported
  (Android/desktop Chrome, `ur-PK` / `en-PK`), interim transcript,
  localised error messages. iPhone Safari does not support it: tap
  explains and offers keyboard dictation or a WhatsApp voice note.
- **Honest limits:** default mode is an on-site catalogue-aware
  assistant — zero running cost, no account, no customer data leaving
  the browser. It is not a hosted generative LLM. Arbitrary free-text
  translation, true AI answers and iPhone voice transcription need a
  backend (e.g. Supabase Edge Function) via the empty-by-default
  hooks `CHATBOT_CONFIG.aiEndpoint`, `translationEndpoint`,
  `transcriptionEndpoint`, with provider keys server-side and
  per-message cost. WhatsApp itself cannot be intercepted or
  auto-translated by website code.
- **Logo:** bead robot (cream face, multicolour bead crown in store palette, heart antenna, bead headphones, tiny bead necklace) as inline SVG via `beadRobotSVG()` — launcher badge, header avatar and assistant message avatar. No emoji, no external image. Standalone owner files: `bead-robot-logo.svg` / `.png`.
- **Pilot reuse:** business name, owner language, customer languages,
  delivery wording and endpoints live in one `CHATBOT_CONFIG` object,
  so another business is a config change, not a rewrite. See
  `CHATBOT.md` §7 for production inbox requirements.

## 7. Admin notes

- Admin is presentation-fixed for light/dark (PR #6): deep-plum
  sidebar, token surfaces/ink, readable tables/forms/modals.
  Functionality unchanged since before the redesign.
- **No storefront admin entry (PR #9, owner request for safety):**
  there is no Admin button/link anywhere customers can see — header,
  mobile nav, footer and chatbot must never link or mention admin.
  The panel is reached only by typing `/admin` directly after the
  site address. The `/admin` route, `renderAdmin`, Auth checks and
  `js/admin.js` are unchanged; the route stays `noindex: true`,
  `robots.txt` disallows `/admin`, and `sitemap.xml` must not list it.
  Hiding the link is obscurity, not security — the login/Auth check
  is the real protection; never weaken it.
- **Auth mechanism:** Supabase Auth over raw REST — no supabase-js
  client. `Auth` in `js/config.js` signs in via
  `POST /auth/v1/token?grant_type=password` and keeps the session in
  localStorage (`bnc_admin_session`); RLS "TO authenticated" policies
  key off that token. No password is stored or shipped in code.
- **Password reset (PR #10):** "Forgot password?" on the `/admin`
  login POSTs the entered email to `/auth/v1/recover` with
  `redirect_to=<origin>/admin` and always shows the same generic
  message (no account enumeration). Supabase emails a link back to
  `/admin#access_token=…&type=recovery`; `js/admin.js` captures the
  token at script load (the router boot `replaceState`s the URL and
  would wipe the hash), keeps it in memory only, cleans the hash,
  and shows a set-new-password form (min 8 chars, confirm, show/hide)
  that `PUT`s `/auth/v1/user` with the recovery token, then clears
  any session and returns to login. Expired/invalid links
  (`error_code=otp_expired` or 401/403 on update) show a banner and
  the same forgot-password form requests a new link.
- **Owner must verify in Supabase dashboard** (Authentication →
  URL Configuration): Site URL `https://beadsncharmss.com` and
  Redirect URLs include `https://beadsncharmss.com/admin` (plus the
  `www` variant if used); email provider/templates enabled. Until the
  owner tests with the real admin email, do not claim the reset email
  works end-to-end. Nobody should trigger a reset email to the real
  admin account except the owner. Fallback if email fails:
  Supabase dashboard → Authentication → Users → admin user → reset /
  set password there.
- Chatbot and WhatsApp floats are hidden under `body.admin-view`.
- Dark-mode dashboard verification by the owner's screenshot is still
  pending (§8). Nobody should ask for or use admin credentials to
  verify; the owner screenshots it.
- Product form should prefer a real image uploaded to Supabase
  Storage; the emoji picker field is a data fallback, not storefront
  design.

## 8. Commerce facts and outstanding items

Current facts in code/CONFIG — **all to be confirmed with the sister**
before treating them as settled:

- Delivery PKR 300 nationwide, free above PKR 2,000.
- Payment: Cash on Delivery, EasyPaisa, JazzCash. Custom-order
  advance unknown.
- Discount codes the chatbot lists to any customer who asks:
  WELCOME10 (10% off), SAVE200 (PKR 200 off PKR 1,500+), FREESHIP
  (free delivery), BNC20 (20% off PKR 2,000+). Sister to confirm all
  four may be public, especially BNC20.
- 8 unique products, 6 categories (Bracelets, Necklaces, Earrings,
  Phone Charms, Keychains, Permanent Jewellery).

Outstanding:

- [ ] Sister confirms prices/stock, delivery days (own city / other
      cities, dispatch time), delivery charges, payment + custom
      advance, custom-order making time, permanent jewellery
      availability/city, discount codes public. A Roman Urdu message
      asking all of this was prepared 20 Dec 2026; reply unconfirmed.
- [ ] Owner deletes duplicate Beaded Friendship Bracelet row in
      Supabase (storefront de-dup hides it meanwhile).
- [ ] Owner hard-refreshes admin and screenshots login + dashboard in
      dark mode to verify PR #6 there.
- [ ] Single-s "Charms" remains in page titles and admin heading vs
      storefront "Charmss" — align when convenient.
- [ ] Real product photography to replace watercolour artwork.
- [ ] No end-to-end test order has been run on the exact redesign.
- [ ] Optional backend for true AI / free-text translation / iPhone
      voice transcription (see §6) — only if the pilot needs it.

## 9. Change process

1. Read this file, `REDESIGN.md`, `CHATBOT.md`, recent PRs.
2. Branch from current `main` with a descriptive name.
3. Build the complete change; update this file's version table and
   changelog in the same PR.
4. `node --check` all JS; smoke-test affected flows (chat intents,
   price answer, custom flow, admin CSS tokens where relevant).
5. Show the owner a preview; wait for approval. Do not push to
   `main` piece by piece.
6. PR to `main`, merge once, verify main head by read-back.
7. Railway redeploys on push to `main` — wait for it, then live-check
   (§10). A check run in the same minute as the merge may see a mix
   of old and new; re-check after deployment settles before judging.
8. Once live-verified, create the new dated `live-working-YYYY-MM-DD`
   backup branch/tag at the merge commit and record it in §2/§11.

## 10. Verification checklist (after every live change)

- [ ] Homepage: hero, sections in preview order, watercolour artwork
- [ ] Shop: 8 pieces, Friendship Bracelet once, chips toolbar,
      sale price first
- [ ] Chatbot: opens, welcome + quick replies wrap, price question
      returns one product, Roman Urdu delivery answer, mic behaviour
- [ ] Cart drawer: free-delivery progress, promo code applies
- [ ] Admin login page readable; floats hidden in admin, present on
      storefront (owner verifies dashboard — no credentials shared)
- [ ] Light and dark mode, desktop and narrow/mobile width
- [ ] No console-breaking errors, no old design, no emoji tiles

## 11. Revert guide — latest working version

**Named revert point:** branch
**`live-working-2026-12-21-password-reset`** →
`5870d434cd92f41680073a11e479a6f22f3ad815` (PR #10 merge); earlier
points `live-working-2026-12-21-no-admin-link` → `0b4f7151` (PR #9),
`live-working-2026-12-21-logo` → `1fbffb7b` (PR #8) and
`live-working-2026-12-21` → `a25af7a0` (PR #6) retained. After
PR #11 is live-verified, `live-working-2026-12-21-microphone-fix` at
its merge commit is newest.
Standing rule: after every
verified live change, create a new dated `live-working-YYYY-MM-DD`
branch/tag at that merge commit and update this section. Never delete
the most recent live-working point.

Merge commits, newest first: PR #10 `5870d434`, PR #9 `0b4f7151`, PR #8 `1fbffb7b`,
PR #7 `4925caa4`
(docs only), PR #6 `a25af7a0`, PR #5 `3158dd9e`, PR #4 `c01e6781`,
PR #3 `e5a5f6bb`, PR #2 `8b7e9c3b`, PR #1 `ecee8c8`. Docs-only
merges do not change site behaviour and never need reverting for a
site breakage.

### Preferred method — revert the bad PR (safe, no history rewrite)

1. On GitHub, open the pull request that introduced the breakage.
2. Click **Revert** (creates a new branch/PR undoing that merge).
3. Merge the revert PR into `main`.
4. Railway redeploys automatically. Wait for deployment to settle.
5. Run the §10 checklist. Record the revert in §2/changelog.

Use this first. It keeps history intact and is itself reversible.

### Emergency method — restore main to the backup point

Only if the site is badly broken and a PR revert is not enough:

1. Confirm the backup branch still points at the known-good commit
   above (branch page shows its head SHA).
2. With the owner's **explicit approval** (this rewrites `main`
   history and can lose later commits — never do it silently),
   reset `main` to the newest live-working branch (force-push), or open a
   PR from that branch if it can fast-forward/merge cleanly.
3. Railway redeploys. Run the §10 checklist immediately.
4. Record what happened in §2/changelog, including any commits lost.

### After any revert

- Live-check homepage, Shop, chatbot and admin login before saying
  the site is restored.
- Keep the backup branch until a newer live-working point replaces it.
- Fix forward on a fresh branch from the restored `main`; do not
  re-merge the broken PR as-is.

## 12. Changelog

- **21 Dec 2026 — PR #11 (this PR):** microphone Permissions-Policy
  fix from security audit M5 — `nginx.conf.template`
  `microphone=()` → `microphone=(self)` (chatbot voice on this origin
  only; camera/geolocation still disabled; other security headers
  unchanged). HSTS (audit L1) deliberately deferred until
  subdomain/Railway-edge HTTPS behaviour is verified. RLS hardening
  (audit H1/M1/M2) prepared as owner-review pack only — NOT applied
  to Supabase. Backup branch
  `live-working-2026-12-21-microphone-fix` to be created at merge
  commit; revert point before this change is
  `live-working-2026-12-21-password-reset` (`5870d434`).

- **21 Dec 2026 — PR #10 `5870d434`:** admin password reset added —
  "Forgot password?" on `/admin` login (Supabase Auth
  `/auth/v1/recover`, generic no-enumeration message), recovery-token
  capture at script load, set-new-password form via `PUT /auth/v1/user`,
  expired-link handling; `js/admin.js` now kept in exact-match source
  folder; `js/config.js`/Supabase data untouched. Owner must verify
  Supabase Auth URL Configuration and test the reset email himself
  (see §7). Backup branch `live-working-2026-12-21-password-reset`
  at this commit; revert point before this change is
  `live-working-2026-12-21-no-admin-link` (`0b4f7151`).
- **21 Dec 2026 — PR #9 `0b4f7151`:** removed the footer Admin link (the only customer-visible admin entry; header/mobile nav/chatbot checked clean) so admin is reachable only by typing `/admin` directly; `robots.txt` now disallows `/admin`, sitemap already had no `/admin`; `/admin` route/Auth/`js/admin.js` unchanged. Live-verified; backup branch `live-working-2026-12-21-no-admin-link` at this commit.
- **21 Dec 2026 — PR #8 `1fbffb7b`:** bead robot logo in chatbot launcher/header/message avatar, live-verified; backup branch `live-working-2026-12-21-logo` at this commit.

- **21 Dec 2026 — PR #6 `a25af7a0`:** admin colours all screens,
  floats hidden in admin, chat placeholder, brand spelling, footer
  copy. Backup branch `live-working-2026-12-21` created at this
  commit. This reference file added in a follow-up docs-only PR.
- **21 Dec 2026 — PR #5 `3158dd9e`:** voice fallback, Our Story
  dark-mode colours, exact price answer, narrow grid/chips, nudge
  auto-dismiss.
- **21 Dec 2026 — PR #4 `c01e6781`:** exact-match redesign +
  multilingual chatbot (English/Urdu/Roman Urdu, owner translation,
  custom/booking flows, WhatsApp handover) pushed live with owner
  approval.
- **1 Dec 2026 — PR #3 `e5a5f6bb`:** Shop de-dup/grid/badge/search
  fixes on the v2 design.
- **1 Dec 2026 — PR #2 `8b7e9c3b`:** v2 preview port (SVG bead art),
  later superseded by v4 exact match.
- **1 Dec 2026 — PR #1 `ecee8c8`:** token-only redesign, rejected.
