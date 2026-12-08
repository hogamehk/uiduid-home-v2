(function () {
  const catalog = Array.isArray(window.UIDUID_CATALOG) ? window.UIDUID_CATALOG : [];
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const meta = document.getElementById('resultsMeta');
  const search = document.getElementById('searchInput');
  const countEl = document.getElementById('productCount');
  const menuBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function faceHTML(item) {
    return `<div class="card-face face-${item.face}" aria-hidden="true">
      <span class="face-mark">${(item.region || '').slice(0, 2) || 'UID'}</span>
      <span class="face-title">${item.name.split('（')[0]}</span>
    </div>`;
  }

  function card(item) {
    return `<a class="product-card" href="${item.href}" target="_blank" rel="noopener">
      ${faceHTML(item)}
      <div class="product-info">
        <div class="product-top">
          <span class="pill">${item.tag || '點卡'}</span>
          <span class="region">${item.region || ''}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="hint">${item.priceHint || ''}</p>
        <p class="range">${item.range || ''}</p>
        <span class="cta">立即選購</span>
      </div>
    </a>`;
  }

  function render(q) {
    const query = (q || '').trim().toLowerCase();
    const list = !query
      ? catalog
      : catalog.filter((p) => `${p.name} ${p.search || ''} ${p.region || ''}`.toLowerCase().includes(query));
    if (countEl) countEl.textContent = String(list.length);
    if (meta) {
      meta.textContent = query
        ? `搜尋「${q.trim()}」：${list.length} 項`
        : `共 ${list.length} 項精選商品`;
    }
    if (!list.length) {
      grid.innerHTML = '';
      empty?.classList.add('show');
      return;
    }
    empty?.classList.remove('show');
    grid.innerHTML = list.map(card).join('');
  }

  search?.addEventListener('input', () => render(search.value));
  document.getElementById('searchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    render(search.value);
    document.getElementById('newSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  menuBtn?.addEventListener('click', () => {
    const open = mobileNav?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-filter') || '';
      if (search) search.value = key;
      render(key);
      document.getElementById('newSection')?.scrollIntoView({ behavior: 'smooth' });
      mobileNav?.classList.remove('open');
    });
  });

  render('');
})();
