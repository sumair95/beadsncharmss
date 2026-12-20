// ============================================================
//  BEADS N CHARMS — Page Renderers (redesign-exact, 1 Dec 2026)
//  Homepage / shop / PDP / checkout follow the 30 Nov preview
//  verbatim — same sections, same order, same copy, same classes.
//  Only the data is live (Supabase catalogue, cart, orders).
//  Deliberate deviations from the preview are marked DEVIATION.
// ============================================================

// ── HOME (preview homepage, live data) ──
function uniqueProds(prods) {
  const seen = new Set();
  return prods.filter(p => { if (seen.has(p.name)) return false; seen.add(p.name); return true; });
}

function heroArtHTML() {
  if (typeof ARTWORK !== 'undefined' && ARTWORK.hero) {
    return `<img src="${ARTWORK.hero}" alt="Illustrated flat lay of handmade pearl, lilac and berry beaded bracelets with a gold layered chain and moon and star charms" fetchpriority="high" />`;
  }
  const p = DB.getProds()[0];
  return p ? productArtHTML(p, 'Illustrated flat lay of handmade beaded bracelets') : '';
}
function storyArtHTML() {
  if (typeof ARTWORK !== 'undefined' && ARTWORK.story) {
    return `<img src="${ARTWORK.story}" alt="Illustration of hands stringing colourful seed beads at a maker's workbench" loading="lazy" />`;
  }
  const p = DB.getProds().find(x => x.category_id === 'bracelets') || DB.getProds()[0];
  return p ? productArtHTML(p, 'Hands stringing colourful seed beads at a maker\'s workbench') : '';
}

function renderHome() {
  const cats = DB.getCats().filter(c => uniqueProds(DB.getProds()).some(p => p.category_id === c.id));
  const all = uniqueProds(DB.getProds());
  const featured = all.filter(p => p.featured).slice(0, 8);
  const saleProds = all.filter(p => p.on_sale && p.in_stock);
  const maxOff = saleProds.length ? Math.max(...saleProds.map(p => p.sale_percent)) : 0;
  const perm = all.find(p => p.category_id === 'permanent') || all[0];
  const heroA = all.find(p => p.name === 'Pearl Beaded Bracelet') || all[0];
  const heroB = all.find(p => p.on_sale) || all[1] || all[0];
  const heroBPrice = heroB.on_sale ? `${formatPKR(salePrice(heroB))} · −${heroB.sale_percent}%` : formatPKR(salePrice(heroB));

  DB.track('page_view', { page: 'home' });

  return navHTML('home') + `<main>
  <section class="hero">
    <div class="wrap hero-in">
      <div>
        <span class="hero-eyebrow"><span class="dot"></span> Handmade Jewellery · Online Pakistan</span>
        <h1>Wear what<br />you <em>pin.</em></h1>
        <p class="lede">Pakistan's Pinterest-inspired jewellery brand. Handcrafted beaded bracelets, phone charms &amp; permanent jewellery — delivered to your doorstep with Cash on Delivery.</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="#" onclick="navigate('shop');return false">Shop the Collection</a>
          ${saleProds.length ? `<a class="btn btn-ghost" href="#" onclick="navigate('shop','sale');return false">Sale — up to ${maxOff}% off</a>` : ''}
        </div>
      </div>
      <div class="hero-media">
        <div class="frame">${heroArtHTML()}</div>
        <a class="hero-chip c1" href="#" onclick="navigate('product','${heroA.id}');return false">
          ${beadThumbHTML(heroA)}
          <span><span class="n">${esc(heroA.name)}</span><br /><span class="p">${formatPKR(salePrice(heroA))}</span></span>
        </a>
        <a class="hero-chip c2" href="#" onclick="navigate('product','${heroB.id}');return false">
          ${beadThumbHTML(heroB)}
          <span><span class="n">${esc(heroB.name)}</span><br /><span class="p">${heroBPrice}</span></span>
        </a>
      </div>
    </div>
  </section>

  <div class="trust">
    <div class="wrap trust-in">
      <div class="trust-item">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21Z"/></svg></span>
        <span><b>Handmade in Pakistan</b><span>Every piece made by hand</span></span>
      </div>
      <div class="trust-item">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5h.01M18 14.5h.01"/></svg></span>
        <span><b>Cash on Delivery</b><span>Pay at your doorstep</span></span>
      </div>
      <div class="trust-item">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h11v9H3zM14 11h4l3 3v3h-7z"/><circle cx="7" cy="19" r="1.8"/><circle cx="17" cy="19" r="1.8"/></svg></span>
        <span><b>${formatPKR(CONFIG.DELIVERY_FEE)} delivery</b><span>Free above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}</span></span>
      </div>
      <div class="trust-item">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-4.4-7.7L21 4l-.7 4.4c.5 1.1.7 2.3.7 3.6Z"/><path d="M8.5 10.5c.5 2.5 3.5 5.5 6 6l1.5-1.5 3 1v3c-5.5.5-13.5-7.5-13-13h3l1 3-1.5 1.5Z"/></svg></span>
        <span><b>WhatsApp confirmation</b><span>Every order, personally confirmed</span></span>
      </div>
    </div>
  </div>

  <section class="block wrap" aria-labelledby="catH">
    <div class="sec-head">
      <div>
        <span class="kicker">Browse</span>
        <h2 id="catH">Shop by <em>category</em></h2>
      </div>
      <a class="more" href="#" onclick="navigate('shop');return false">Shop all ${all.length} pieces →</a>
    </div>
    <div class="cat-grid">
      ${cats.map(c => {
        const n = all.filter(p => p.category_id === c.id).length;
        const rep = all.find(p => p.category_id === c.id);
        return `<a class="cat-tile" href="#" onclick="navigate('shop','${c.id}');return false">${categoryArtHTML(c, rep)}
          <span class="veil"></span><span class="lbl"><b>${esc(c.name)}</b><span>${esc(c.description || '')} · ${n} ${n === 1 ? 'piece' : 'pieces'}</span></span></a>`;
      }).join('')}
    </div>
  </section>

  <section class="block wrap" aria-labelledby="featH">
    <div class="sec-head">
      <div>
        <span class="kicker">Handpicked</span>
        <h2 id="featH">Featured <em>pieces</em></h2>
        <p class="sec-sub">The pieces the studio flags as featured in the live catalogue — start here if you're new.</p>
      </div>
      <a class="more" href="#" onclick="navigate('shop');return false">View all →</a>
    </div>
    <div class="rail">${featured.map(productCardHTML).join('')}</div>
  </section>

  ${saleProds.length ? `<div class="wrap">
    <section class="sale-band" aria-labelledby="saleH">
      <span class="kicker">Limited time — Pakistan exclusive</span>
      <h2 id="saleH">The sale is live</h2>
      <p>Up to <b>${maxOff}% off</b> selected pieces — the ${saleProds.map(p => esc(p.name)).join(', ')}.</p>
      <a class="btn btn-light" href="#" onclick="navigate('shop','sale');return false">Shop the Sale</a>
    </section>
  </div>` : ''}

  <section class="block wrap" aria-labelledby="allH">
    <div class="sec-head">
      <div>
        <span class="kicker">The collection</span>
        <h2 id="allH">Every piece, <em>handmade</em></h2>
      </div>
      <a class="more" href="#" onclick="navigate('shop');return false">Open the shop →</a>
    </div>
    <div class="grid">${all.map(productCardHTML).join('')}</div>
  </section>

  ${perm ? `<section class="block wrap" aria-labelledby="permH">
    <div class="feature">
      <div class="media">${productArtHTML(perm, 'Illustration of a wrist wearing a fine gold permanent bracelet')}</div>
      <div class="txt">
        <span class="kicker">Permanent Jewellery</span>
        <h2 id="permH">Welded on. <em style="color:var(--grape)">Forever yours.</em></h2>
        <p>Our signature permanent bracelet is welded directly onto your wrist — no clasp, no taking it off, a forever look in gold-filled chain — the signature piece of the range, at ${formatPKR(salePrice(perm))}.</p>
        <a class="btn btn-primary" href="#" onclick="navigate('product','${perm.id}');return false">Meet the ${esc(perm.name)}</a>
      </div>
    </div>
  </section>` : ''}

  <section class="block wrap" id="story" aria-labelledby="storyH">
    <div class="story">
      <div class="media">${storyArtHTML()}</div>
      <div>
        <span class="kicker">Our Story</span>
        <h2 id="storyH">From beads gifted to friends, to <em style="color:var(--grape)">forever pieces</em></h2>
        <p>Beads N Charmss began as a simple love for beaded accessories — colourful, playful, and personal. What started as handmade bracelets gifted to friends quickly grew into one of Pakistan's favourite handmade jewellery brands.</p>
        <p>Today the range runs from delicate charms and beaded bracelets to permanent jewellery, welded right onto your wrist — shipped across Pakistan with Cash on Delivery available.</p>
        <div class="values">
          <div class="value"><b>Handcrafted</b><span>Each piece is made by hand, not mass-produced.</span></div>
          <div class="value"><b>Pakistan-made</b><span>Proudly Pakistani — local craftsmanship, shipped nationwide.</span></div>
          <div class="value"><b>Personal</b><span>Orders confirmed one-to-one on WhatsApp, every time.</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="block wrap" aria-labelledby="howH">
    <div class="sec-head">
      <div>
        <span class="kicker">Ordering</span>
        <h2 id="howH">How ordering <em>works</em></h2>
      </div>
    </div>
    <div class="steps">
      <div class="step"><span class="num">01</span><b>Pick your pieces</b><p>Browse the collection and add favourites to your bag.</p></div>
      <div class="step"><span class="num">02</span><b>Check out in minutes</b><p>Delivery details plus a discount code if you have one — WELCOME10 works on every order.</p></div>
      <div class="step"><span class="num">03</span><b>Confirm on WhatsApp</b><p>Your order opens in WhatsApp ready to send, and the studio confirms it personally.</p></div>
      <div class="step"><span class="num">04</span><b>Pay at your door</b><p>Cash on Delivery nationwide — or EasyPaisa / JazzCash. ${formatPKR(CONFIG.DELIVERY_FEE)} delivery, free above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}.</p></div>
    </div>
  </section>

  <section class="block wrap" aria-labelledby="faqH">
    <div class="sec-head">
      <div>
        <span class="kicker">Good to know</span>
        <h2 id="faqH">Questions, <em>answered</em></h2>
      </div>
    </div>
    <div class="faq">
      <details class="faq-item">
        <summary>How much is delivery, and when is it free?</summary>
        <div class="a">Delivery is a flat ${formatPKR(CONFIG.DELIVERY_FEE)} anywhere in Pakistan. Orders above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)} ship free — your bag shows a progress bar so you always know how close you are.</div>
      </details>
      <details class="faq-item">
        <summary>Which payment methods do you accept?</summary>
        <div class="a">Cash on Delivery (pay at your doorstep), EasyPaisa and JazzCash. Choose your method at checkout; every order is confirmed with you on WhatsApp.</div>
      </details>
      <details class="faq-item">
        <summary>Which discount codes can I use?</summary>
        <div class="a">The live codes from the store: WELCOME10 for 10% off any order, SAVE200 for ${formatPKR(200)} off orders above ${formatPKR(1500)}, BNC20 for 20% off orders above ${formatPKR(2000)}, and FREESHIP for free delivery. Enter them in your bag or at checkout.</div>
      </details>
      <details class="faq-item">
        <summary>What is permanent jewellery?</summary>
        <div class="a">A fine chain measured to your wrist and welded closed — no clasp, nothing to take off. Our ${perm ? esc(perm.name) : 'permanent bracelet'} (${perm ? formatPKR(salePrice(perm)) : ''}) is gold-filled chain, designed to be worn every day.</div>
      </details>
      <details class="faq-item">
        <summary>Can I track my order?</summary>
        <div class="a">Yes — the live store has an order tracking page, and your order number (shown when you place an order) is confirmed again on WhatsApp.</div>
      </details>
    </div>
  </section>

  <section class="wrap">
    <div class="news">
      <span class="kicker">The Bead Letter</span>
      <h2>New drops, first</h2>
      <p>Join the list to hear about new pieces and studio news first.</p>
      <div class="newsletter-form" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <label class="sr-only" for="nlEmail">Email address</label>
        <input type="email" id="nlEmail" placeholder="you@example.com" autocomplete="email" style="border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:12px 20px;min-height:48px;font:inherit;width:min(340px,100%)">
        <button class="btn btn-berry" type="button" onclick="handleNewsletter()">Join the list</button>
      </div>
      <p class="fine">No spam. Unsubscribe anytime.</p>
    </div>
  </section>
  </main>` + footerHTML();
}

async function handleNewsletter() {
  const email = document.getElementById('nlEmail')?.value.trim();
  if (!email || !email.includes('@')) { toast('Please enter a valid email'); return; }
  const ok = await DB.subscribe(email, '');
  if (ok) { toast('Subscribed! Welcome to The Bead Letter'); document.getElementById('nlEmail').value = ''; }
  else toast('Already subscribed!');
}

// ── SHOP (preview shop: chips + search + sort, no sidebar) ───
const _shopState = { cat: 'all', q: '', sort: 'featured' };

function _shopList() {
  let list = uniqueProds(DB.getProds());
  if (_shopState.cat === 'sale') list = list.filter(p => p.on_sale);
  else if (_shopState.cat !== 'all') list = list.filter(p => p.category_id === _shopState.cat);
  if (_shopState.q) {
    const q = _shopState.q.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.tags || []).join(' ').toLowerCase().includes(q) ||
      catName(p.category_id).toLowerCase().includes(q));
  }
  if (_shopState.sort === 'price-asc') list.sort((a, b) => salePrice(a) - salePrice(b));
  else if (_shopState.sort === 'price-desc') list.sort((a, b) => salePrice(b) - salePrice(a));
  else if (_shopState.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (_shopState.sort === 'sale') list.sort((a, b) => (b.on_sale ? b.sale_percent : 0) - (a.on_sale ? a.sale_percent : 0));
  else list.sort((a, b) => (b.featured - a.featured) || a.name.localeCompare(b.name));
  return list;
}

function renderShop(filterCat = null) {
  _shopState.cat = filterCat || 'all';
  _shopState.q = '';
  _shopState.sort = 'featured';
  const cats = DB.getCats().filter(c => uniqueProds(DB.getProds()).some(p => p.category_id === c.id));
  let title = 'Shop All', desc = 'Every handmade piece in the studio, in one place.', kicker = 'The Collection', crumb = 'Shop';
  if (_shopState.cat === 'sale') { title = 'Sale'; desc = 'Every piece currently on sale — up to 30% off, while the live sale runs.'; kicker = 'Limited time'; crumb = 'Sale'; }
  else if (_shopState.cat !== 'all') {
    const c = cats.find(x => x.id === _shopState.cat);
    if (c) { title = c.name; desc = (c.description || c.name) + ' — handmade in Pakistan.'; kicker = 'Category'; crumb = c.name; }
  }
  DB.track('page_view', { page: 'shop', category: filterCat });

  return navHTML('shop') + `
  <div class="wrap pad-bottom">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="#" onclick="navigate('home');return false">Home</a> <span aria-hidden="true">/</span> <span id="crumbHere">${esc(crumb)}</span>
    </nav>
    <div class="shop-head">
      <span class="kicker" id="shopKicker">${esc(kicker)}</span>
      <h1 id="shopTitle" tabindex="-1">${esc(title)}</h1>
      <p id="shopDesc">${esc(desc)}</p>
    </div>
    <div class="toolbar">
      <div class="chips" id="chipRow" role="group" aria-label="Filter by category">
        <button type="button" class="chip" onclick="navigate('shop');return false" aria-pressed="${_shopState.cat === 'all'}">All Pieces</button>
        ${cats.map(c => `<button type="button" class="chip" onclick="navigate('shop','${c.id}');return false" aria-pressed="${_shopState.cat === c.id}">${esc(c.name)}</button>`).join('')}
        <button type="button" class="chip" onclick="navigate('shop','sale');return false" aria-pressed="${_shopState.cat === 'sale'}">Sale</button>
      </div>
      <div class="spacer"></div>
      <div class="searchbox">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
        <label class="sr-only" for="shopSearch">Search within the shop</label>
        <input type="search" id="shopSearch" placeholder="Search pieces…" autocomplete="off" oninput="onShopSearch(this.value)" />
      </div>
      <label class="sr-only" for="sortSel">Sort products</label>
      <select class="sort" id="sortSel" onchange="onShopSort(this.value)">
        <option value="featured">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name">Name: A–Z</option>
        <option value="sale">On Sale First</option>
      </select>
    </div>
    <p class="count-note" id="countNote" aria-live="polite"></p>
    <div class="grid" id="shopGrid"></div>
    <div class="empty" id="shopEmpty" hidden>
      <b>Nothing matches — yet</b>
      No pieces fit that search and filter together. Try a different word, or clear the filters to see the whole collection.
      <div style="margin-top:18px"><button class="btn btn-primary btn-sm" type="button" onclick="clearShopFilters()">Clear search &amp; filters</button></div>
    </div>
  </div>` + footerHTML();
}

// Fill the shop grid after render (renderShop returns markup; the grid is
// populated on the next tick so the page shell exists first).
function fillShopGrid() {
  const list = _shopList();
  const grid = document.getElementById('shopGrid');
  const note = document.getElementById('countNote');
  const empty = document.getElementById('shopEmpty');
  if (!grid) return;
  grid.innerHTML = list.map(productCardHTML).join('');
  grid.style.display = list.length ? '' : 'none';
  if (empty) empty.hidden = list.length > 0;
  if (note) note.textContent = list.length === 1 ? 'Showing 1 piece' : 'Showing ' + list.length + ' pieces';
}
function onShopSearch(v) { _shopState.q = String(v || '').trim(); fillShopGrid(); }
function onShopSort(v) { _shopState.sort = v; fillShopGrid(); }
function clearShopFilters() {
  _shopState.q = ''; _shopState.sort = 'featured';
  const s = document.getElementById('shopSearch'); if (s) s.value = '';
  const sel = document.getElementById('sortSel'); if (sel) sel.value = 'featured';
  fillShopGrid();
}

// ── PRODUCT DETAIL (preview PDP) ──────────────────────────────
async function renderProductPage(id) {
  const p = DB.getProd(id);
  if (!p) return navHTML() + `<div style="padding:80px;text-align:center"><h2 style="font-family:'Fraunces',serif">Product not found</h2><button class="btn btn-primary" onclick="navigate('shop');return false" style="margin-top:20px">Back to Shop</button></div>` + footerHTML();

  DB.track('product_view', { product_id: id });
  const sp = salePrice(p);
  // De-duplicate by name: the live catalogue has a duplicated row, and the
  // same product must never appear twice in Related Products.
  const related = [];
  const _seenNames = new Set([p.name]);
  for (const r of DB.getProds()) {
    if (related.length >= 4) break;
    if (r.category_id !== p.category_id || _seenNames.has(r.name)) continue;
    _seenNames.add(r.name);
    related.push(r);
  }
  for (const r of DB.getProds()) {
    if (related.length >= 4) break;
    if (r.id === p.id || _seenNames.has(r.name)) continue;
    _seenNames.add(r.name);
    related.push(r);
  }
  const reviews = await DB.getReviews(id);
  const avgRating = reviews.length ? Math.round(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) : 0;

  const variantsHTML = p.has_variants && p.variants?.length
    ? p.variants.map(v => `
      <div style="margin-bottom:16px">
        <label style="font-size:12px;font-weight:600;color:var(--ink);display:block;margin-bottom:8px">${esc(v.name)}</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap" id="variant-${v.name.replace(/\s/g,'')}">
          ${v.options.map(opt => `<button class="variant-btn" onclick="selectVariant('${esc(v.name)}','${opt}',this)"
            style="padding:8px 16px;border:1.5px solid var(--line);border-radius:8px;font-size:13px;background:var(--surface);cursor:pointer;transition:all .15s">
            ${opt}
          </button>`).join('')}
        </div>
      </div>`).join('')
    : '';

  const priceHTML = p.on_sale
    ? `<span class="now">${formatPKR(sp)}</span><span class="was">${formatPKR(p.price)}</span><span class="save">Save ${p.sale_percent}%</span>`
    : `<span class="now">${formatPKR(p.price)}</span>`;

  return navHTML('shop') + `
  <div class="wrap pad-bottom">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="#" onclick="navigate('home');return false">Home</a> <span aria-hidden="true">/</span>
      <a href="#" onclick="navigate('shop');return false">Shop</a> <span aria-hidden="true">/</span>
      <a href="#" onclick="navigate('shop','${p.category_id}');return false">${esc(catName(p.category_id))}</a> <span aria-hidden="true">/</span>
      <span>${esc(p.name)}</span>
    </nav>
    <div class="pdp">
      <div>
        <div class="media">${productArtHTML(p)}</div>
        <p style="font-size:13px;color:var(--ink-soft);margin:10px 2px 0">Watercolour illustration of this piece, drawn from its catalogue description — the live store has no product photography yet.</p>
      </div>
      <div>
        <span class="kicker">${esc(catName(p.category_id))}</span>
        <h1 tabindex="-1" id="pdpTitle">${esc(p.name)}</h1>
        ${reviews.length ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
          <div>${starsHTML(avgRating)}</div>
          <span style="font-size:13px;color:var(--ink-soft)">${reviews.length} review${reviews.length !== 1 ? 's' : ''}</span>
        </div>` : ''}
        <div class="price-row">${priceHTML}</div>
        <p class="desc">${esc(p.description || '')}</p>
        <div class="tagrow">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        ${variantsHTML}
        <input type="hidden" id="selectedVariant" value="">
        <div class="buyrow">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" id="qMinus" aria-label="Decrease quantity">−</button>
            <output id="qOut" aria-live="polite">1</output>
            <button type="button" id="qPlus" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-berry" type="button" id="pdpAdd" style="flex:1;min-width:200px" ${!p.in_stock ? 'disabled' : ''}>${p.in_stock ? 'Add to Bag — ' : 'Out of Stock'}<span id="pdpAddPrice">${p.in_stock ? formatPKR(sp) : ''}</span></button>
        </div>
        <div class="pdp-points">
          <div class="pt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h11v9H3zM14 11h4l3 3v3h-7z"/><circle cx="7" cy="19" r="1.8"/><circle cx="17" cy="19" r="1.8"/></svg><span><b>${formatPKR(CONFIG.DELIVERY_FEE)} delivery, free above ${formatPKR(CONFIG.FREE_DELIVERY_THRESHOLD)}</b><span>Shipped across Pakistan from the studio.</span></span></div>
          <div class="pt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg><span><b>Cash on Delivery, EasyPaisa &amp; JazzCash</b><span>Pay at your door, or by mobile wallet.</span></span></div>
          <div class="pt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21Z"/></svg><span><b>Handcrafted in Pakistan</b><span>Made by hand in small batches — yours is confirmed on WhatsApp after ordering.</span></span></div>
        </div>
      </div>
    </div>

    ${reviews.length ? `<section class="block" aria-labelledby="revH" style="padding-top:44px">
      <div class="sec-head"><div><span class="kicker">Reviews</span><h2 id="revH" style="font-size:32px">Customer Reviews</h2></div></div>
      <div style="display:flex;flex-direction:column;gap:16px">
        ${reviews.slice(0, 5).map(r => `
          <div style="background:var(--surface);border-radius:14px;padding:20px;border:1px solid var(--line)">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
              <strong style="font-size:14px">${esc(r.customer_name)}</strong>
              <div>${starsHTML(r.rating)}</div>
            </div>
            <p style="font-size:13px;color:var(--ink-soft)">${esc(r.comment || '')}</p>
          </div>`).join('')}
      </div>
    </section>` : ''}

    <section class="block" style="padding-top:32px">
      <div class="form-card" style="max-width:480px">
        <h2>Write a Review</h2>
        <div style="margin-bottom:12px">
          <label class="fl" for="revName">Your Name</label>
          <input class="fin" id="revName" placeholder="Name">
        </div>
        <div style="margin-bottom:12px">
          <label class="fl">Rating</label>
          <div id="starPicker" style="display:flex;gap:4px;font-size:24px;cursor:pointer">
            ${[1,2,3,4,5].map(n => `<span onclick="setReviewRating(${n})" id="star${n}" style="color:#ddd;transition:color .1s">★</span>`).join('')}
          </div>
          <input type="hidden" id="revRating" value="0">
        </div>
        <div style="margin-bottom:16px">
          <label class="fl" for="revComment">Comment (optional)</label>
          <textarea class="fin" id="revComment" rows="3" placeholder="Share your experience…"></textarea>
        </div>
        <button class="btn btn-primary" onclick="submitProductReview('${p.id}')" style="border-radius:999px;padding:12px 28px;font-size:13px">Submit Review</button>
      </div>
    </section>

    ${related.length ? `<section class="block" aria-labelledby="relH" style="padding-top:44px">
      <div class="sec-head">
        <div>
          <span class="kicker">Keep looking</span>
          <h2 id="relH" style="font-size:32px">You may also <em>love</em></h2>
        </div>
      </div>
      <div class="grid">${related.map(productCardHTML).join('')}</div>
    </section>` : ''}
  </div>` + footerHTML();
}

// PDP quantity stepper + add-to-bag wiring (bound after render).
let _pdpQty = 1, _pdpId = null, _pdpPrice = 0;
function bindPDP(id) {
  const p = DB.getProd(id);
  if (!p) return;
  _pdpId = id; _pdpQty = 1; _pdpPrice = salePrice(p);
  const sync = () => {
    const o = document.getElementById('qOut'); if (o) o.textContent = _pdpQty;
    const pr = document.getElementById('pdpAddPrice'); if (pr) pr.textContent = formatPKR(_pdpPrice * _pdpQty);
  };
  document.getElementById('qMinus')?.addEventListener('click', () => { if (_pdpQty > 1) { _pdpQty--; sync(); } });
  document.getElementById('qPlus')?.addEventListener('click', () => { if (_pdpQty < 99) { _pdpQty++; sync(); } });
  document.getElementById('pdpAdd')?.addEventListener('click', () => { addToCart(_pdpId, _pdpQty); });
}

let _selectedVariants = {};
function selectVariant(name, value, btn) {
  _selectedVariants[name] = value;
  const container = document.getElementById('variant-' + name.replace(/\s/g, ''));
  if (container) container.querySelectorAll('.variant-btn').forEach(b => {
    b.style.borderColor = b.textContent.trim() === value ? 'var(--plum)' : 'var(--line)';
    b.style.background  = b.textContent.trim() === value ? 'var(--mist)' : 'var(--surface)';
    b.style.color       = b.textContent.trim() === value ? 'var(--plum)' : 'inherit';
  });
  document.getElementById('selectedVariant').value = Object.entries(_selectedVariants).map(([k, v]) => `${k}: ${v}`).join(', ');
}

function addToCartWithVariant(id) {
  const p = DB.getProd(id);
  if (!p) return;
  if (p.has_variants && p.variants?.length) {
    const required = p.variants.map(v => v.name);
    const missing = required.filter(n => !_selectedVariants[n]);
    if (missing.length) { toast('Please select: ' + missing.join(', ')); return; }
  }
  const variant = document.getElementById('selectedVariant')?.value || null;
  addToCart(id, variant);
}

function setReviewRating(n) {
  document.getElementById('revRating').value = n;
  [1,2,3,4,5].forEach(i => {
    const el = document.getElementById('star' + i);
    if (el) el.style.color = i <= n ? '#f0ad4e' : '#ddd';
  });
}

async function submitProductReview(productId) {
  const name   = document.getElementById('revName')?.value.trim();
  const rating = parseInt(document.getElementById('revRating')?.value || '0');
  const comment = document.getElementById('revComment')?.value.trim();
  if (!name)   { toast('Please enter your name'); return; }
  if (!rating) { toast('Please select a rating'); return; }
  const ok = await DB.submitReview(productId, name, rating, comment);
  if (ok) toast('Review submitted! It will appear after approval');
  else    toast('Could not submit review. Please try again.');
}

// ── CHECKOUT (preview layout, live Supabase order flow) ───────
function renderCheckout() {
  const items = Cart.get();
  if (!items.length) return navHTML() + `<div style="padding:100px;text-align:center">
    <h2 style="font-family:'Fraunces',serif;font-size:32px;margin-bottom:12px">Your bag is empty</h2>
    <a class="btn btn-primary" href="#" onclick="navigate('shop');return false">Browse Shop</a>
  </div>` + footerHTML();

  const t = cartTotals();
  const lines = items.map(item => {
    const p = DB.getProd(item.id);
    if (!p) return '';
    return '<div class="summary-line"><span>' + esc(p.name) + ' <span class="q">× ' + item.qty + '</span></span><span>' + formatPKR(Cart.salePrice(p) * item.qty) + '</span></div>';
  }).join('');

  return navHTML() + `
  <div class="wrap pad-bottom">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="#" onclick="navigate('home');return false">Home</a> <span aria-hidden="true">/</span> <span>Checkout</span>
    </nav>
    <div class="shop-head">
      <span class="kicker">Almost yours</span>
      <h1 tabindex="-1">Checkout</h1>
      <p>Delivery details, payment choice, then confirm on WhatsApp — the way the store has always worked.</p>
    </div>
    <form id="coForm" novalidate onsubmit="placeOrder(event);return false">
    <div class="checkout">
      <div style="display:grid;gap:18px">
        <div class="form-card"><h2>Delivery details</h2><div class="fgrid">
          <div><label class="fl" for="coFN">First Name *</label><input class="fin" id="coFN" autocomplete="given-name" placeholder="Sami" required /></div>
          <div><label class="fl" for="coLN">Last Name</label><input class="fin" id="coLN" autocomplete="family-name" placeholder="Khan" /></div>
          <div class="full"><label class="fl" for="coEmail">Email *</label><input class="fin" id="coEmail" type="email" autocomplete="email" placeholder="your@email.com" required /></div>
          <div class="full"><label class="fl" for="coPhone">Phone (WhatsApp) *</label><input class="fin" id="coPhone" autocomplete="tel" inputmode="tel" placeholder="03xx xxxxxxx" required /></div>
          <div class="full"><label class="fl" for="coAddr">Street address *</label><textarea class="fin" id="coAddr" autocomplete="street-address" placeholder="House 12, Street 4, Block A" required></textarea></div>
          <div><label class="fl" for="coCity">City *</label><input class="fin" id="coCity" autocomplete="address-level2" placeholder="Islamabad" required /></div>
          <div><label class="fl" for="coProv">Province *</label><select class="fin" id="coProv"><option value="">Select…</option><option>Punjab</option><option>Sindh</option><option>Khyber Pakhtunkhwa</option><option>Balochistan</option><option>Islamabad (Federal)</option><option>Azad Kashmir</option><option>Gilgit-Baltistan</option></select></div>
          <div class="full"><label class="fl" for="coNotes">Order note (optional)</label><input class="fin" id="coNotes" placeholder="Anything the studio should know?" /></div>
        </div><p id="coErr" class="promo-msg err" aria-live="polite"></p></div>

        <div class="form-card"><h2>Discount code</h2>
          <div style="display:flex;gap:10px">
            <input class="fin" id="discountInput" placeholder="Enter code e.g. WELCOME10" style="flex:1;text-transform:uppercase" />
            <button class="btn btn-ghost btn-sm" type="button" onclick="applyDiscount()" style="min-height:48px">Apply</button>
          </div>
          <div id="discountMsg" class="promo-msg" aria-live="polite"></div>
        </div>

        <div class="form-card"><h2>Payment method</h2><div class="pay-opts" role="radiogroup" aria-label="Payment method">
          <label class="pay-opt"><input type="radio" name="payment" value="cod" checked onchange="selectPayOpt('cod')" /><span><b>Cash on Delivery</b><span>Pay the courier when your pieces arrive.</span></span></label>
          <label class="pay-opt"><input type="radio" name="payment" value="easypaisa" onchange="selectPayOpt('easypaisa')" /><span><b>EasyPaisa</b><span>Mobile wallet — details confirmed with you on WhatsApp.</span></span></label>
          <label class="pay-opt"><input type="radio" name="payment" value="jazzcash" onchange="selectPayOpt('jazzcash')" /><span><b>JazzCash</b><span>Mobile wallet — details confirmed with you on WhatsApp.</span></span></label>
        </div>
        <div class="manual-note" id="manualNote">After placing your order, send payment to <strong>+92 320 5586296</strong> and WhatsApp us your screenshot to confirm.</div>
        </div>
      </div>

      <div class="summary-card"><h2>Order summary</h2>${lines}
        <div class="totals" style="margin-top:14px">
          <div class="r"><span>Subtotal</span><span>${formatPKR(t.sub)}</span></div>
          <div class="r" id="discountRow" style="display:${t.discount ? 'flex' : 'none'};color:var(--mint)"><span>Discount</span><span id="discountRowAmt">${t.discount ? '− ' + formatPKR(t.discount) : ''}</span></div>
          <div class="r"><span>Delivery</span><span id="deliveryDisplay">${t.delivery === 0 ? '<span class="free">FREE</span>' : formatPKR(t.delivery)}</span></div>
          <div class="r grand"><span>Total</span><span id="totalDisplay">${formatPKR(t.total)}</span></div>
        </div>
        <button class="btn btn-berry" type="submit" id="placeOrderBtn" style="width:100%;margin-top:18px">Place Order</button>
        <p style="font-size:13.5px;color:var(--ink-soft);margin:12px 0 0">Order confirmation via email &amp; WhatsApp — nothing is charged here.</p>
      </div>
    </div>
    </form>
  </div>` + footerHTML();
}

async function applyDiscount() {
  const code = document.getElementById('discountInput')?.value.trim();
  const msgEl = document.getElementById('discountMsg');
  if (!code) { toast('Please enter a discount code'); return; }
  const result = await applyPromoCode(code);
  if (msgEl) {
    msgEl.textContent = _promoMsg;
    msgEl.className = 'promo-msg ' + (_promoOk ? 'ok' : 'err');
  }
  updateOrderTotal();
  if (result.valid) toast(_promoMsg);
}

function updateOrderTotal() {
  const t = cartTotals();
  const discountRow = document.getElementById('discountRow');
  const discountRowAmt = document.getElementById('discountRowAmt');
  const deliveryEl = document.getElementById('deliveryDisplay');
  const totalEl = document.getElementById('totalDisplay');
  if (discountRow) discountRow.style.display = t.discount ? 'flex' : 'none';
  if (discountRowAmt) discountRowAmt.textContent = t.discount ? '− ' + formatPKR(t.discount) : '';
  if (deliveryEl) deliveryEl.innerHTML = t.delivery === 0 ? '<span class="free">FREE</span>' : formatPKR(t.delivery);
  if (totalEl) totalEl.textContent = formatPKR(t.total);
}

function selectPayOpt(val) {
  const note = document.getElementById('manualNote');
  if (note) note.className = 'manual-note' + (val !== 'cod' ? ' show' : '');
}

async function placeOrder(e) {
  if (e) e.preventDefault();
  const fn    = document.getElementById('coFN')?.value.trim();
  const email = document.getElementById('coEmail')?.value.trim();
  const phone = document.getElementById('coPhone')?.value.trim();
  const addr  = document.getElementById('coAddr')?.value.trim();
  const city  = document.getElementById('coCity')?.value.trim();
  const err = document.getElementById('coErr');
  const fail = msg => { if (err) err.textContent = msg; else toast(msg); };
  if (!fn)    { fail('Please enter your first name so the studio can deliver your order.'); return; }
  if (!email || !email.includes('@')) { fail('That email doesn\'t look quite right — the store needs a valid email for your order confirmation.'); return; }
  if (!phone) { fail('Phone number is required.'); return; }
  if (!addr)  { fail('Delivery address is required.'); return; }
  if (!city)  { fail('City is required.'); return; }
  if (!Cart.get().length) { toast('Your cart is empty'); return; }

  const btn = document.getElementById('placeOrderBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Placing order…'; }

  const t = cartTotals();
  const payment = document.querySelector('input[name=payment]:checked')?.value || 'cod';
  const paymentLabel = { cod: 'Cash on Delivery', easypaisa: 'EasyPaisa', jazzcash: 'JazzCash' }[payment] || payment;

  const cartItems = Cart.get().map(i => {
    const p = DB.getProd(i.id);
    return { id: i.id, name: p?.name || '', price: p ? Cart.salePrice(p) : 0, qty: i.qty, variant: i.variant || null };
  });

  await DB.saveAbandonedCart(email, phone, cartItems);

  const fullName = fn + ' ' + (document.getElementById('coLN')?.value || '').trim();
  let orderId;
  try {
    orderId = await DB.saveOrder({
      name: fullName,
      email, phone, address: addr, city,
      province: document.getElementById('coProv')?.value || '',
      notes: document.getElementById('coNotes')?.value || '',
      payment: paymentLabel, subtotal: t.sub, delivery: t.delivery, total: t.total,
      discountCode: _discountData?.code || null,
      discountAmount: t.discount,
      items: cartItems
    });
  } catch (e) {
    // The order was NOT saved. Keep the cart intact so nothing is lost, and
    // give the customer a working way to complete the purchase.
    if (btn) { btn.disabled = false; btn.textContent = 'Place Order'; }
    showOrderFailure({ name: fullName, phone, address: addr, city, total: t.total, items: cartItems });
    return;
  }

  DB.track('purchase', { order_id: orderId, total: t.total });
  Cart.clear();
  _discountData = null; _promoMsg = ''; _promoOk = false;

  ensureSuccessModal();
  document.getElementById('successOrderId').textContent = orderId;
  document.getElementById('successModal')?.classList.add('open');
}

// Shown only when the order genuinely failed to save.
function showOrderFailure(o) {
  const lines = o.items.map(i => `• ${i.name}${i.variant ? ' (' + i.variant + ')' : ''} x ${i.qty}`).join('\n');
  const msg = `Hi! My order did not go through on the website. Please confirm it:\n\n${lines}\n\nTotal: PKR ${o.total.toLocaleString()}\nName: ${o.name}\nPhone: ${o.phone}\nAddress: ${o.address}, ${o.city}`;
  const wa = 'https://wa.me/' + CONFIG.WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);

  let el = document.getElementById('orderFailModal');
  if (!el) {
    el = document.createElement('div');
    el.id = 'orderFailModal';
    el.className = 'modal-bg';
    document.body.appendChild(el);
  }
  el.innerHTML = `<div class="modal-box">
    <div class="modal-icon">!</div>
    <div class="modal-title">Order Not Completed</div>
    <div class="modal-sub">Something went wrong saving your order, so it has <strong>not</strong> been placed.
      Your cart is safe — nothing was lost. Send us the details on WhatsApp and we will confirm it manually,
      or try again in a moment.</div>
    <a class="btn-fill" href="${wa}" target="_blank" rel="noopener"
       style="display:inline-block;border-radius:999px;padding:14px 32px;font-size:13px;text-decoration:none">Send Order on WhatsApp</a>
    <button class="btn-outline" onclick="closeModal('orderFailModal')"
       style="border-radius:999px;padding:14px 28px;font-size:13px;margin-left:8px">Try Again</button>
  </div>`;
  el.classList.add('open');
}

// ── ORDER TRACKING ────────────────────────────────────────────
function renderTrack() {
  return navHTML() + `
  <div style="max-width:560px;margin:80px auto;padding:0 24px">
    <div style="text-align:center;margin-bottom:40px">
      <div class="sec-eyebrow">Track your order</div>
      <h1 class="sec-title">Order <em>Status</em></h1>
    </div>
    <div style="background:var(--surface);border-radius:20px;padding:36px;border:1px solid var(--line)">
      <div class="form-field">
        <label class="form-label">Order ID</label>
        <input class="form-input" id="trackOrderId" placeholder="ORD-1234567890">
      </div>
      <div class="form-field">
        <label class="form-label">Email Address</label>
        <input class="form-input" id="trackEmail" type="email" placeholder="your@email.com">
      </div>
      <button class="btn-fill" onclick="trackOrder()" style="width:100%;border-radius:999px;padding:14px;font-size:13px;font-weight:600">Track Order →</button>
      <div id="trackResult" style="margin-top:20px"></div>
    </div>
  </div>` + footerHTML();
}

async function trackOrder() {
  const orderId = document.getElementById('trackOrderId')?.value.trim();
  const email   = document.getElementById('trackEmail')?.value.trim();
  const result  = document.getElementById('trackResult');
  if (!orderId || !email) { toast('Please enter your Order ID and email'); return; }
  result.innerHTML = '<p style="color:var(--ink-soft);font-size:13px">Looking up your order…</p>';
  try {
    const orders = await sbFetch(`orders?id=eq.${orderId}&customer_email=eq.${email}`);
    if (!orders?.length) { result.innerHTML = '<p style="color:var(--berry);font-size:13px">Order not found. Please check your Order ID and email.</p>'; return; }
    const o = orders[0];
    const statusColors = { pending:'#856404', confirmed:'#27643a', processing:'#004085', shipped:'#0c5460', delivered:'#27643a', cancelled:'#8b1a23' };
    const statusBg = { pending:'#fff3cd', confirmed:'#d4edda', processing:'#cce5ff', shipped:'#d1ecf1', delivered:'#d4edda', cancelled:'#fde8e6' };
    result.innerHTML = `
      <div style="border-radius:14px;padding:24px;border:1px solid var(--line);background:var(--surface)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <strong style="font-size:14px">${o.id}</strong>
          <span style="background:${statusBg[o.status]||'#eee'};color:${statusColors[o.status]||'#333'};padding:5px 12px;border-radius:20px;font-size:12px;font-weight:700;text-transform:capitalize">${esc(o.status)}</span>
        </div>
        <div style="font-size:13px;color:var(--ink-soft)">
          <div style="margin-bottom:6px">Placed: ${new Date(o.created_at).toLocaleDateString('en-PK', { day:'numeric', month:'long', year:'numeric' })}</div>
          <div style="margin-bottom:6px">Items: ${formatPKR(o.subtotal)}</div>
          <div style="margin-bottom:6px">Delivery: ${o.delivery === 0 ? 'FREE' : formatPKR(o.delivery)}</div>
          <div style="font-weight:700;color:var(--ink);margin-top:10px">Total Paid: ${formatPKR(o.total)}</div>
          ${o.tracking_number ? `<div style="margin-top:10px;padding:10px;background:var(--mist);border-radius:8px">Tracking: <strong>${esc(o.tracking_number)}</strong></div>` : ''}
        </div>
      </div>`;
  } catch(e) { result.innerHTML = '<p style="color:var(--berry);font-size:13px">Could not fetch order. Please try again.</p>'; }
}

// ── ABOUT ─────────────────────────────────────────────────────
function renderAbout() {
  const storyProd = DB.getProds().find(x => x.category_id === 'bracelets') || DB.getProds()[0];
  return navHTML('about') + `
  <div style="background:var(--mist);padding:56px 32px;border-bottom:1px solid var(--line)">
    <div style="max-width:1100px;margin:0 auto">
      <div class="sec-eyebrow" style="margin-bottom:10px">Who we are</div>
      <h1 class="sec-title">About Beads <em>N</em> Charmss</h1>
    </div>
  </div>
  <div class="about-page">
    <div class="about-hero-split">
      <div>
        <span class="sec-eyebrow">Our Story</span>
        <h2 class="sec-title" style="margin-bottom:20px">From beads gifted to friends, to <em>forever pieces</em></h2>
        <p style="font-size:15px;color:var(--ink-soft);line-height:1.85;margin-bottom:16px">Beads N Charmss began as a simple love for beaded accessories — colourful, playful, and personal. What started as handmade bracelets gifted to friends quickly grew into one of Pakistan's favourite handmade jewellery brands.</p>
        <p style="font-size:15px;color:var(--ink-soft);line-height:1.85;margin-bottom:32px">Today, we offer a full range of handpicked jewellery online — from delicate charms and beaded bracelets to permanent jewellery, welded right onto your wrist. We ship across Pakistan with Cash on Delivery available.</p>
        <button class="btn-fill" onclick="navigate('shop')" style="border-radius:999px;padding:14px 32px;font-size:13px">Shop the Collection</button>
      </div>
      <div style="border-radius:26px;overflow:hidden;box-shadow:var(--shadow)">${storyArtHTML()}</div>
    </div>
    <div style="text-align:center;margin-bottom:32px"><span class="sec-eyebrow">Our Values</span><h2 class="sec-title">What We Stand <em>For</em></h2></div>
    <div class="values-row">
      <div class="value-card"><div class="value-icon-big"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--grape)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21Z"/></svg></div><h3>Handcrafted with Love</h3><p>Every piece is made with care, attention, and a genuine love for the craft. No mass production — only intentional pieces.</p></div>
      <div class="value-card"><div class="value-icon-big"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--grape)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9L6.6 20l1-6.1L3.2 9.5l6.1-.9z"/></svg></div><h3>Pinterest-Inspired</h3><p>We curate aesthetics you actually pin — delicate, dreamy, and editorial. Your mood board, brought to life.</p></div>
      <div class="value-card"><div class="value-icon-big"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--grape)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21Z"/><path d="M12 12h.01"/></svg></div><h3>Pakistan-Made</h3><p>Proudly Pakistani. We support local craftsmanship and ship nationwide with cash on delivery across Pakistan.</p></div>
    </div>
    <div class="perm-banner">
      <div><h2>Permanent Jewellery</h2><p>Our signature service — a fine chain bracelet, anklet, or necklace welded onto your body with no clasp. It stays forever. Available at our pop-up stalls.</p></div>
      <button class="btn-white" onclick="navigate('contact')" style="border-radius:999px;padding:14px 28px;white-space:nowrap">Book a Session →</button>
    </div>
  </div>` + footerHTML();
}

// ── CONTACT ───────────────────────────────────────────────────
function renderContact() {
  return navHTML('contact') + `
  <div style="background:var(--mist);padding:56px 32px;border-bottom:1px solid var(--line)">
    <div style="max-width:1100px;margin:0 auto">
      <div class="sec-eyebrow" style="margin-bottom:10px">Get in touch</div>
      <h1 class="sec-title">Contact <em>Us</em></h1>
    </div>
  </div>
  <div class="contact-page">
    <div class="contact-info">
      <h2>Let's Talk <em style="font-family:'Fraunces',serif;font-style:italic;color:var(--grape)">Jewellery</em></h2>
      <p>Questions about an order, custom pieces, or permanent jewellery? We reply within a few hours.</p>
      <div class="contact-item"><div class="contact-icon ig">${brandIcon('instagram',20)}</div><div><h4>Instagram</h4><p><a href="https://instagram.com/beads_ncharmss" target="_blank" style="color:var(--plum)">@beads_ncharmss</a> — DMs open</p></div></div>
      <div class="contact-item"><div class="contact-icon wa">${brandIcon('whatsapp',20)}</div><div><h4>WhatsApp</h4><p><a href="https://wa.me/${CONFIG.WHATSAPP_NUMBER}" target="_blank" style="color:var(--plum)">+92 320 5586296</a></p></div></div>
      <div class="contact-item"><div class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21Z"/><circle cx="12" cy="12" r="2.6"/></svg></div><div><h4>Location</h4><p>Pakistan — shipping nationwide, COD available</p></div></div>
      <div class="contact-item"><div class="contact-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><div><h4>Response Time</h4><p>Within 24 hours on all channels</p></div></div>
    </div>
    <div class="contact-form-card">
      <h3>Send a Message</h3>
      <div class="form-row">
        <div class="form-field"><label class="form-label">Name <span style="color:var(--berry)">*</span></label><input class="form-input" id="ctName" placeholder="Your name"></div>
        <div class="form-field"><label class="form-label">Phone / Instagram <span style="color:var(--berry)">*</span></label><input class="form-input" id="ctContact" placeholder="@handle or +92…"></div>
      </div>
      <div class="form-field"><label class="form-label">Subject</label>
        <select class="form-input" id="ctSubject">
          <option>General Question</option>
          <option>Order Inquiry</option>
          <option>Custom Order Request</option>
          <option>Permanent Jewellery Booking</option>
          <option>Bulk / Wholesale</option>
        </select>
      </div>
      <div class="form-field"><label class="form-label">Message <span style="color:var(--berry)">*</span></label><textarea class="form-input" id="ctMsg" rows="5" placeholder="Tell us what you have in mind…"></textarea></div>
      <button class="btn-fill" onclick="submitContact()" style="width:100%;border-radius:999px;padding:16px;font-size:13px;font-weight:600">Send Message</button>
    </div>
  </div>
  <div class="modal-bg" id="contactSuccessModal">
    <div class="modal-box">
      <div class="modal-icon">✓</div>
      <div class="modal-title">Message Received!</div>
      <div class="modal-sub">We'll get back to you within 24 hours. DM us on Instagram too!</div>
      <button class="btn-fill" onclick="closeModal('contactSuccessModal');renderPage('home')" style="border-radius:999px;padding:14px 32px;font-size:13px">Back to Home</button>
    </div>
  </div>` + footerHTML();
}

async function submitContact() {
  const name    = document.getElementById('ctName')?.value.trim();
  const contact = document.getElementById('ctContact')?.value.trim();
  const msg     = document.getElementById('ctMsg')?.value.trim();
  if (!name || !contact || !msg) { toast('Please fill in all required fields'); return; }
  await DB.saveContact({ name, contact, subject: document.getElementById('ctSubject')?.value, message: msg, status: 'unread' });
  openModal('contactSuccessModal');
}
