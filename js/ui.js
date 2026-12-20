// ============================================================
//  BEADS N CHARMS — UI Layer (redesign-exact, 1 Dec 2026)
//  Cart drawer, toast, search, nav, product cards.
//  Presentation is the 30 Nov preview verbatim: same markup, same
//  classes, same copy. Only the data is live (Supabase catalogue,
//  localStorage cart, DB-validated discount codes).
// ============================================================

// ── Toast (preview API) ───────────────────────────────────────
let _toastTimer;
function toast(msg, withBag) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = esc(msg) + (withBag ? ' <button type="button" id="toastBag">View Bag</button>' : '');
  t.classList.add('on');
  const b = document.getElementById('toastBag');
  if (b) b.addEventListener('click', () => { t.classList.remove('on'); openCart(); });
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('on'), 3400);
}

// ── Preview artwork ───────────────────────────────────────────
// Watercolour illustrations from the redesigned-store preview
// (js/artwork-a.js + js/artwork-b.js). A real image_url uploaded in
// Supabase always wins; artwork is the stand-in until real product
// photography exists. Bead-art SVG survives only as a last resort
// for products the preview never drew (e.g. a future admin addition).
function _normName(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const ARTWORK_BY_PRODUCT = {
  'pearl-beaded-bracelet': 'pearl-beaded-bracelet',
  'moon-star-charm-set': 'moon-star-charm-set',
  'permanent-gold-bracelet': 'permanent-gold-bracelet',
  'butterfly-keychain': 'butterfly-keychain',
  'crystal-drop-earrings': 'crystal-drop-earrings',
  'layered-chain-necklace': 'layered-chain-necklace',
  'strawberry-phone-charm': 'strawberry-phone-charm',
  'beaded-friendship-bracelet': 'beaded-friendship-bracelet'
};
const ARTWORK_BY_CATEGORY = {
  'bracelets': 'pearl-beaded-bracelet',
  'necklaces': 'layered-chain-necklace',
  'earrings': 'crystal-drop-earrings',
  'charms': 'moon-star-charm-set',
  'charms-phone': 'moon-star-charm-set',
  'keychains': 'butterfly-keychain',
  'permanent': 'permanent-gold-bracelet'
};
function artworkForProduct(p) {
  if (typeof ARTWORK === 'undefined') return null;
  const key = ARTWORK_BY_PRODUCT[_normName(p.name)];
  return (key && ARTWORK[key]) || ARTWORK[ARTWORK_BY_CATEGORY[p.category_id]] || null;
}
function artworkForCategory(catId) {
  if (typeof ARTWORK === 'undefined') return null;
  const key = ARTWORK_BY_CATEGORY[catId];
  return (key && ARTWORK[key]) || null;
}
function productArtHTML(p, label) {
  const alt = esc(label || p.name);
  if (p.image_url) {
    return `<img src="${p.image_url}" alt="${alt}" loading="lazy" onerror="artFallback(this,'${p.id}')">`;
  }
  const art = artworkForProduct(p);
  if (art) return `<img src="${art}" alt="${alt}" loading="lazy" onerror="artFallback(this,'${p.id}')">`;
  return beadArtSVG(p, label);
}
function beadThumbHTML(p) {
  if (p.image_url) return `<img src="${p.image_url}" alt="" loading="lazy" onerror="artFallback(this,'${p.id}')">`;
  const art = artworkForProduct(p);
  if (art) return `<img src="${art}" alt="" loading="lazy" onerror="artFallback(this,'${p.id}')">`;
  return beadArtSVG(p);
}
function categoryArtHTML(c, rep) {
  const art = artworkForCategory(c.id) || (rep && artworkForProduct(rep));
  if (art) return `<img src="${art}" alt="Illustration for the ${esc(c.name)} category" loading="lazy" />`;
  return rep ? beadArtSVG(rep, c.name) : '';
}
// Step down the fallback chain when an <img> fails to load.
function artFallback(el, id) {
  const p = DB.getProd(id);
  if (!p || !el || !el.parentNode) return;
  const art = artworkForProduct(p);
  if (el.src && art && !el.src.startsWith('data:image')) {
    el.src = art; return;
  }
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:100%;height:100%';
  wrap.innerHTML = beadArtSVG(p);
  el.parentNode.replaceChild(wrap, el);
}

// ── Bead art (last-resort fallback only — see above) ──────────
const BEAD_PALETTES = {
  bracelets:   ['#e9ddf7', '#c9a7e8', '#7440b8', '#f2b04e'],
  necklaces:   ['#fdf0da', '#e8c97a', '#b96f00', '#7440b8'],
  earrings:    ['#fbe7ef', '#f276a4', '#c2275e', '#7440b8'],
  'charms-phone': ['#e2f4ec', '#5fd3ae', '#177a5c', '#f276a4'],
  keychains:   ['#ffe9e2', '#ff6b4a', '#f2b04e', '#c2275e'],
  permanent:   ['#fdf0da', '#e8c97a', '#b96f00', '#f7e7b0'],
  charms:      ['#e9ddf7', '#b794e6', '#7440b8', '#f276a4']
};
function beadPalette(p) { return BEAD_PALETTES[p.category_id] || BEAD_PALETTES.charms; }
function beadCharmKind(p) {
  const hay = ((p.name || '') + ' ' + (p.tags || []).join(' ')).toLowerCase();
  if (hay.includes('moon')) return 'moon';
  if (hay.includes('star')) return 'star';
  if (hay.includes('butterfly')) return 'butterfly';
  if (hay.includes('strawberry')) return 'strawberry';
  if (hay.includes('crystal') || hay.includes('drop')) return 'crystal';
  if (hay.includes('pearl')) return 'pearl';
  if (hay.includes('chain') || hay.includes('layered')) return 'chain';
  if (hay.includes('friendship') || hay.includes('heart')) return 'heart';
  if (hay.includes('permanent') || hay.includes('gold')) return 'ring';
  return 'beads';
}
function beadCharmSVG(kind, c1, c2) {
  switch (kind) {
    case 'moon': return `<path d="M200 118a52 52 0 1 0 34 90 42 42 0 1 1-34-90z" fill="${c2}"/><circle cx="176" cy="150" r="5" fill="#fff" opacity=".8"/><circle cx="196" cy="132" r="3.5" fill="#fff" opacity=".7"/>`;
    case 'star': return `<path d="M200 112l14 30 33 4-24 23 6 33-29-16-29 16 6-33-24-23 33-4z" fill="${c2}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
    case 'butterfly': return `<g fill="${c2}"><ellipse cx="172" cy="150" rx="26" ry="38" transform="rotate(-24 172 150)"/><ellipse cx="228" cy="150" rx="26" ry="38" transform="rotate(24 228 150)"/><ellipse cx="178" cy="196" rx="18" ry="24" transform="rotate(-18 178 196)"/><ellipse cx="222" cy="196" rx="18" ry="24" transform="rotate(18 222 196)"/></g><rect x="195" y="132" width="10" height="66" rx="5" fill="${c1}"/><circle cx="200" cy="126" r="8" fill="${c1}"/>`;
    case 'strawberry': return `<path d="M200 226c-42-30-58-58-44-84 8-15 26-18 38-8 4-12 20-16 30-6 12-8 28 0 34 14 10 26-10 56-58 84z" fill="${c2}"/><path d="M200 138c-4-14-16-22-30-20 8 10 16 16 30 20z" fill="#177a5c"/><circle cx="182" cy="176" r="3" fill="#fff"/><circle cx="200" cy="190" r="3" fill="#fff"/><circle cx="216" cy="172" r="3" fill="#fff"/><circle cx="192" cy="204" r="3" fill="#fff"/>`;
    case 'crystal': return `<path d="M200 104l44 52-44 74-44-74z" fill="${c2}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M200 104l22 52-22 74z" fill="#fff" opacity=".35"/><path d="M156 156h88" stroke="#fff" stroke-width="2" opacity=".7"/>`;
    case 'pearl': return `<g><circle cx="168" cy="168" r="30" fill="#fff" stroke="${c2}" stroke-width="3"/><circle cx="216" cy="150" r="38" fill="#fff" stroke="${c2}" stroke-width="3"/><circle cx="196" cy="206" r="26" fill="#fff" stroke="${c2}" stroke-width="3"/><circle cx="158" cy="156" r="6" fill="${c2}" opacity=".5"/><circle cx="204" cy="136" r="7" fill="${c2}" opacity=".5"/></g>`;
    case 'chain': return `<g fill="none" stroke="${c2}" stroke-width="7"><circle cx="168" cy="160" r="26"/><circle cx="200" cy="186" r="26"/><circle cx="232" cy="160" r="26"/><circle cx="200" cy="134" r="26"/></g><circle cx="200" cy="160" r="10" fill="${c1}"/>`;
    case 'heart': return `<path d="M200 214c-38-26-58-48-58-72 0-18 14-30 30-30 12 0 22 6 28 16 6-10 16-16 28-16 16 0 30 12 30 30 0 24-20 46-58 72z" fill="${c2}"/>`;
    case 'ring': return `<circle cx="200" cy="168" r="46" fill="none" stroke="${c2}" stroke-width="12"/><circle cx="200" cy="118" r="12" fill="${c1}"/><circle cx="200" cy="118" r="5" fill="#fff"/>`;
    default: return `<circle cx="200" cy="168" r="34" fill="${c2}"/><circle cx="200" cy="168" r="34" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><circle cx="188" cy="156" r="8" fill="#fff" opacity=".8"/>`;
  }
}
function beadArtSVG(p, label) {
  const pal = beadPalette(p);
  const kind = beadCharmKind(p);
  const beads = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 52 + t * 296;
    const y = 268 - Math.sin(t * Math.PI) * 46;
    const r = 13 + (i % 3) * 2;
    const fill = [pal[1], pal[2], pal[3]][i % 3];
    beads.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}"/><circle cx="${(x - 4).toFixed(1)}" cy="${(y - 5).toFixed(1)}" r="4" fill="#fff" opacity=".55"/>`);
  }
  const gid = 'bg' + String(p.id).replace(/[^a-zA-Z0-9]/g, '');
  return `<svg viewBox="0 0 400 400" role="img" aria-label="${esc(label || p.name)}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pal[0]}"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
    <rect width="400" height="400" fill="url(#${gid})"/>
    <circle cx="200" cy="168" r="86" fill="#fff" opacity=".55"/>
    <circle cx="200" cy="168" r="86" fill="none" stroke="${pal[1]}" stroke-width="2" opacity=".5"/>
    ${beadCharmSVG(kind, pal[2], pal[1])}
    <path d="M52 268 Q200 190 348 268" fill="none" stroke="${pal[2]}" stroke-width="3" opacity=".55"/>
    ${beads.join('')}
  </svg>`;
}

// ── Cart ──────────────────────────────────────────────────────
// Discount state lives here so the bag drawer and checkout share it.
let _discountData = null;   // { code, amount, type } | null
let _promoMsg = '', _promoOk = false;

function cartTotals() {
  const sub = Cart.total();
  let discount = 0, delivery = 0;
  if (_discountData) {
    if (_discountData.type === 'free_delivery') delivery = 0;
    else discount = _discountData.amount || 0;
  }
  const afterDisc = sub - discount;
  if (Cart.count() > 0) {
    delivery = (_discountData && _discountData.type === 'free_delivery') ? 0 : (afterDisc >= CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : CONFIG.DELIVERY_FEE);
  }
  return { sub, discount, delivery, total: Math.max(0, afterDisc + delivery), afterDisc };
}

// Validate a code against the live discount_codes table and apply it.
async function applyPromoCode(code) {
  const v = String(code || '').trim().toUpperCase();
  if (!v) { _discountData = null; _promoMsg = ''; _promoOk = false; return { valid: false }; }
  const result = await DB.validateDiscount(v, Cart.total());
  if (!result.valid) { _discountData = null; _promoMsg = result.msg; _promoOk = false; return result; }
  // FREESHIP means free delivery, not a price cut: store amount 0 so the
  // total is never reduced twice (once by discount, once by free delivery).
  _discountData = { code: v, amount: result.type === 'free_delivery' ? 0 : result.discount, type: result.type };
  _promoMsg = result.msg;
  _promoOk = true;
  return result;
}

function addToCart(id, variant = null) {
  const p = DB.getProd(id);
  if (!p || !p.in_stock) return;
  if (p.stock_qty <= 0) { toast('Sorry, this item is out of stock'); return; }
  Cart.add(id, variant);
  toast(p.name + ' added to your bag', true);
  openCart();
}

function refreshCartUI() {
  const count = Cart.count();
  const badge = document.getElementById('cartCount');
  if (badge) { badge.textContent = count; badge.hidden = count <= 0; }
  renderCartDrawer();
}

// Preview cart drawer markup, live data.
function renderCartDrawer() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!body) return;
  const n = Cart.count();
  const t = cartTotals();
  const cc = document.getElementById('cartHeadCount');
  if (cc) cc.textContent = n ? '(' + n + (n === 1 ? ' item' : ' items') + ')' : '';
  if (n === 0) {
    body.innerHTML = '<div class="cart-empty"><b>Your bag is empty</b>Beautiful things are waiting. Start with the featured pieces.<div style="margin-top:18px"><a class="btn btn-primary btn-sm" href="#" onclick="closeDrawers();navigate(\'shop\');return false">Browse the collection</a></div></div>';
    if (foot) foot.innerHTML = '';
    return;
  }
  const remaining = Math.max(0, CONFIG.FREE_DELIVERY_THRESHOLD - t.afterDisc);
  const pct = Math.min(100, Math.round(t.afterDisc / CONFIG.FREE_DELIVERY_THRESHOLD * 100));
  const items = Cart.get().map(item => {
    const p = DB.getProd(item.id);
    if (!p) return '';
    const sp = Cart.salePrice(p);
    return '<div class="cart-item">' +
      beadThumbHTML(p) +
      '<div><div class="n">' + esc(p.name) + '</div><div class="u">' + formatPKR(sp) + ' each</div>' +
      '<div class="row"><span class="qty sm"><button type="button" onclick="Cart.setQty(\'' + item.key + '\',' + (item.qty - 1) + ')" aria-label="Decrease quantity of ' + esc(p.name) + '">−</button><output>' + item.qty + '</output><button type="button" onclick="Cart.setQty(\'' + item.key + '\',' + (item.qty + 1) + ')" aria-label="Increase quantity of ' + esc(p.name) + '">+</button></span>' +
      '<button class="rm" type="button" onclick="Cart.remove(\'' + item.key + '\')">Remove</button></div></div>' +
      '<div class="line-total">' + formatPKR(sp * item.qty) + '</div></div>';
  }).join('');
  body.innerHTML =
    '<div class="ship-progress" aria-live="polite"><p>' +
      (remaining > 0 ? 'You are <b>' + formatPKR(remaining) + '</b> away from <b>free delivery</b>' : '<b>Free delivery unlocked</b> — nice one.') +
      '</p><div class="bar"><div class="fill" style="width:' + pct + '%"></div></div></div>' +
    items +
    '<div class="promo"><label class="sr-only" for="promoInput">Discount code</label>' +
    '<input id="promoInput" placeholder="Discount code — try WELCOME10" value="' + (_discountData ? _discountData.code : '') + '" autocomplete="off" />' +
    '<button class="btn btn-ghost btn-sm" type="button" id="promoBtn" style="min-height:44px">Apply</button></div>' +
    '<p class="promo-msg ' + (_promoMsg ? (_promoOk ? 'ok' : 'err') : '') + '" id="promoMsg" aria-live="polite">' + esc(_promoMsg) + '</p>';
  if (foot) foot.innerHTML =
    '<div class="totals">' +
      '<div class="r"><span>Subtotal</span><span>' + formatPKR(t.sub) + '</span></div>' +
      (t.discount ? '<div class="r"><span>Discount (' + _discountData.code + ')</span><span>− ' + formatPKR(t.discount) + '</span></div>' : '') +
      '<div class="r"><span>Delivery</span>' + (t.delivery === 0 ? '<span class="free">FREE</span>' : '<span>' + formatPKR(t.delivery) + '</span>') + '</div>' +
      '<div class="r grand"><span>Total</span><span>' + formatPKR(t.total) + '</span></div>' +
    '</div>' +
    '<a class="btn btn-berry" href="#" onclick="closeDrawers();navigate(\'checkout\');return false" style="width:100%;margin-top:14px">Checkout — ' + formatPKR(t.total) + '</a>' +
    '<p style="font-size:13px;color:var(--ink-soft);text-align:center;margin:10px 0 0">Cash on Delivery · EasyPaisa · JazzCash</p>';
  const pb = document.getElementById('promoBtn');
  if (pb) pb.addEventListener('click', async () => { await applyPromoCode(document.getElementById('promoInput').value); renderCartDrawer(); });
  const pi = document.getElementById('promoInput');
  if (pi) pi.addEventListener('keydown', async e => { if (e.key === 'Enter') { e.preventDefault(); await applyPromoCode(pi.value); renderCartDrawer(); } });
}

// ── Drawers (preview API) ─────────────────────────────────────
let _lastFocus = null;
function openDrawer(which) {
  _lastFocus = document.activeElement;
  document.getElementById('scrim')?.classList.add('on');
  const d = which === 'cart' ? document.getElementById('cartDrawer') : document.getElementById('navDrawer');
  if (!d) return;
  d.hidden = false;
  requestAnimationFrame(() => d.classList.add('on'));
  const c = d.querySelector('[data-close]');
  if (c) c.focus();
}
function closeDrawers() {
  document.getElementById('scrim')?.classList.remove('on');
  [document.getElementById('cartDrawer'), document.getElementById('navDrawer')].forEach(d => {
    if (!d) return;
    d.classList.remove('on');
    setTimeout(() => { d.hidden = true; }, 260);
  });
  if (_lastFocus && _lastFocus.focus) _lastFocus.focus();
}
function openCart() { renderCartDrawer(); openDrawer('cart'); }
function closeCart() { closeDrawers(); }
function toggleNavDrawer(open) {
  if (open === undefined) open = document.getElementById('navDrawer')?.hidden !== false;
  if (open) { renderNavDrawer(); openDrawer('nav'); } else closeDrawers();
}

// Mobile nav drawer content, live counts (preview structure).
function renderNavDrawer() {
  const el = document.getElementById('navDrawerBody');
  if (!el) return;
  const all = uniqueProds(DB.getProds());
  const cats = DB.getCats();
  const saleProds = all.filter(p => p.on_sale);
  const maxOff = saleProds.length ? Math.max(...saleProds.map(p => p.sale_percent)) : 0;
  const link = (page, data, label, cnt) =>
    `<a href="#" onclick="closeDrawers();navigate('${page}'${data !== null ? `,'${data}'` : ''});return false">${label}${cnt !== undefined ? ` <span class="cnt">${cnt}</span>` : ''}</a>`;
  el.innerHTML = '<nav class="mobile-nav" aria-label="Mobile">' +
    link('shop', null, 'Shop All', all.length + (all.length === 1 ? ' piece' : ' pieces')) +
    cats.map(c => {
      const n = all.filter(p => p.category_id === c.id).length;
      return n ? link('shop', c.id, esc(c.name), String(n)) : '';
    }).join('') +
    (saleProds.length ? link('shop', 'sale', 'Sale', 'up to ' + maxOff + '% off') : '') +
    link('about', null, 'Our Story') +
    link('contact', null, 'Contact') +
    link('track', null, 'Track Order') +
    link('faq', null, 'FAQ') +
    '</nav>' +
    '<p style="color:var(--ink-soft);font-size:14px;margin-top:20px">Cash on Delivery, EasyPaisa &amp; JazzCash accepted. Orders confirmed on WhatsApp.</p>';
}

// ── Search (preview overlay) ──────────────────────────────────
function openSearch() {
  _lastFocus = document.activeElement;
  document.getElementById('searchPop')?.classList.add('on');
  renderSearch('');
  const inp = document.getElementById('searchInput');
  if (inp) { inp.value = ''; inp.focus(); }
}
function closeSearch() {
  document.getElementById('searchPop')?.classList.remove('on');
  if (_lastFocus && _lastFocus.focus) _lastFocus.focus();
}
function renderSearch(q) {
  const wrap = document.getElementById('searchResults');
  if (!wrap) return;
  let list = uniqueProds(DB.getProds());
  if (q) {
    const s = q.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(s) ||
      (p.tags || []).join(' ').toLowerCase().includes(s) ||
      catName(p.category_id).toLowerCase().includes(s));
  }
  wrap.innerHTML =
    (q && !list.length ? '<p style="color:var(--ink-soft)">No pieces match “' + esc(q) + '”. Try “pearl”, “charm” or “gold”.</p>' : '') +
    list.map(p =>
      '<a href="#" onclick="closeSearch();navigate(\'product\',\'' + p.id + '\');return false">' +
      beadThumbHTML(p) +
      '<span><span class="n">' + esc(p.name) + '</span><br><span style="font-size:13px;color:var(--ink-soft)">' + esc(catName(p.category_id)) + '</span></span>' +
      '<span class="p">' + formatPKR(salePrice(p)) + '</span></a>'
    ).join('');
}
function handleSearch(q) { renderSearch(q); }

// ── Product card (preview markup, live data) ──────────────────
function productCardHTML(p) {
  const sp = salePrice(p);
  const priceHTML = p.on_sale
    ? `<span class="now">${formatPKR(sp)}</span><span class="was">${formatPKR(p.price)}</span>`
    : `<span class="now">${formatPKR(p.price)}</span>`;
  return `<article class="card">
    <a class="ph" href="#" onclick="navigate('product','${p.id}');return false" aria-label="${esc(p.name)}">
      ${productArtHTML(p)}
      ${p.on_sale ? `<span class="badge sale">−${p.sale_percent}%</span>` : ''}
      ${p.featured ? '<span class="badge feat">Featured</span>' : ''}
      ${!p.in_stock ? '<span class="badge oos">Sold Out</span>' : ''}
    </a>
    <div class="body">
      <span class="cat">${esc(catName(p.category_id))}</span>
      <a class="name" href="#" onclick="navigate('product','${p.id}');return false" style="color:inherit;text-decoration:none">${esc(p.name)}</a>
      <div class="price">${priceHTML}</div>
      <button class="add" type="button" onclick="event.stopPropagation();handleAddToCart('${p.id}')" ${!p.in_stock ? 'disabled' : ''} aria-label="Add ${esc(p.name)} to bag">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg> ${p.in_stock ? 'Add to Bag' : 'Out of Stock'}
      </button>
    </div>
  </article>`;
}

// If product has variants, open detail page instead of adding directly
function handleAddToCart(id) {
  const p = DB.getProd(id);
  if (!p) return;
  if (p.has_variants && p.variants?.length) {
    renderPage('product', id); // go to page to pick variant
  } else {
    addToCart(id);
  }
}

// ── Header (preview markup — drawers live in index.html shell) ──
function navHTML(active = '') {
  return `
  <div class="announce" role="region" aria-label="Delivery information">Handmade Jewellery Pakistan · <b>Free delivery above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}</b> · ${formatPKR(CONFIG.DELIVERY_FEE)} delivery nationwide</div>
  <header class="site">
    <div class="wrap header-in">
      <button class="icon-btn burger" id="burgerBtn" onclick="toggleNavDrawer(true)" aria-label="Open menu" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </button>
      <a class="wordmark" href="#" onclick="navigate('home');return false" aria-label="Beads N Charmss — home">Beads <span class="amp">N</span> Charmss<small>Handmade · Pakistan</small></a>
      <nav class="main" aria-label="Primary">
        <a href="#" onclick="navigate('shop');return false">Shop All</a>
        <a href="#" onclick="navigate('shop','bracelets');return false">Bracelets</a>
        <a href="#" onclick="navigate('shop','necklaces');return false">Necklaces</a>
        <a href="#" onclick="navigate('shop','charms-phone');return false">Phone Charms</a>
        <a href="#" onclick="navigate('shop','permanent');return false">Permanent</a>
        <a href="#" onclick="navigate('shop','sale');return false" class="sale-link">Sale</a>
        <a href="#" onclick="navigate('about');return false">Our Story</a>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" id="searchBtn" onclick="openSearch()" aria-label="Search products">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
        </button>
        <button class="icon-btn" id="cartBtn" onclick="openCart()" aria-label="Open shopping bag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h15l-1.5 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4.5 4H2"/><circle cx="9" cy="21" r="1.4"/><circle cx="17" cy="21" r="1.4"/></svg>
          <span class="cart-count" id="cartCount" hidden>0</span>
        </button>
      </div>
    </div>
  </header>`;
}

// ── Footer (preview structure; links point at the real live pages) ──
function footerHTML() {
  const cats = DB.getCats();
  const shopLinks = cats.map(c => `<li><a href="#" onclick="navigate('shop','${c.id}');return false">${esc(c.name)}</a></li>`).join('');
  return `<footer class="site">
    <div class="wrap">
      <div class="foot-in">
        <div>
          <a class="wordmark" href="#" onclick="navigate('home');return false">Beads <span class="amp">N</span> Charmss<small>Handmade · Pakistan</small></a>
          <p style="margin-top:16px">Pinterest-inspired handmade jewellery — beaded bracelets, phone charms &amp; permanent jewellery, delivered across Pakistan with Cash on Delivery.</p>
          <p>Free delivery above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)} · ${formatPKR(CONFIG.DELIVERY_FEE)} nationwide delivery</p>
          <div class="socials" style="margin-top:16px">
            <a class="social-btn" href="${igLink()}" target="_blank" rel="noopener" aria-label="Beads N Charmss on Instagram" title="Instagram">${brandIcon('instagram')}</a>
            <a class="social-btn wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp">${brandIcon('whatsapp')}</a>
          </div>
        </div>
        <nav aria-label="Shop">
          <h3>Shop</h3>
          <ul>
            <li><a href="#" onclick="navigate('shop');return false">Shop All</a></li>
            ${shopLinks}
            <li><a href="#" onclick="navigate('shop','sale');return false">Sale</a></li>
          </ul>
        </nav>
        <nav aria-label="Help">
          <h3>Help</h3>
          <ul>
            <li><a href="#" onclick="navigate('about');return false">Our Story</a></li>
            <li><a href="#" onclick="navigate('faq');return false">FAQ</a></li>
            <li><a href="#" onclick="navigate('track');return false">Track Order</a></li>
            <li><a href="#" onclick="navigate('shipping');return false">Shipping</a></li>
            <li><a href="#" onclick="navigate('returns');return false">Returns Policy</a></li>
          </ul>
        </nav>
        <nav aria-label="Good to know">
          <h3>Good to know</h3>
          <ul>
            <li><a href="#" onclick="navigate('checkout');return false">Cash on Delivery</a></li>
            <li><a href="#" onclick="navigate('checkout');return false">EasyPaisa &amp; JazzCash</a></li>
            <li><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp the studio ↗</a></li>
            <li><a href="#" onclick="navigate('contact');return false">Contact Us</a></li>
            <li><a href="#" onclick="navigate('admin');return false" style="opacity:.55;font-size:12px">Admin ↗</a></li>
          </ul>
        </nav>
      </div>
      <div class="foot-base">
        <span>© 2026 Beads N Charmss — Handmade in Pakistan</span>
        <span>Product artwork is watercolour illustration created for the redesign — prices, codes and delivery terms match the live store. Real product photography will replace it.</span>
      </div>
    </div>
  </footer>`;
}

// ── Modal helpers ─────────────────────────────────────────────
function openModal(id)  { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

// ── Star rating renderer ──────────────────────────────────────
function starsHTML(rating, max = 5) {
  return Array.from({ length: max }, (_, i) =>
    `<span style="color:${i < rating ? '#f0ad4e' : '#ddd'};font-size:14px">★</span>`
  ).join('');
}

// ── Brand icons ───────────────────────────────────────────────
// Inline SVG so they render instantly, inherit currentColor, and stay sharp
// at any size. The CSP blocks external assets, so these cannot be CDN images.
const BRAND_ICONS = {
  instagram: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488'
};

function brandIcon(name, size = 18) {
  const d = BRAND_ICONS[name];
  if (!d) return '';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
}

function waLink() { return 'https://wa.me/' + CONFIG.WHATSAPP_NUMBER; }
function igLink() { return 'https://instagram.com/beads_ncharmss'; }

// Floating WhatsApp button — the primary way customers reach a COD store here.
function waFloatHTML() {
  return `<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
    ${brandIcon('whatsapp', 26)}
  </a>`;
}

// ── Static shell bindings (drawers/search live in index.html, so bind once) ──
(function bindShell() {
  const si = document.getElementById('searchInput');
  if (si) si.addEventListener('input', e => renderSearch(e.target.value.trim()));
  document.getElementById('searchClose')?.addEventListener('click', closeSearch);
  document.getElementById('searchPop')?.addEventListener('click', e => { if (e.target.closest('a')) closeSearch(); });
  document.getElementById('scrim')?.addEventListener('click', closeDrawers);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDrawers(); closeSearch(); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
  });
})();
