// ============================================================
//  BEADS N CHARMS — UI Layer
//  Cart drawer, toast, search, nav, product cards
// ============================================================

// ── Toast ─────────────────────────────────────────────────────
let _toastTimer;
function toast(msg, type = 'dark') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'toast show toast-' + type;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── Bead art (redesign-v2) ──────────────────────────────────────
// Art-directed product imagery for a catalogue with no photography.
// Deterministic SVG per product — a strand of beads in the category
// palette with a charm drawn from the product name/tags. No emoji,
// no invented photos. If a real image_url exists it wins.
const BEAD_PALETTES = {
  bracelets:   ['#e9ddf7', '#c9a7e8', '#7440b8', '#f2b04e'],
  necklaces:   ['#fdf0da', '#e8c97a', '#b96f00', '#7440b8'],
  earrings:    ['#fbe7ef', '#f276a4', '#c2275e', '#7440b8'],
  'charms-phone': ['#e2f4ec', '#5fd3ae', '#177a5c', '#f276a4'],
  keychains:   ['#ffe9e2', '#ff6b4a', '#f2b04e', '#c2275e'],
  permanent:   ['#fdf0da', '#e8c97a', '#b96f00', '#f7e7b0'],
  charms:      ['#e9ddf7', '#b794e6', '#7440b8', '#f276a4']
};
function beadPalette(p) {
  return BEAD_PALETTES[p.category_id] || BEAD_PALETTES.charms;
}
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
// Strand of beads along a gentle curve, charm in the middle.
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
// Product visual: real photo wins, otherwise bead art (never emoji).
function artFallback(el, id) {
  const p = DB.getProd(id);
  if (!p || !el || !el.parentNode) return;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:100%;height:100%';
  wrap.innerHTML = beadArtSVG(p);
  el.parentNode.replaceChild(wrap, el);
}
function productArtHTML(p, label) {
  if (p.image_url) {
    return `<img src="${p.image_url}" alt="${esc(label || p.name)}" style="width:100%;height:100%;object-fit:cover" onerror="artFallback(this,'${p.id}')">`;
  }
  return beadArtSVG(p, label);
}
function beadThumbHTML(p, size) {
  if (p.image_url) return `<img src="${p.image_url}" style="width:100%;height:100%;object-fit:cover;border-radius:10px" alt="">`;
  return `<span style="display:block;width:100%;height:100%;border-radius:10px;overflow:hidden">${beadArtSVG(p)}</span>`;
}

// ── Cart UI ───────────────────────────────────────────────────
function addToCart(id, variant = null) {
  const p = DB.getProd(id);
  if (!p || !p.in_stock) return;
  if (p.stock_qty <= 0) { toast('Sorry, this item is out of stock', 'err'); return; }
  Cart.add(id, variant);
  toast(p.name + ' added to your bag');
  openCart();
}

function refreshCartUI() {
  const count = Cart.count();
  // Header badge is #cartCount in navHTML (v2). The legacy #cartPip no longer
  // exists, so updating only it left the badge stuck at hidden "0" while the
  // drawer showed the real cart. Update both, and toggle [hidden] explicitly
  // (CSS .cart-count[hidden]{display:none} guards the inline-flex display).
  const badge = document.getElementById('cartCount');
  if (badge) { badge.textContent = count; badge.hidden = count <= 0; }
  const pip = document.getElementById('cartPip');
  if (pip) { pip.textContent = count; pip.className = 'cart-pip' + (count > 0 ? ' show' : ''); }
  renderCartDrawer();
}

function renderCartDrawer() {
  const body = document.getElementById('cartBody');
  const ftr  = document.getElementById('cartFtr');
  if (!body) return;

  const items = Cart.get();
  if (!items.length) {
    body.innerHTML = `<div class="cart-empty-state">
      <div style="margin-bottom:12px;color:var(--grape-ink)"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h15l-1.5 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4.5 4H2"/><circle cx="9" cy="21" r="1.4"/><circle cx="17" cy="21" r="1.4"/></svg></div>
      <p style="color:var(--lt);margin-bottom:20px">Your cart is empty</p>
      <button class="btn-fill btn-sm" onclick="closeCart();navigate('shop')" style="border-radius:50px">Browse Shop</button>
    </div>`;
    if (ftr) ftr.innerHTML = '';
    return;
  }

  body.innerHTML = items.map(item => {
    const p = DB.getProd(item.id);
    if (!p) return '';
    const sp = Cart.salePrice(p);
    const img = p.image_url ? `<img src="${p.image_url}" style="width:100%;height:100%;object-fit:cover;border-radius:12px" onerror="artFallback(this,'${p.id}')">` : '';
    return `<div class="cart-item">
      <div class="ci-thumb" style="background:${p.color};overflow:hidden">
        ${img || beadArtSVG(p)}
      </div>
      <div class="ci-info">
        <div class="ci-name">${esc(p.name)}</div>
        ${item.variant ? `<div style="font-size:11px;color:var(--lt);margin-bottom:4px">${esc(item.variant)}</div>` : ''}
        <div class="ci-price">${formatPKR(sp)}</div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="Cart.setQty('${item.key}',${item.qty - 1})">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="Cart.setQty('${item.key}',${item.qty + 1})">+</button>
        </div>
      </div>
      <span class="ci-del" onclick="Cart.remove('${item.key}')">✕</span>
    </div>`;
  }).join('');

  const sub = Cart.total();
  const del = sub >= CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : CONFIG.DELIVERY_FEE;
  const remaining = Math.max(0, CONFIG.FREE_DELIVERY_THRESHOLD - sub);
  const fdPct = Math.min(100, Math.round(sub / CONFIG.FREE_DELIVERY_THRESHOLD * 100));
  const fdHTML = `<div style="margin-bottom:14px"><div class="fd-text">${remaining > 0 ? `You're <strong>${formatPKR(remaining)}</strong> away from FREE delivery` : 'You unlocked FREE delivery ✓'}</div><div class="fd-progress"><span style="width:${fdPct}%"></span></div></div>`;
  if (ftr) ftr.innerHTML = `
    ${fdHTML}
    <div class="cart-total-row"><span>Subtotal</span><span>${formatPKR(sub)}</span></div>
    <div class="cart-total-row"><span>Delivery</span><span>${del === 0 ? '<span style="color:var(--green);font-weight:600">FREE</span>' : formatPKR(del)}</span></div>
    <div class="cart-grand"><span>Total</span><span>${formatPKR(sub + del)}</span></div>
    <p class="cart-note">PKR ${CONFIG.DELIVERY_FEE} delivery · Free above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}</p>
    <button class="btn-block btn-block-fill" onclick="closeCart();navigate('checkout')">Checkout →</button>
    <button class="btn-block btn-block-out" onclick="closeCart();navigate('shop')">Continue Shopping</button>`;
}

function openCart()  { document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('cartOverlay')?.classList.add('open'); }
function closeCart() { document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('cartOverlay')?.classList.remove('open'); }

// ── Search ────────────────────────────────────────────────────
function openSearch()  { document.getElementById('searchOver')?.classList.add('open'); setTimeout(() => document.getElementById('searchInput')?.focus(), 50); }
function closeSearch() { document.getElementById('searchOver')?.classList.remove('open'); }

function handleSearch(q) {
  const wrap = document.getElementById('searchResultsWrap');
  if (!wrap) return;
  if (!q.trim()) { wrap.innerHTML = ''; return; }
  const results = uniqueProds(DB.getProds()).filter(p => {
    const lq = q.toLowerCase();
    return p.name.toLowerCase().includes(lq) || (p.tags||[]).some(t => t.includes(lq)) || catName(p.category_id).toLowerCase().includes(lq);
  }).slice(0, 7);

  if (!results.length) { wrap.innerHTML = '<div class="search-results-wrap"><div class="search-empty">No results for "' + esc(q) + '"</div></div>'; return; }
  wrap.innerHTML = '<div class="search-results-wrap">' + results.map(p => {
    const img = p.image_url ? `<img src="${p.image_url}" style="width:100%;height:100%;object-fit:cover;border-radius:10px" onerror="artFallback(this,'${p.id}')">` : beadArtSVG(p);
    return `<div class="sr-item" onclick="closeSearch();navigate('product','${p.id}')">
      <div class="sr-thumb" style="background:${p.color}">${img}</div>
      <div>
        <div class="sr-name">${esc(p.name)}</div>
        <div class="sr-price">${formatPKR(salePrice(p))}${p.on_sale ? ` <span style="color:var(--sale);font-size:11px">-${p.sale_percent}%</span>` : ''}</div>
      </div>
      ${p.stock_qty <= CONFIG.LOW_STOCK_THRESHOLD && p.stock_qty > 0 ? '<span style="font-size:10px;color:var(--sale);font-weight:700">Only ' + p.stock_qty + ' left!</span>' : ''}
    </div>`;
  }).join('') + '</div>';
}

// ── Product card HTML ─────────────────────────────────────────
function productCardHTML(p) {
  const sp = salePrice(p);
  const priceHTML = p.on_sale
    ? `<span class="now">${formatPKR(sp)}</span><span class="was">${formatPKR(p.price)}</span>`
    : `<span class="now">${formatPKR(p.price)}</span>`;
  const stockBadge = !p.in_stock ? '<span class="badge oos">Sold Out</span>'
    : p.stock_qty <= CONFIG.LOW_STOCK_THRESHOLD && p.stock_qty > 0 ? `<span class="badge low">Only ${p.stock_qty} left</span>` : '';
  const stockLine = !p.in_stock ? '<div class="pc-stock" style="color:var(--berry)">Out of stock</div>'
    : p.stock_qty <= CONFIG.LOW_STOCK_THRESHOLD && p.stock_qty > 0 ? `<div class="pc-stock" style="color:var(--berry)">Only ${p.stock_qty} left</div>`
    : '<div class="pc-stock" style="color:var(--mint)">In stock</div>';
  return `<article class="card" role="article" aria-label="${esc(p.name)}">
    <a class="ph" href="#" onclick="navigate('product','${p.id}');return false" aria-label="${esc(p.name)}">
      ${productArtHTML(p)}
      ${p.on_sale ? `<span class="badge sale">−${p.sale_percent}%</span>` : ''}
      ${p.featured ? '<span class="badge feat">Featured</span>' : ''}
      ${stockBadge}
    </a>
    <div class="body">
      <span class="cat">${catName(p.category_id)}</span>
      <a class="name" href="#" onclick="navigate('product','${p.id}');return false" style="color:inherit;text-decoration:none">${esc(p.name)}</a>
      <div class="price">${priceHTML}</div>
      ${stockLine}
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

// ── Nav HTML ──────────────────────────────────────────────────
function navHTML(active = '') {
  const cats = DB.getCats();
  const catLink = (id, label) => `<a href="#" onclick="navigate('shop','${id}');return false" class="${active === id ? 'active' : ''}">${label}</a>`;
  return `
  <div class="announce" id="announceBar">
    Handmade Jewellery Pakistan · <b>Free delivery above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}</b> · ${formatPKR(CONFIG.DELIVERY_FEE)} delivery nationwide
  </div>
  <header class="site">
    <div class="wrap header-in">
      <button class="icon-btn burger" id="burgerBtn" onclick="toggleNavDrawer(true)" aria-label="Open menu" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </button>
      <a class="wordmark" href="#" onclick="navigate('home');return false" aria-label="Beads N Charmss — home">Beads <span class="amp">N</span> Charmss<small>Handmade · Pakistan</small></a>
      <nav class="main" aria-label="Primary">
        <a href="#" onclick="navigate('shop');return false">Shop All</a>
        ${catLink('bracelets', 'Bracelets')}
        ${catLink('necklaces', 'Necklaces')}
        ${catLink('charms-phone', 'Phone Charms')}
        ${catLink('permanent', 'Permanent')}
        <a href="#" onclick="navigate('shop','sale');return false" class="sale-link">Sale</a>
        <a href="#" onclick="navigate('about');return false">Our Story</a>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" onclick="openSearch()" aria-label="Search products">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
        </button>
        <button class="icon-btn" onclick="openCart()" aria-label="Open shopping bag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h15l-1.5 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4.5 4H2"/><circle cx="9" cy="21" r="1.4"/><circle cx="17" cy="21" r="1.4"/></svg>
          <span class="cart-count" id="cartCount" hidden>0</span>
        </button>
      </div>
    </div>
  </header>
  <div class="scrim" id="navScrim" onclick="toggleNavDrawer(false)"></div>
  <aside class="drawer left" id="navDrawer" role="dialog" aria-modal="true" aria-label="Menu" hidden>
    <header>
      <h2>Menu</h2>
      <button class="icon-btn" onclick="toggleNavDrawer(false)" aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </header>
    <div class="scroll">
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('shop');return false">Shop All</a>
      ${cats.map(c => `<a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('shop','${c.id}');return false">${esc(c.name)}</a>`).join('')}
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('shop','sale');return false">Sale</a>
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('about');return false">Our Story</a>
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('contact');return false">Contact</a>
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('track');return false">Track Order</a>
      <a class="drawer-link" href="#" onclick="toggleNavDrawer(false);navigate('faq');return false">FAQ</a>
    </div>
  </aside>`;
}

// ── Footer HTML ───────────────────────────────────────────────
function footerHTML() {
  const cats = DB.getCats();
  return `<footer class="site">
    <div class="wrap foot-in">
      <div>
        <a class="wordmark" href="#" onclick="navigate('home');return false">Beads <span class="amp">N</span> Charmss<small>Handmade · Pakistan</small></a>
        <p style="color:#cdbde4;margin:14px 0 0;max-width:34em">Pinterest-inspired handmade jewellery — beaded bracelets, phone charms &amp; permanent jewellery, delivered across Pakistan with Cash on Delivery.</p>
        <p style="color:#cdbde4;margin:10px 0 0">Free delivery above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)} · ${formatPKR(CONFIG.DELIVERY_FEE)} nationwide delivery</p>
        <div class="socials" style="margin-top:16px">
          <a class="social-btn" href="${igLink()}" target="_blank" rel="noopener" aria-label="Beads N Charmss on Instagram" title="Instagram">${brandIcon('instagram')}</a>
          <a class="social-btn wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp">${brandIcon('whatsapp')}</a>
        </div>
      </div>
      <div class="footer-col">
        <h3>Shop</h3>
        <ul>
          <li><a onclick="navigate('shop')" style="cursor:pointer">Shop All</a></li>
          ${cats.map(c => `<li><a onclick="navigate('shop','${c.id}')" style="cursor:pointer">${esc(c.name)}</a></li>`).join('')}
          <li><a onclick="navigate('shop','sale')" style="cursor:pointer">Sale</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Help</h3>
        <ul>
          <li><a onclick="navigate('about')" style="cursor:pointer">Our Story</a></li>
          <li><a onclick="navigate('faq')" style="cursor:pointer">FAQ</a></li>
          <li><a onclick="navigate('track')" style="cursor:pointer">Track Order</a></li>
          <li><a onclick="navigate('shipping')" style="cursor:pointer">Shipping</a></li>
          <li><a onclick="navigate('returns')" style="cursor:pointer">Returns Policy</a></li>
          <li><a onclick="navigate('contact')" style="cursor:pointer">Contact Us</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Good to know</h3>
        <ul>
          <li><a onclick="navigate('checkout')" style="cursor:pointer">Cash on Delivery</a></li>
          <li><a onclick="navigate('checkout')" style="cursor:pointer">EasyPaisa &amp; JazzCash</a></li>
          <li><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp the studio ↗</a></li>
          <li><a onclick="navigate('about')" style="cursor:pointer">Redesign Report</a></li>
          <li><a onclick="navigate('admin')" style="cursor:pointer;opacity:.5;font-size:11px">Admin ↗</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap foot-base">
      <span>© 2026 Beads N Charmss — Handmade in Pakistan</span>
      <span>Product artwork is illustrated bead art until real product photography is uploaded — prices, codes and delivery terms match the live store.</span>
    </div>
  </footer>`;
}

// ── Tagline rotator ───────────────────────────────────────────
const TAGLINES = [
  "Your new charm obsession ✦",
  "Because basic isn't your vibe 💜",
  "Made to match your aesthetic ✨",
  "Beads n Charms: because basic is boring 📿"
];
let _tagIdx = 0;

function startTaglineRotator() {
  const left = document.getElementById('announceLeft');
  const tg   = document.getElementById('announceTagline');
  if (!left || !tg) return;
  setTimeout(() => {
    left.style.display = 'none';
    tg.style.display = 'inline';
    tg.style.opacity = '0';
    tg.textContent = TAGLINES[_tagIdx];
    setTimeout(() => tg.style.opacity = '1', 50);
    setInterval(() => {
      tg.style.opacity = '0';
      setTimeout(() => {
        _tagIdx = (_tagIdx + 1) % TAGLINES.length;
        tg.textContent = TAGLINES[_tagIdx];
        tg.style.opacity = '1';
      }, 500);
    }, 3000);
  }, 3000);
}

// ── Scroll animations ─────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.card,.cat-tile,.value,.feature,.sec-head').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .45s ease,transform .45s ease';
    observer.observe(el);
  });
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

// ── Collections dropdown ──────────────────────────────────────
// CSS :hover alone was too fragile — the pointer briefly leaves the trigger
// on the way to the menu and it snapped shut. JS holds it open for a grace
// period, and click-to-toggle makes it usable on touch devices, where
// :hover never fires at all.
let _catCloseTimer = null;
function initCatDropdown() {
  const wrap = document.querySelector('.nav-cats');
  if (!wrap) return;
  const open  = () => { clearTimeout(_catCloseTimer); wrap.classList.add('open'); };
  const close = () => { clearTimeout(_catCloseTimer); _catCloseTimer = setTimeout(() => wrap.classList.remove('open'), 400); };

  wrap.addEventListener('mouseenter', open);
  wrap.addEventListener('mouseleave', close);
  wrap.addEventListener('focusin', open);

  const trigger = wrap.querySelector('.nav-link');
  if (trigger) {
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const isOpen = wrap.classList.toggle('open');
      clearTimeout(_catCloseTimer);
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
  // Choosing a category should dismiss the menu immediately.
  wrap.querySelectorAll('.cat-item').forEach(i =>
    i.addEventListener('click', () => wrap.classList.remove('open')));
}

// Close on outside click / Escape. Registered once.
document.addEventListener('click', e => {
  const wrap = document.querySelector('.nav-cats');
  if (wrap && !wrap.contains(e.target)) wrap.classList.remove('open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelector('.nav-cats')?.classList.remove('open');
});

// Floating WhatsApp button — the primary way customers reach a COD store here.
function waFloatHTML() {
  return `<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
    ${brandIcon('whatsapp', 26)}
  </a>`;
}
