(() => {
  const BASE = window.CHEMAERO;
  const VERT = window.CHEMAERO_VERTICALS || {};
  const PAGE = document.body.dataset.vertical || 'chemicals';
  const V = VERT[PAGE] || {};
  const D = { ...BASE, categories: V.categories || BASE.categories, clusters: V.hubs || BASE.clusters };
  const L = V.labels || { g: 'Grade', p: 'Packing', b: 'Used in' };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const all = D.categories.flatMap((c) => c.products.map((p) => ({ ...p, cat: c })));
  // every product on every category page, for site-wide search
  const pageCats = (key) => (VERT[key] && VERT[key].categories) || (key === 'chemicals' ? BASE.categories : []);
  const everything = Object.keys(VERT).length
    ? Object.keys(VERT).flatMap((key) => pageCats(key).flatMap((c) => c.products.map((p) => ({ ...p, cat: c, page: key, file: VERT[key].file, pageShort: VERT[key].short }))))
    : all.map((p) => ({ ...p, page: PAGE }));
  const tagOf = (p) => (p.cas ? `CAS ${p.cas}` : p.t || '');
  // photo = Unsplash photo id, or your own file path such as 'images/cement.jpg'
  const imgUrl = (img, w, h) => (!img ? '' : /[/.]/.test(img) ? img
    : `https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=70`);
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Location (remembered per visitor) ---------- */
  const locSel = $('#location');
  locSel.innerHTML = D.locations.map((l) => `<option>${esc(l)}</option>`).join('');
  try { const saved = localStorage.getItem('chemaero-loc'); if (saved) locSel.value = saved; } catch (e) {}
  locSel.addEventListener('change', () => { try { localStorage.setItem('chemaero-loc', locSel.value); } catch (e) {} });

  /* ---------- Price ticker (rates live in prices.json) ---------- */
  const tickItems = V.ticker || ['Methanol', 'PVC Resin (Suspension)', 'Caustic Soda Lye (48-50%)', 'Toluene', 'Bitumen VG-30', 'HDPE Granules', 'Soda Ash (Light / Dense)', 'Acetone', 'Polypropylene (PP) Homopolymer', 'Sulphuric Acid (98%)', 'Petroleum Coke', 'Titanium Dioxide'];
  const unitOf = (n) => (all.find((x) => x.n === n) || {}).u || 'MT';
  // a priced item belongs on this page's ticker if it is one of this page's products
  // (the home page also shows priced items that are not in any catalogue)
  const belongsHere = (n) => all.some((x) => x.n === n) || (PAGE === 'chemicals' && !everything.some((x) => x.n === n));
  const inr = (v) => '₹' + Number(v).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const trendIcon = (dir) => dir === 'up'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>'
    : dir === 'down'
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';

  function tickHTML(it) {
    const name = `<b class="tk-name">${esc(it.product)}</b>`;
    if (it.price == null) return `<span class="tk">${name}<span class="tk-price">per ${esc(it.unit)}</span><em data-quote="${esc(it.product)}">Get today's rate</em></span>`;
    let chg = '';
    if (it.prev != null && it.prev > 0) {
      const d = it.price - it.prev;
      const dir = d > 0 ? 'up' : d < 0 ? 'down' : 'flat';
      const pct = (d / it.prev) * 100;
      chg = `<span class="tk-chg tk-${dir}">${trendIcon(dir)}${inr(Math.abs(d))} (${d > 0 ? '+' : d < 0 ? '-' : ''}${Math.abs(pct).toFixed(2)}%)</span>`;
    }
    return `<span class="tk" data-quote="${esc(it.product)}">${name}<span class="tk-price">${inr(it.price)}/${esc(it.unit)}</span>${chg}</span>`;
  }
  function renderTicker(prices) {
    const priced = (prices && prices.items) || [];
    const byName = Object.fromEntries(priced.map((i) => [i.product, i]));
    const items = tickItems.map((n) => byName[n] || { product: n, unit: unitOf(n), price: null, prev: null })
      .concat(priced.filter((i) => i.price != null && !tickItems.includes(i.product) && belongsHere(i.product)));
    let html = items.map(tickHTML).join('');
    if (prices && prices.updated && items.some((i) => i.price != null)) {
      const d = new Date(prices.updated + 'T00:00:00');
      html = `<span class="tk tk-date">Rates as on ${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}${prices.basis ? ' · ' + esc(prices.basis) : ''}</span>` + html;
    }
    $('#ticker').innerHTML = html + html;
  }
  renderTicker(null);
  fetch('prices.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .then((p) => { if (p) renderTicker(p); })
    .catch(() => {});

  /* ---------- Hero chips ---------- */
  $('#heroChips').innerHTML = (V.chips || ['Methanol', 'PVC Resin (Suspension)', 'Caustic Soda Flakes', 'Bitumen VG-30', 'Toluene', 'Soda Ash (Light / Dense)'])
    .map((n) => `<button data-goto="${esc(n)}">${esc(n.replace(/ \(.*\)/, ''))}</button>`).join('');

  /* ---------- Category tabs + product grid ---------- */
  const tabs = $('#catTabs');
  const panel = $('#catPanel');
  tabs.innerHTML = D.categories.map((c, i) =>
    `<button role="tab" aria-selected="${i === 0}" data-cat="${c.id}">${c.img
      ? `<img src="${esc(imgUrl(c.img, 80, 80))}" alt="" />`
      : `<i style="background:${c.color}"></i>`}${esc(c.short)}</button>`).join('');

  function renderCat(id) {
    const c = D.categories.find((x) => x.id === id) || D.categories[0];
    $$('button', tabs).forEach((b) => b.setAttribute('aria-selected', b.dataset.cat === c.id));
    panel.innerHTML = `
      <div class="cat-intro">
        <div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div>
        <span class="count">${c.products.length} products</span>
      </div>
      <div class="prod-grid">${c.products.map((p) => `
        <article class="prod" data-name="${esc(p.n)}" style="border-top:3px solid ${c.color}">
          <div class="prod-top"><h4>${esc(p.n)}</h4>${tagOf(p) ? `<span class="cas">${esc(tagOf(p))}</span>` : ''}</div>
          <dl>
            <dt>${esc(L.g)}</dt><dd>${esc(p.g)}</dd>
            <dt>${esc(L.p)}</dt><dd>${esc(p.p)}</dd>
            <dt>${esc(L.b)}</dt><dd>${esc(p.b)}</dd>
          </dl>
          <div class="prod-foot"><span>Price: <b>on request / ${esc(p.u)}</b></span><button class="btn btn-primary" data-quote="${esc(p.n)}">Get Quote</button></div>
        </article>`).join('')}
      </div>`;
  }
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) renderCat(b.dataset.cat); });
  renderCat(D.categories[0].id);

  function gotoProduct(name) {
    const p = all.find((x) => x.n === name);
    if (!p) return;
    renderCat(p.cat.id);
    const card = $$('.prod', panel).find((el) => el.dataset.name === name);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
    }
  }

  /* ---------- Search with suggestions ---------- */
  const input = $('#search');
  const sug = $('#suggest');
  let active = -1;
  function showSuggest() {
    const q = input.value.trim().toLowerCase();
    if (!q) { sug.hidden = true; return; }
    const hits = everything
      .filter((p) => (p.n + ' ' + tagOf(p) + ' ' + p.b + ' ' + p.cat.name + ' ' + (p.pageShort || '')).toLowerCase().includes(q))
      .sort((a, b) => (a.page === PAGE ? 0 : 1) - (b.page === PAGE ? 0 : 1))
      .slice(0, 10);
    active = -1;
    sug.innerHTML = hits.length
      ? hits.map((p) => p.page === PAGE
        ? `<li role="option" data-goto="${esc(p.n)}">${esc(p.n)}<small>${esc(p.cat.short)}</small></li>`
        : `<li role="option" data-href="${esc(p.file)}?p=${encodeURIComponent(p.n)}">${esc(p.n)}<small>${esc(p.pageShort)} › ${esc(p.cat.short)}</small></li>`).join('')
      : `<li data-quote="${esc(input.value.trim())}">Not listed? Request "${esc(input.value.trim())}"<small>We will source it</small></li>`;
    sug.hidden = false;
  }
  input.addEventListener('input', showSuggest);
  input.addEventListener('focus', showSuggest);
  input.addEventListener('keydown', (e) => {
    const items = $$('li', sug);
    if (sug.hidden || !items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((li, i) => li.classList.toggle('active', i === active));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      (items[active] || items[0]).click();
    } else if (e.key === 'Escape') { sug.hidden = true; }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) sug.hidden = true; });

  /* ---------- Clusters, industries, explore, footer ---------- */
  $('#clusters').innerHTML = D.clusters.map((c) =>
    `<article class="cluster"><h3>${esc(c.name)}</h3><p>${esc(c.type)}</p><small>${esc(c.buys)}</small></article>`).join('');

  const inds = V.buyers || [
    ['Textiles', 'Dyeing & processing', 'TX', '#1f6fff'], ['Pharma', 'APIs & formulations', 'PH', '#7b5cff'],
    ['Paints & Inks', 'Coatings, adhesives', 'PI', '#e8505b'], ['Plastics', 'Pipes, film, moulding', 'PL', '#00b3a4'],
    ['Agro', 'Fertilizer & crop care', 'AG', '#2fa84f'], ['Infra', 'Roads & construction', 'IN', '#f28c28'],
    ['Ceramics', 'Morbi tile cluster', 'CR', '#0c2552'], ['Water', 'ETPs & municipal', 'WT', '#0aa2e8'],
    ['Detergents', 'Soaps & cleaners', 'DT', '#c2410c']
  ];
  $('#industries').innerHTML = inds.map(([n, s, a, c]) =>
    `<div class="ind" data-abbr="${a}" style="background:linear-gradient(150deg,${c},${c}cc)">${n}<small>${s}</small></div>`).join('');

  $('#exploreCols').innerHTML = D.categories.map((c) => `
    <div><h4>${esc(c.short)}</h4>
      ${c.products.slice(0, 5).map((p) => `<button data-goto="${esc(p.n)}">${esc(p.n)}</button>`).join('')}
      <button class="all" data-cat-open="${c.id}">View all ${c.products.length} →</button>
    </div>`).join('');

  const footCats = $('#footCats');
  if (footCats) footCats.innerHTML = D.categories.map((c) => `<button data-cat-open="${c.id}">${esc(c.short)}</button>`).join('');
  $('#productList').innerHTML = all.map((p) => `<option value="${esc(p.n)}">`).join('');

  /* ---------- Contact links ---------- */
  const k = D.contact;
  const waLink = (text) => `https://wa.me/${k.whatsapp}?text=${encodeURIComponent(text)}`;
  $$('[data-wa]').forEach((a) => { a.href = waLink(V.waText || 'Hello Chemaero, I want to enquire about chemicals.'); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-mail]').forEach((a) => { a.href = `mailto:${k.email}`; a.textContent = k.email; });
  $$('[data-tel]').forEach((a) => { a.href = `tel:${k.phone.replace(/\s/g, '')}`; a.textContent = k.phone; });
  $$('[data-li]').forEach((a) => { a.href = k.linkedIn; });
  $$('[data-ig]').forEach((a) => { a.href = k.instagram; });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Modal (buyer quote / supplier signup) ---------- */
  const modal = $('#modal');
  const form = $('#quoteForm');
  let lastFocus = null;
  function openModal(mode, product) {
    lastFocus = document.activeElement;
    const seller = mode === 'seller';
    $('#modalTitle').textContent = seller ? 'Become a Chemaero supplier' : 'Request a quote';
    $('#modalSub').textContent = seller
      ? 'Tell us what you manufacture or import. Our team will call you to list your products.'
      : "Tell us what you need. We reply with today's landed price, usually within a few hours.";
    form.mode.value = seller ? 'seller' : 'buyer';
    form.product.previousSibling.textContent = seller ? 'Products you supply' : 'Product';
    form.qty.previousSibling.textContent = seller ? 'Monthly capacity' : 'Quantity';
    if (product) form.product.value = product;
    $('#cityField').value = form.city.value || locSel.value;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    (product ? form.qty : form.product).focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  let via = 'wa';
  $$('[data-via]', form).forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const seller = f.mode === 'seller';
    const lines = [
      seller ? 'NEW SUPPLIER ENQUIRY - Chemaero' : 'NEW RFQ - Chemaero',
      `${seller ? 'Products' : 'Product'}: ${f.product}`,
      `${seller ? 'Capacity' : 'Quantity'}: ${f.qty}`,
      `Name: ${f.name}`, `Company: ${f.company}`, `Phone: ${f.phone}`, `City: ${f.city}`,
      f.notes ? `Notes: ${f.notes}` : ''
    ].filter(Boolean).join('\n');
    if (via === 'mail') {
      location.href = `mailto:${k.email}?subject=${encodeURIComponent((seller ? 'Supplier enquiry: ' : 'RFQ: ') + f.product)}&body=${encodeURIComponent(lines)}`;
    } else {
      window.open(waLink(lines), '_blank', 'noopener');
    }
    closeModal();
  });

  /* ---------- Global click delegation ---------- */
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-quote]');
    if (q) { openModal('buyer', q.dataset.quote); sug.hidden = true; return; }
    const o = e.target.closest('[data-open-quote]');
    if (o) { openModal(o.dataset.openQuote); nav.classList.remove('open'); return; }
    const h = e.target.closest('[data-href]');
    if (h) { location.href = h.dataset.href; return; }
    const g = e.target.closest('[data-goto]');
    if (g) { gotoProduct(g.dataset.goto); sug.hidden = true; input.value = ''; return; }
    const c = e.target.closest('[data-cat-open]');
    if (c) { renderCat(c.dataset.catOpen); $('#categories').scrollIntoView({ behavior: 'smooth' }); }
  });

  /* ---------- Mobile nav ---------- */
  const nav = $('#nav');
  const burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

  /* ---------- Count-up stats ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target; const target = +el.dataset.count; let n = 0;
    const step = () => { n += Math.max(1, Math.ceil(target / 30)); el.textContent = Math.min(n, target); if (n < target) requestAnimationFrame(step); };
    step(); io.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach((el) => io.observe(el));

  /* ---------- Arrived from search on another page (?p=Product) ---------- */
  const qs = new URLSearchParams(location.search);
  const wanted = qs.get('p');
  if (wanted) setTimeout(() => gotoProduct(wanted), 250);
  // ?c=categoryId opens that tab (used by the photo tiles on the home page)
  const wantedCat = qs.get('c');
  if (!wanted && wantedCat && D.categories.some((c) => c.id === wantedCat)) {
    renderCat(wantedCat);
    setTimeout(() => $('#categories').scrollIntoView(), 50);
  }

  /* ---------- Home hero: rotate category photos + search hint, like OfBusiness ---------- */
  const layers = $$('.hero-img');
  const slides = PAGE === 'chemicals'
    ? Object.values(VERT).filter((v) => v.img).map((v) => ({ img: imgUrl(v.img, 1600), name: v.short }))
    : [];
  if (slides.length > 1 && layers.length === 2 && !reduceMotion) {
    slides.slice(1).forEach((s) => { const im = new Image(); im.src = s.img; });
    let idx = 0;
    let front = 0;
    setInterval(() => {
      if (document.hidden) return;
      idx = (idx + 1) % slides.length;
      const back = 1 - front;
      layers[back].style.backgroundImage = `url('${slides[idx].img}')`;
      layers[back].classList.add('is-on');
      layers[front].classList.remove('is-on');
      front = back;
      if (document.activeElement !== input && !input.value) input.placeholder = `Search ${slides[idx].name.toLowerCase()} products...`;
    }, 5000);
  }
})();
