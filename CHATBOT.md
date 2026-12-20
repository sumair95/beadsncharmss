# Beads N Charmss Chatbot — Reference Guide

> **Read `PROJECT-REFERENCE.md` first** — it is the single authoritative
> project reference (live version, do-not-touch list, change process,
> revert guide). This file is the chatbot detail beneath it.
>
> **Status: LIVE since 21 Dec 2026.** Pushed with the exact-match
> redesign in PR #4 (merge `c01e6781`), voice/minor fixes in PR #5
> (`3158dd9e`), admin float-hiding in PR #6 (`a25af7a0`). Latest
> working revert point before the logo change: branch
> `live-working-2026-12-21` → `a25af7a0`; bead robot logo added
> 21 Dec 2026 (PR #8), backup branch
> `live-working-2026-12-21-logo` at its merge commit. Live-verified: English/Roman Urdu price and delivery
> answers, mic blocked-permission explanation with WhatsApp voice-note
> option. Sister's price/stock/delivery/discount confirmations still
> outstanding — see `PROJECT-REFERENCE.md` §8.

**Preview:** `beads-n-charmss-redesign-exact-preview/beads-n-charmss-preview.html`
— open it, then tap **“Chat with us”** at the bottom-right.

---

## 1. What customers see

- A **“Chat with us”** button at the bottom-right of every page. A few
  seconds after arrival, a small dismissible greeting appears above it
  (it never blocks the page). An unread dot shows until the chat is opened.
- Tapping it opens a polished chat panel — a card on desktop, near
  full-screen on mobile — in the store's plum/berry design and fonts.
- A welcome message and tappable quick replies:
  **Help me choose · Prices · Delivery · Customise an item · Discounts ·
  Track my order · Chat on WhatsApp**.
- A **language selector** at the top of the chat: **English, اردو (Urdu
  script) and Roman Urdu**. The chatbot also detects the language
  automatically: write in Urdu script and it replies in Urdu; write
  “price kitna hai?” and it replies in Roman Urdu; write in English and it
  replies in English.
- A **microphone button** for speaking instead of typing, where the
  browser supports speech recognition (see limits in §8).
- Product answers appear as tappable cards with artwork, price, sale price,
  stock, **View** and **Add to Bag** buttons that use the store's existing
  navigation and cart.

### What it can answer

| Customer asks | Chatbot does |
|---|---|
| Greetings (English / Urdu / Roman Urdu) | Welcomes them in their language |
| “Help me choose”, gift ideas, best sellers | Shows featured pieces, asks category/colour/budget |
| A product or category by name | Shows matching pieces with live price and stock |
| “Under PKR 1,000” / budget questions | Shows in-stock pieces within budget |
| Prices | Current price range, then exact price per product |
| Delivery | Fee and free-delivery threshold from store config; timing wording you control (§5) |
| Payment | Cash on Delivery, EasyPaisa, JazzCash |
| Discounts | WELCOME10, SAVE200, FREESHIP, BNC20 and their conditions |
| Customise an item | Guided questions, then a WhatsApp request (§3) |
| Permanent jewellery | Explains it, shows the piece, starts a booking enquiry |
| Track my order | Sends them to the Track Order page, or WhatsApp help |
| Anything it does not understand | Apologises, offers options, and offers a WhatsApp handover carrying their question |

Prices, stock, delivery fee, free-delivery threshold and the WhatsApp
number are **read live from the store's existing catalogue and config**
(`DB.getProds()` and `CONFIG`), not typed into the chatbot. If a price
changes in the admin panel, the chatbot answer changes with it.

## 2. How it works under the hood — honestly

The default chatbot is a **catalogue-aware assistant that runs entirely in
the customer's browser**:

- **Zero running cost.** No account, no subscription, no per-message fee.
- **No data leaves the browser** in default mode. The conversation is kept
  only in the browser's session storage for that visit.
- It understands store *intents* — products, prices, delivery, discounts,
  custom orders, tracking — in English, Urdu script and Roman Urdu, using
  fully written templates in all three languages.

**It is not yet a hosted generative-AI model** (like ChatGPT). It will not
invent answers, which is good for prices and policies, but it only
understands the kinds of questions listed above. Anything else is handed
over to WhatsApp with the customer's question attached.

### What a true AI/LLM version would need

1. A small backend endpoint — for example a **Supabase Edge Function** —
   that receives the customer's message plus the catalogue/store context.
2. An **AI provider API key stored on the server only**, never in website
   code. Anyone can read website code, so a key placed there would be
   stolen and billed to you.
3. **Per-message cost** from the AI provider, plus rate limits and abuse
   protection so bots cannot run up the bill.
4. The chatbot already has the hook for this: set
   `CHATBOT_CONFIG.aiEndpoint` in `js/chatbot.js` to your backend URL.
   If the backend errors or times out, the chatbot automatically falls
   back to the local answers. Until then, leave it empty.

## 3. Custom orders and permanent jewellery

Choosing **Customise an item** starts a short guided conversation:
item type → colours/style → size → name/date personalisation → budget.
Permanent jewellery booking asks: piece → city → preferred timing → notes.

At the end the customer sees a confirmation **in their own language** and a
**“Send request on WhatsApp”** button. The WhatsApp message is written for
the owner like this:

```text
Owner summary (English)
Assalamualaikum Beads N Charmss, custom handmade piece request.
Item: Bracelet
Colours/style: Pearl and gold
Size: Medium
Personalisation: None
Budget: Flexible
Customer language: اردو

Customer original wording:
itemType: بریسلٹ
colours: موتی اور سنہرا
...
```

- The **owner summary comes first**, in the owner language
  (`CHATBOT_CONFIG.ownerLanguage`, default English).
- Known answers (the tappable options) are translated for the owner.
- The customer's **original wording is preserved below**, with their
  language noted, so nothing is lost.
- **Nothing is sent automatically.** The customer still presses send in
  WhatsApp, and design, price and timing are confirmed personally.

The same owner-first format is used for booking enquiries, delivery-date
questions and “I don't understand” WhatsApp handovers.

## 4. Translation: what works today, and what needs a backend

This is built as a **pilot you can later offer to other businesses**, so the
limits are stated plainly:

### Works locally today, at no cost

- Full built-in answers in **English, Urdu script and Roman Urdu** —
  welcome, quick replies, prices, delivery, payment, discounts, tracking,
  custom/booking flows and fallback.
- Automatic language detection (Urdu/Arabic script, Roman Urdu keywords).
- Owner summaries for structured requests, with known answers translated
  and original wording preserved.
- An **Owner translator** pilot-demo view inside the chat (tap
  “Owner translator”): paste a customer message to see it in the owner
  language, type your reply, and get it translated into the customer's
  language as a copy-ready message or WhatsApp link. **Common phrases**
  (order confirmed, delivery date, please share your city, custom design
  possible, sold out, COD available…) translate locally in all three
  languages.
- Voice input where the browser supports it (§8).

### Needs a backend endpoint

- **Arbitrary free-text translation** — for example a long customer
  sentence in Urdu translated word-for-word into English, or your free-text
  reply translated into Urdu. The chatbot will **not fake this**. When no
  endpoint is configured, the Owner translator says so clearly.
- To enable it, set `CHATBOT_CONFIG.translationEndpoint` to your own
  backend (e.g. a Supabase Edge Function) that calls a translation/AI
  provider with the key stored server-side. The endpoint receives
  `{ text, sourceLanguage, targetLanguage }` and returns
  `{ translatedText: "..." }`. Each translation then has a small
  per-message provider cost.
- As a bonus, if the customer's browser provides the built-in
  **Translator API**, the chatbot uses it automatically as progressive
  enhancement, with graceful fallback. Support varies by browser, so do
  not rely on it alone for a paid client offering.

### Important: WhatsApp itself

**Website code cannot intercept or auto-translate messages inside
WhatsApp.** Once a conversation moves to WhatsApp, translation there is
manual (or via the Owner translator tool: paste, translate, copy back).
A seamless two-way translated live chat needs the production setup in §7.

## 5. Files added and changed

In the exact redesign folder (`beads-n-charmss-redesign-exact/`):

| File | Change |
|---|---|
| `js/chatbot.js` | **New.** All chatbot logic, languages, flows, owner translator, voice, optional AI/translation hooks |
| `css/chatbot.css` | **New.** Chat bubble, panel, cards, language bar, owner view; lifts the WhatsApp float above the chat button |
| `index.html` | Two lines added: loads `css/chatbot.css` and `js/chatbot.js` |
| `CHATBOT.md` | Copy of this reference, for the repo |

Nothing else was changed. Supabase, admin, checkout, cart and payment code
are untouched.

**WhatsApp button choice:** the chatbot is the primary bottom-right
button; the existing green WhatsApp float is lifted above it so they never
overlap, and WhatsApp is also offered inside the chat as the human
handover.

The standalone preview was rebuilt with the chatbot inlined, so you can
test everything before approving the push.

## 6. Where to edit things

All in `js/chatbot.js` unless stated:

| To change… | Edit |
|---|---|
| Business name / owner language / languages offered | `CHATBOT_CONFIG` at the top of the file |
| Welcome message | `welcome` in `CHATBOT_I18N` (one per language) |
| Quick replies | `quick` in `CHATBOT_I18N` (one list per language) |
| **Delivery timeline wording** | `CHATBOT_CONFIG.deliveryTimelineText` — **confirm the real timeline with your sister and replace the default wording before go-live.** The default deliberately promises no exact date and asks for the customer's city |
| Custom-order questions | `CUSTOM_QUESTIONS` (one list per language) |
| Permanent jewellery questions | `PERMANENT_QUESTIONS` |
| Discount descriptions | `CHATBOT_DISCOUNTS` (keep in step with the admin discount codes) |
| Colours, size, position | `css/chatbot.css` |
| WhatsApp number | `CONFIG.WHATSAPP_NUMBER` in `js/config.js` (the chatbot reads it from there) |
| Delivery fee / free threshold | Existing store config — the chatbot reads it automatically |
| AI backend / translation backend | `CHATBOT_CONFIG.aiEndpoint` / `translationEndpoint` (leave empty until a backend exists) |

## 7. Using this for another business (pilot)

A new business is mostly a **config change, not a code rewrite**:

1. Copy `js/chatbot.js` and `css/chatbot.css` into the site and load them
   from the page (two lines, as in `index.html`).
2. In `CHATBOT_CONFIG`, set `businessName`, `ownerLanguage`,
   `supportedLanguages`, and the delivery-timeline wording.
3. Point the catalogue hooks at that business's products — here they are
   `DB.getProds()` and `CONFIG`; another stack needs the same two things:
   a product list (name, price, stock, category) and store config
   (delivery fee, free threshold, WhatsApp number).
4. Adjust `CHATBOT_DISCOUNTS`, `CUSTOM_QUESTIONS` and the phrasebook
   (`CHATBOT_PHRASES`) to that business's offers and common replies.
5. Add a language by adding its templates to `CHATBOT_I18N`, its questions
   to `CUSTOM_QUESTIONS`/`PERMANENT_QUESTIONS`, and an entry in
   `supportedLanguages` (with a speech-recognition locale). Detection for
   a new script/language may need a small addition to
   `chatDetectLanguage`.

### What a production two-way translated live chat would need

The pilot hands over to WhatsApp. A paid, seamless version needs:

- A **backend message store** (e.g. Supabase tables) so customer and owner
  messages persist and sync in real time.
- A **translation/AI API** called from the server, key server-side, with
  per-message costs, rate limits and abuse protection.
- An **owner dashboard/inbox** (web or mobile) with notifications, where
  the owner reads translated messages and replies in their own language.
- **Privacy and consent**: tell customers messages are stored and may be
  machine-translated; decide retention and deletion; comply with the
  privacy law of each country you sell into.
- Ongoing costs to price into the client offer: hosting, database,
  translation/AI usage per message, and support.

## 8. Limitations and privacy

- Understands store questions in English, Urdu script and Roman Urdu.
  Other languages and off-topic questions go to WhatsApp handover until
  templates/endpoints are added.
- Free-text translation needs the backend endpoint (§4); common phrases
  work locally.
- **Voice input** uses the browser's Web Speech API (`ur-PK` / English).
  It works in Chrome-family browsers; **iOS Safari support is limited or
  absent**, in which case the mic button simply does not appear and typing
  works as normal. Speech is processed by the browser/vendor service, not
  by this website.
- Delivery timing is only as accurate as the wording you confirm in
  `deliveryTimelineText`. No day count is promised by default.
- Product answers are only as accurate as the catalogue: confirm prices,
  stock and delivery charges with your sister before go-live (the website
  was not yet fully activated when this was built).
- In default mode no chat text leaves the browser and nothing is stored on
  a server. The conversation survives page changes within the same visit
  (session storage) and is gone when the tab session ends.
- Accessibility: labelled dialog and controls, keyboard open/close and
  Escape, focus moves into the chat and back, reduced-motion is respected,
  and dark mode follows the site's existing tokens.

## 9. How to test in the preview

1. Serve the preview folder over HTTP (opening as `file://` breaks the
   store router):
   `cd ~/workspace/beads-n-charmss-redesign-exact-preview && python3 -m http.server 8000`
   then open `http://localhost:8000/beads-n-charmss-preview.html`.
2. Tap **Chat with us**. Try each quick reply.
3. Type in each language, for example:
   - `What is the price of Pearl Beaded Bracelet?`
   - `Pearl Beaded Bracelet کی قیمت کیا ہے؟`
   - `Delivery kitne din lagegi?`
   - `Show me something under PKR 1,000`
4. Switch language with the selector at the top of the chat.
5. Run **Customise an item** in Urdu and check the WhatsApp message starts
   with the English owner summary and keeps the original Urdu below.
6. Open **Owner translator**, paste `Your order is confirmed.` as your
   reply, translate to اردو, and copy it.
7. On a phone-sized screen, check the panel, the mic button (if shown),
   and that the WhatsApp float sits above the chat button without overlap.

Automated checks already run: **28/28 passed** (13 store-intent checks +
15 multilingual checks: Urdu greeting/price, Roman Urdu delivery, language
switching, Urdu/Roman custom requests producing English owner summaries
with originals preserved, owner-reply translation English→Urdu and
Urdu→English, honest free-text refusal, and config changes reflected in
output). All JavaScript passes `node --check`, including every script
block in the rebuilt preview. Not yet verified: a real-browser render and
voice input on a physical phone — please try those in the preview.

## 10. Go-live steps — done 21 Dec 2026 (kept as record)

Steps 3–5 below were completed 21 Dec 2026 (PR #4, live-checked).
Steps 1–2 and 6 remain outstanding; see `PROJECT-REFERENCE.md` §8.

1. **Confirm with your sister first:** product prices, stock, delivery
   charges and the real delivery timeline. Update
   `deliveryTimelineText` in `js/chatbot.js` with the confirmed timeline.
2. Delete the duplicate **Beaded Friendship Bracelet** row in Supabase
   (the storefront hides it, but the catalogue row is still duplicated).
3. Approve pushing the exact redesign **plus** the chatbot files
   (`js/chatbot.js`, `css/chatbot.css`, the two `index.html` lines, and
   `CHATBOT.md`) to a branch, review it, then merge to `main`.
4. Railway redeploys automatically on merge to `main`.
5. Live-check on desktop and mobile: homepage, Shop, a product page, the
   chat button, one question in each language, a custom request through
   to the WhatsApp link, and that the WhatsApp float does not overlap.
6. Only then announce the chatbot to customers.

## 11. Update — 21 Dec 2026: voice fix and minor live fixes

The chatbot went live with the exact redesign on 21 Dec 2026 (PR #4).
Voice input was then reported not working on a phone, and this patch
fixes it properly:

- **Mic is always visible.** Previously it was hidden unless the browser
  exposed speech recognition, and errors reset silently — on iPhone
  Safari it simply was not there.
- **Where supported** (Android Chrome, desktop Chrome): tapping the mic
  starts listening in the selected language (`ur-PK` for Urdu/Roman
  Urdu, `en-PK` for English, with a one-time fallback tag if the browser
  rejects the language), interim words appear in the message box as you
  speak, the mic pulses with a "Listening…" label, tapping again stops,
  and the final transcript is sent as your message.
- **Specific error messages** in the customer's language for permission
  denied, no speech heard, microphone unavailable, and network loss —
  never a silent dead button. Permission/audio errors also offer the
  WhatsApp voice-note alternative.
- **Where not supported** (notably iPhone Safari): tapping the mic
  explains this in the customer's language and offers two working
  alternatives — dictate with the phone keyboard's mic inside the
  message box, or send a WhatsApp voice note via a prefilled link.
  True in-chat voice transcription on iPhone needs a backend:
  `CHATBOT_CONFIG.transcriptionEndpoint` is the placeholder (empty by
  default). It must be your own server-side endpoint (e.g. a Supabase
  Edge Function) with the provider key stored on the server — never in
  website code. Expected shape: POST `{audio, language}` →
  `{transcript: "..."}`.
- A single-product price question now returns exactly that product
  ("Pearl Beaded Bracelet is PKR 850 and is in stock.") instead of
  extra near-matches. Category, budget and browse questions still show
  several pieces.
- Quick-reply chips wrap inside the panel instead of overflowing, and
  the proactive greeting bubble auto-dismisses after a few seconds, on
  scroll, or on open.

Automated checks for this patch: 26/26 passed, including stubbed
speech-recognition success (interim + final transcript submitted),
permission-denied message with WhatsApp alternative, and the
unsupported-browser explanation with WhatsApp voice-note link. Still to
verify on a real phone: Android Chrome voice, iPhone Safari fallback,
and Urdu recognition quality.


## Admin visibility + placeholder (21 Dec 2026)

The chatbot launcher/panel/nudge and the WhatsApp float are hidden while the admin view is open (`body.admin-view`, synced in `chatSyncAdminVisibility()` on navigation/DOM changes) and return on the storefront. Chat input placeholder is short and localized ("Ask a question…" / "اپنا سوال لکھیں…" / "Apna sawal likhein…") so it no longer wraps or clips in the one-line input.
