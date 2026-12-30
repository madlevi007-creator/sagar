/**
 * ==========================================================================
 * SAGAR FOOTWEAR & LUGGAGES — Interactive Frontend Controller
 * Pure Vanilla JavaScript (ES6+) · Zero dependencies · No fake checkout
 * ==========================================================================
 */

(() => {
  'use strict';

  // LocalStorage keys for persisting user's demo wishlist & enquiry bag
  const STORAGE_KEYS = {
    wishlist: 'sagar_demo_wishlist_v1',
    bag: 'sagar_demo_bag_v1'
  };

  const showcaseProducts = PRODUCTS.filter((p) => p.showcase);

  const state = {
    showcaseIndex: 0,
    showcaseColourIndex: 0,
    showcaseSize: null,
    activeFilter: 'all',
    activeSort: 'featured',
    searchQuery: '',
    wishlist: loadFromStorage(STORAGE_KEYS.wishlist, []),
    bag: loadFromStorage(STORAGE_KEYS.bag, []),
    modalProduct: null,
    modalColourIndex: 0,
    modalSize: null
  };

  // DOM helpers
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function formatINR(amount) {
    return `\u20B9 ${Number(amount).toLocaleString('en-IN')}`;
  }

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getMediaHTML(item, colourFilter = 'none') {
    if (item.image) {
      const filterStyle = colourFilter && colourFilter !== 'none' ? `style="filter:${colourFilter}"` : '';
      return `<img src="${item.image}" alt="${escapeHtml(item.alt || item.name)}" ${filterStyle} loading="lazy">`;
    }
    if (item.vectorType && STUDIO_VECTORS[item.vectorType]) {
      return STUDIO_VECTORS[item.vectorType];
    }
    return `<img src="hero-sneaker.jpg" alt="${escapeHtml(item.name)}" loading="lazy">`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function bumpBagIcon() {
    const btn = $('#openBagBtn');
    if (!btn) return;
    btn.classList.remove('animate-bump');
    void btn.offsetWidth; // trigger reflow
    btn.classList.add('animate-bump');
  }

  /* ========================================================================
     1. STORE CONFIG HYDRATION
     ======================================================================== */
  function hydrateStoreInfo() {
    const phoneEl = $('#storePhoneDisplay');
    const hoursEl = $('#storeHoursDisplay');
    const yearEl = $('#copyrightYear');
    const igEl = $('#instagramLinkPlaceholder');

    if (phoneEl) phoneEl.textContent = STORE_CONFIG.phoneDisplay;
    if (hoursEl) hoursEl.textContent = STORE_CONFIG.hoursDisplay;
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (igEl && STORE_CONFIG.instagramUrl) {
      igEl.href = STORE_CONFIG.instagramUrl;
      igEl.target = '_blank';
      igEl.rel = 'noopener noreferrer';
      igEl.lastChild.textContent = ' Follow on Instagram';
    }
  }

  /* ========================================================================
     2. AERO-DRIFT INSPIRED INTERACTIVE SHOWCASE
     ======================================================================== */
  function renderShowcaseThumbnails() {
    const container = $('#showcaseThumbnails');
    if (!container) return;

    container.innerHTML = showcaseProducts
      .map((product, idx) => {
        const isActive = idx === state.showcaseIndex;
        return `
          <button
            type="button"
            class="thumb-btn ${isActive ? 'active' : ''}"
            data-showcase-index="${idx}"
            role="tab"
            aria-selected="${isActive}"
            aria-label="Preview ${escapeHtml(product.name)}"
            title="${escapeHtml(product.name)}"
          >
            <img src="${product.image}" alt="${escapeHtml(product.name)}">
          </button>`;
      })
      .join('');

    $$('[data-showcase-index]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIdx = Number(btn.dataset.showcaseIndex);
        if (nextIdx === state.showcaseIndex) return;
        const direction = nextIdx > state.showcaseIndex ? 'next' : 'prev';
        switchShowcase(nextIdx, direction);
      });
    });
  }

  function switchShowcase(index, direction = 'next') {
    const total = showcaseProducts.length;
    state.showcaseIndex = (index + total) % total;
    state.showcaseColourIndex = 0;
    const product = showcaseProducts[state.showcaseIndex];
    state.showcaseSize = product.sizes[Math.min(2, product.sizes.length - 1)] || product.sizes[0];

    const imgEl = $('#showcaseMainImg');
    const backdropEl = $('#showcaseBackdropText');
    const infoEl = $('.showcase-info-left');
    const surfaceEl = $('#showcaseSurface');

    const switchClass = direction === 'prev' ? 'switching-prev' : 'switching';
    imgEl.classList.add(switchClass);
    backdropEl.classList.add('switching');
    infoEl.classList.add('switching');

    setTimeout(() => {
      surfaceEl.style.setProperty('--showcase-bg', product.themeBg || '#f3efe7');
      backdropEl.textContent = product.backdropWord || product.name.split(' ')[0].toUpperCase();

      $('#showcaseCurrentNum').textContent = String(state.showcaseIndex + 1).padStart(2, '0');
      $('#showcaseTotalNum').textContent = String(total).padStart(2, '0');
      $('#showcaseItemCode').textContent = product.code;
      $('#showcaseCategory').textContent = product.categoryLabel;
      $('#showcaseTitle').textContent = product.name;
      $('#showcaseDescription').textContent = product.description;
      $('#showcasePrice').textContent = formatINR(product.price);

      imgEl.src = product.image;
      imgEl.alt = product.alt || product.name;
      imgEl.style.filter = 'drop-shadow(0 28px 34px rgba(23, 23, 23, 0.16))';

      renderShowcaseColours(product);
      renderShowcaseSizes(product);
      updateShowcaseWishlistBtn();

      // Update thumbnail active state
      $$('#showcaseThumbnails .thumb-btn').forEach((btn, idx) => {
        const active = idx === state.showcaseIndex;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      requestAnimationFrame(() => {
        imgEl.classList.remove('switching', 'switching-prev');
        backdropEl.classList.remove('switching');
        infoEl.classList.remove('switching');
      });
    }, 220);
  }

  function renderShowcaseColours(product) {
    const wrap = $('#showcaseColours');
    const label = $('#showcaseSelectedColour');
    if (!wrap) return;

    const currentColour = product.colours[state.showcaseColourIndex] || product.colours[0];
    if (label) label.textContent = currentColour.name;

    wrap.innerHTML = product.colours
      .map(
        (c, idx) => `
          <button
            type="button"
            class="colour-swatch ${idx === state.showcaseColourIndex ? 'active' : ''}"
            data-colour-idx="${idx}"
            style="background-color: ${c.hex}"
            role="radio"
            aria-checked="${idx === state.showcaseColourIndex}"
            aria-label="${escapeHtml(c.name)}"
            title="${escapeHtml(c.name)}"
          ></button>`
      )
      .join('');

    $$('.colour-swatch', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.showcaseColourIndex = Number(btn.dataset.colourIdx);
        const chosen = product.colours[state.showcaseColourIndex];
        if (label) label.textContent = chosen.name;

        const imgEl = $('#showcaseMainImg');
        const baseShadow = 'drop-shadow(0 28px 34px rgba(23, 23, 23, 0.16))';
        imgEl.style.filter = chosen.filter && chosen.filter !== 'none'
          ? `${chosen.filter} ${baseShadow}`
          : baseShadow;

        $$('.colour-swatch', wrap).forEach((b, i) => {
          const active = i === state.showcaseColourIndex;
          b.classList.toggle('active', active);
          b.setAttribute('aria-checked', String(active));
        });
      });
    });
  }

  function renderShowcaseSizes(product) {
    const wrap = $('#showcaseSizes');
    const label = $('#showcaseSelectedSize');
    if (!wrap) return;

    if (!state.showcaseSize || !product.sizes.includes(state.showcaseSize)) {
      state.showcaseSize = product.sizes[Math.min(2, product.sizes.length - 1)] || product.sizes[0];
    }
    if (label) label.textContent = state.showcaseSize;

    wrap.innerHTML = product.sizes
      .map(
        (size) => `
          <button
            type="button"
            class="size-btn ${size === state.showcaseSize ? 'active' : ''}"
            data-size="${escapeHtml(size)}"
            role="radio"
            aria-checked="${size === state.showcaseSize}"
          >${escapeHtml(size)}</button>`
      )
      .join('');

    $$('.size-btn', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.showcaseSize = btn.dataset.size;
        if (label) label.textContent = state.showcaseSize;
        $$('.size-btn', wrap).forEach((b) => {
          const active = b.dataset.size === state.showcaseSize;
          b.classList.toggle('active', active);
          b.setAttribute('aria-checked', String(active));
        });
      });
    });
  }

  function updateShowcaseWishlistBtn() {
    const btn = $('#showcaseWishlistBtn');
    const product = showcaseProducts[state.showcaseIndex];
    if (!btn || !product) return;
    const saved = state.wishlist.includes(product.id);
    btn.classList.toggle('active', saved);
    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Save to wishlist');
  }

  function initShowcase() {
    if (!showcaseProducts.length) return;
    const initial = showcaseProducts[0];
    state.showcaseSize = initial.sizes[Math.min(2, initial.sizes.length - 1)] || initial.sizes[0];

    renderShowcaseThumbnails();
    $('#showcaseTotalNum').textContent = String(showcaseProducts.length).padStart(2, '0');
    renderShowcaseColours(initial);
    renderShowcaseSizes(initial);
    updateShowcaseWishlistBtn();

    $('#showcasePrevBtn').addEventListener('click', () => {
      switchShowcase(state.showcaseIndex - 1, 'prev');
    });

    $('#showcaseNextBtn').addEventListener('click', () => {
      switchShowcase(state.showcaseIndex + 1, 'next');
    });

    $('#showcaseWishlistBtn').addEventListener('click', () => {
      const product = showcaseProducts[state.showcaseIndex];
      toggleWishlist(product.id);
    });

    $('#showcaseAddBagBtn').addEventListener('click', () => {
      const product = showcaseProducts[state.showcaseIndex];
      const colour = product.colours[state.showcaseColourIndex]?.name || product.colours[0].name;
      addToBag(product.id, colour, state.showcaseSize);
    });

    $('#showcaseWhatsAppBtn').addEventListener('click', () => {
      const product = showcaseProducts[state.showcaseIndex];
      const colour = product.colours[state.showcaseColourIndex]?.name || product.colours[0].name;
      openWhatsAppEnquiry(buildSingleProductMessage(product, colour, state.showcaseSize));
    });

    // Keyboard navigation when showcase is visible
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (!$('#productModal').hidden || !$('#searchOverlay').hidden || !$('#whatsappModal').hidden) return;
      const section = $('#showcase');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.25;
      if (!inView) return;
      if (e.key === 'ArrowRight') switchShowcase(state.showcaseIndex + 1, 'next');
      if (e.key === 'ArrowLeft') switchShowcase(state.showcaseIndex - 1, 'prev');
    });
  }

  /* ========================================================================
     3. SHOP BY CATEGORY GRID
     ======================================================================== */
  function renderCategories() {
    const grid = $('#categoryGrid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map(
      (cat) => `
        <article class="category-card ${cat.wide ? 'featured-wide' : ''} reveal">
          <div class="category-media">
            ${getMediaHTML(cat)}
          </div>
          <div class="category-body">
            <h3 class="category-title">${escapeHtml(cat.title)}</h3>
            <p class="category-desc">${escapeHtml(cat.description)}</p>
            <button type="button" class="category-cta" data-category-explore="${cat.id}">
              Explore <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>`
    ).join('');

    $$('[data-category-explore]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilterAndScroll(btn.dataset.categoryExplore);
      });
    });
  }

  /* ========================================================================
     4. PRODUCT COLLECTION (FILTER, SEARCH, SORT)
     ======================================================================== */
  function getFilteredProducts() {
    let list = [...PRODUCTS];

    if (state.activeFilter !== 'all') {
      list = list.filter(
        (p) => p.category === state.activeFilter || (p.tags && p.tags.includes(state.activeFilter))
      );
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    switch (state.activeSort) {
      case 'new':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || Number(b.featured) - Number(a.featured));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'featured':
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.isNew) - Number(a.isNew));
        break;
    }

    return list;
  }

  function renderProducts() {
    const grid = $('#productGrid');
    const emptyState = $('#emptyState');
    const countEl = $('#resultsCount');
    const clearBtn = $('#clearFiltersBtn');
    if (!grid) return;

    const list = getFilteredProducts();
    const isFiltered = state.activeFilter !== 'all' || state.searchQuery.trim() !== '' || state.activeSort !== 'featured';

    if (countEl) {
      const label = list.length === 1 ? 'sample item' : 'sample items';
      countEl.textContent = `Showing ${list.length} ${label}`;
    }
    if (clearBtn) clearBtn.hidden = !isFiltered;

    if (!list.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }
    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = list
      .map((product) => {
        const isSaved = state.wishlist.includes(product.id);
        const badgeHTML = product.isNew
          ? '<span class="card-badge gold">New</span>'
          : product.featured
          ? '<span class="card-badge">Featured</span>'
          : '';
        const dotsHTML = product.colours
          .slice(0, 4)
          .map((c) => `<span class="mini-dot" style="background-color:${c.hex}" title="${escapeHtml(c.name)}"></span>`)
          .join('');
        const sizesSummary = product.sizes.length > 1
          ? `${product.sizes[0]} – ${product.sizes[product.sizes.length - 1]}`
          : product.sizes[0];

        return `
          <article class="product-card" data-product-id="${product.id}">
            <div class="product-media" data-open-product="${product.id}">
              ${badgeHTML}
              <button
                type="button"
                class="wishlist-card-btn ${isSaved ? 'active' : ''}"
                data-wishlist-toggle="${product.id}"
                aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}"
                aria-pressed="${isSaved}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              ${getMediaHTML(product)}
            </div>
            <div class="product-body">
              <span class="product-cat-label">${escapeHtml(product.categoryLabel)}</span>
              <h3 class="product-name">${escapeHtml(product.name)}</h3>
              <div class="product-price-row">
                <span class="product-price">${formatINR(product.price)}</span>
                <span class="product-sample-tag">Sample*</span>
              </div>
              <div class="product-meta-dots">
                <div class="mini-swatches" aria-label="Available colours">${dotsHTML}</div>
                <span class="mini-sizes">${escapeHtml(sizesSummary)}</span>
              </div>
              <div class="product-card-actions">
                <button type="button" class="card-btn card-btn-details" data-open-product="${product.id}">View Details</button>
                <button type="button" class="card-btn card-btn-wa" data-wa-product="${product.id}" aria-label="WhatsApp enquiry for ${escapeHtml(product.name)}" title="WhatsApp enquiry">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join('');

    // Wire events
    $$('[data-open-product]', grid).forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-wishlist-toggle]')) return;
        openProductModal(el.dataset.openProduct);
      });
    });

    $$('[data-wishlist-toggle]', grid).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wishlistToggle);
      });
    });

    $$('[data-wa-product]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = PRODUCTS.find((p) => p.id === btn.dataset.waProduct);
        if (!product) return;
        openWhatsAppEnquiry(buildSingleProductMessage(product, product.colours[0].name, product.sizes[0]));
      });
    });
  }

  function updateFilterChipUI() {
    $$('#filterTabs .filter-chip').forEach((chip) => {
      const active = chip.dataset.filter === state.activeFilter;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-selected', String(active));
    });
  }

  function applyFilterAndScroll(filter, sort = null) {
    state.activeFilter = filter;
    if (sort) {
      state.activeSort = sort;
      const sortEl = $('#sortSelect');
      if (sortEl) sortEl.value = sort;
    }
    updateFilterChipUI();
    renderProducts();
    closeMobileDrawer();
    const target = $('#collection');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetFilters() {
    state.activeFilter = 'all';
    state.activeSort = 'featured';
    state.searchQuery = '';
    const inlineInput = $('#inlineSearchInput');
    const sortEl = $('#sortSelect');
    if (inlineInput) inlineInput.value = '';
    if (sortEl) sortEl.value = 'featured';
    updateFilterChipUI();
    renderProducts();
  }

  function initCollectionControls() {
    $$('#filterTabs .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeFilter = chip.dataset.filter;
        updateFilterChipUI();
        renderProducts();
      });
    });

    $('#inlineSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });

    $('#sortSelect')?.addEventListener('change', (e) => {
      state.activeSort = e.target.value;
      renderProducts();
    });

    $('#clearFiltersBtn')?.addEventListener('click', resetFilters);
    $('#emptyResetBtn')?.addEventListener('click', resetFilters);

    // Header & footer category links
    $$('[data-filter-link], [data-footer-filter], [data-scroll-filter]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const filter = link.dataset.filterLink || link.dataset.footerFilter || link.dataset.scrollFilter;
        applyFilterAndScroll(filter);
      });
    });

    $$('[data-sort-link], [data-scroll-sort]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const sort = link.dataset.sortLink || link.dataset.scrollSort;
        applyFilterAndScroll('all', sort);
      });
    });
  }

  /* ========================================================================
     5. WISHLIST & ENQUIRY BAG (Local Demo State)
     ======================================================================== */
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    let added = false;
    if (idx === -1) {
      state.wishlist.push(productId);
      added = true;
    } else {
      state.wishlist.splice(idx, 1);
    }
    saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
    updateBadges();
    updateShowcaseWishlistBtn();
    updateModalWishlistBtn();
    renderProducts();
    renderWishlistDrawer();
    showToast(added ? 'Saved to your wishlist' : 'Removed from wishlist');
  }

  function addToBag(productId, colour, size) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenColour = colour || product.colours[0].name;
    const chosenSize = size || product.sizes[0];

    const existing = state.bag.find(
      (item) => item.productId === productId && item.colour === chosenColour && item.size === chosenSize
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ productId, colour: chosenColour, size: chosenSize, qty: 1 });
    }
    saveToStorage(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
    bumpBagIcon();
    showToast(`Added "${product.name}" to enquiry bag`);
  }

  function updateBagQty(idx, delta) {
    const item = state.bag[idx];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.bag.splice(idx, 1);
    }
    saveToStorage(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
  }

  function removeBagItem(idx) {
    state.bag.splice(idx, 1);
    saveToStorage(STORAGE_KEYS.bag, state.bag);
    updateBadges();
    renderBagDrawer();
  }

  function updateBadges() {
    const wlBadge = $('#wishlistBadge');
    const bagBadge = $('#bagBadge');
    const wlCount = state.wishlist.length;
    const bagCount = state.bag.reduce((sum, i) => sum + i.qty, 0);

    if (wlBadge) {
      wlBadge.textContent = String(wlCount);
      wlBadge.hidden = wlCount === 0;
    }
    if (bagBadge) {
      bagBadge.textContent = String(bagCount);
      bagBadge.hidden = bagCount === 0;
    }
  }

  function renderWishlistDrawer() {
    const body = $('#wishlistBody');
    const countEl = $('#wishlistDrawerCount');
    if (!body) return;

    const count = state.wishlist.length;
    if (countEl) countEl.textContent = `${count} saved ${count === 1 ? 'item' : 'items'}`;

    if (!count) {
      body.innerHTML = `<div class="drawer-empty"><p>Your wishlist is empty.</p><p>Tap the heart icon on any style to save it for your store visit.</p></div>`;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <div class="drawer-item">
            <div class="drawer-item-thumb">${getMediaHTML(p)}</div>
            <div>
              <h4 class="drawer-item-title">${escapeHtml(p.name)}</h4>
              <div class="drawer-item-meta">${escapeHtml(p.categoryLabel)}</div>
              <div class="drawer-item-bottom">
                <span class="drawer-item-price">${formatINR(p.price)}</span>
                <div style="display:flex;gap:10px;align-items:center;">
                  <button type="button" class="remove-link" style="color:#171717;" data-wl-move="${p.id}">Add to Bag</button>
                  <button type="button" class="remove-link" data-wl-remove="${p.id}">Remove</button>
                </div>
              </div>
            </div>
          </div>`;
      })
      .join('');

    $$('[data-wl-remove]', body).forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.wlRemove));
    });
    $$('[data-wl-move]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((item) => item.id === btn.dataset.wlMove);
        if (!p) return;
        addToBag(p.id, p.colours[0].name, p.sizes[0]);
      });
    });
  }

  function renderBagDrawer() {
    const body = $('#bagBody');
    const countEl = $('#bagDrawerCount');
    const totalEl = $('#bagTotalAmount');
    if (!body) return;

    const totalItems = state.bag.reduce((sum, i) => sum + i.qty, 0);
    if (countEl) countEl.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'} ready`;

    let total = 0;
    if (!state.bag.length) {
      body.innerHTML = `<div class="drawer-empty"><p>Your enquiry bag is empty.</p><p>Add footwear or luggage styles to send one combined WhatsApp enquiry to the Karur store.</p></div>`;
      if (totalEl) totalEl.textContent = formatINR(0);
      return;
    }

    body.innerHTML = state.bag
      .map((entry, idx) => {
        const p = PRODUCTS.find((item) => item.id === entry.productId);
        if (!p) return '';
        total += p.price * entry.qty;
        return `
          <div class="drawer-item">
            <div class="drawer-item-thumb">${getMediaHTML(p)}</div>
            <div>
              <h4 class="drawer-item-title">${escapeHtml(p.name)}</h4>
              <div class="drawer-item-meta">${escapeHtml(entry.colour)} &middot; ${escapeHtml(entry.size)}</div>
              <div class="drawer-item-bottom">
                <span class="drawer-item-price">${formatINR(p.price * entry.qty)}</span>
                <div style="display:flex;gap:8px;align-items:center;">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-bag-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-val">${entry.qty}</span>
                    <button type="button" class="qty-btn" data-bag-inc="${idx}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="remove-link" data-bag-del="${idx}" aria-label="Remove item">&times;</button>
                </div>
              </div>
            </div>
          </div>`;
      })
      .join('');

    if (totalEl) totalEl.textContent = formatINR(total);

    $$('[data-bag-dec]', body).forEach((btn) =>
      btn.addEventListener('click', () => updateBagQty(Number(btn.dataset.bagDec), -1))
    );
    $$('[data-bag-inc]', body).forEach((btn) =>
      btn.addEventListener('click', () => updateBagQty(Number(btn.dataset.bagInc), 1))
    );
    $$('[data-bag-del]', body).forEach((btn) =>
      btn.addEventListener('click', () => removeBagItem(Number(btn.dataset.bagDel)))
    );
  }

  /* ========================================================================
     6. PRODUCT DETAIL MODAL
     ======================================================================== */
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    state.modalProduct = product;
    state.modalColourIndex = 0;
    state.modalSize = product.sizes[0];

    $('#modalCategory').textContent = product.categoryLabel;
    $('#modalProductTitle').textContent = product.name;
    $('#modalPrice').textContent = `${formatINR(product.price)} (Sample placeholder)`;
    $('#modalDescription').textContent = product.description;

    renderModalMedia();
    renderModalColours();
    renderModalSizes();
    updateModalWishlistBtn();

    $('#productModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderModalMedia() {
    const product = state.modalProduct;
    if (!product) return;
    const colour = product.colours[state.modalColourIndex] || product.colours[0];
    $('#modalMediaWrap').innerHTML = getMediaHTML(product, colour.filter);
  }

  function renderModalColours() {
    const product = state.modalProduct;
    const wrap = $('#modalColours');
    const label = $('#modalSelectedColour');
    if (!product || !wrap) return;

    label.textContent = product.colours[state.modalColourIndex]?.name || product.colours[0].name;
    wrap.innerHTML = product.colours
      .map(
        (c, idx) => `
          <button
            type="button"
            class="colour-swatch ${idx === state.modalColourIndex ? 'active' : ''}"
            data-modal-colour="${idx}"
            style="background-color:${c.hex}"
            aria-label="${escapeHtml(c.name)}"
          ></button>`
      )
      .join('');

    $$('[data-modal-colour]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalColourIndex = Number(btn.dataset.modalColour);
        renderModalColours();
        renderModalMedia();
      });
    });
  }

  function renderModalSizes() {
    const product = state.modalProduct;
    const wrap = $('#modalSizes');
    const label = $('#modalSelectedSize');
    if (!product || !wrap) return;

    label.textContent = state.modalSize;
    wrap.innerHTML = product.sizes
      .map(
        (s) => `
          <button
            type="button"
            class="size-btn ${s === state.modalSize ? 'active' : ''}"
            data-modal-size="${escapeHtml(s)}"
          >${escapeHtml(s)}</button>`
      )
      .join('');

    $$('[data-modal-size]', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalSize = btn.dataset.modalSize;
        renderModalSizes();
      });
    });
  }

  function updateModalWishlistBtn() {
    const btn = $('#modalWishlistBtn');
    if (!btn || !state.modalProduct) return;
    const saved = state.wishlist.includes(state.modalProduct.id);
    btn.classList.toggle('active', saved);
    btn.setAttribute('aria-pressed', String(saved));
  }

  function closeProductModal() {
    $('#productModal').hidden = true;
    document.body.style.overflow = '';
  }

  /* ========================================================================
     7. WHATSAPP ENQUIRY HELPER
     ======================================================================== */
  function buildSingleProductMessage(product, colour, size) {
    return [
      `Hello ${STORE_CONFIG.name},`,
      `I would like to enquire about availability and current price for:`,
      ``,
      `• Item: ${product.name} (${product.categoryLabel})`,
      `• Colour: ${colour}`,
      `• Size: ${size}`,
      ``,
      `Location: ${STORE_CONFIG.location}`
    ].join('\n');
  }

  function buildBagMessage() {
    if (!state.bag.length) {
      return `Hello ${STORE_CONFIG.name}, I would like to enquire about footwear and luggage options available at your Jawahar Bazaar, Karur store.`;
    }
    const lines = state.bag.map((entry, i) => {
      const p = PRODUCTS.find((item) => item.id === entry.productId);
      if (!p) return null;
      return `${i + 1}. ${p.name} — ${entry.colour}, ${entry.size} (Qty: ${entry.qty})`;
    }).filter(Boolean);

    return [
      `Hello ${STORE_CONFIG.name},`,
      `I would like to check availability and current prices for the following items:`,
      ``,
      ...lines,
      ``,
      `I plan to visit your Jawahar Bazaar, Karur showroom.`
    ].join('\n');
  }

  function buildWishlistMessage() {
    if (!state.wishlist.length) {
      return `Hello ${STORE_CONFIG.name}, I would like to enquire about your footwear and luggage collection.`;
    }
    const lines = state.wishlist.map((id, i) => {
      const p = PRODUCTS.find((item) => item.id === id);
      return p ? `${i + 1}. ${p.name} (${p.categoryLabel})` : null;
    }).filter(Boolean);

    return [
      `Hello ${STORE_CONFIG.name},`,
      `Could you share availability and current prices for these saved items?`,
      ``,
      ...lines
    ].join('\n');
  }

  function openWhatsAppEnquiry(message) {
    const cleanPhone = (STORE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    // If a real store WhatsApp number is configured, open directly
    if (cleanPhone.length >= 10) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    // Otherwise show clean preview modal explaining placeholder phone
    $('#waMessagePreview').value = message;
    $('#openWaExternalBtn').href = waUrl;
    $('#whatsappModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeWhatsAppModal() {
    $('#whatsappModal').hidden = true;
    document.body.style.overflow = '';
  }

  /* ========================================================================
     8. SEARCH OVERLAY & DRAWERS
     ======================================================================== */
  function openSearchOverlay() {
    $('#searchOverlay').hidden = false;
    document.body.style.overflow = 'hidden';
    renderGlobalSearchResults($('#globalSearchInput').value);
    setTimeout(() => $('#globalSearchInput')?.focus(), 40);
  }

  function closeSearchOverlay() {
    $('#searchOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  function renderGlobalSearchResults(query) {
    const container = $('#globalSearchResults');
    if (!container) return;
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        )
      : PRODUCTS.slice(0, 5);

    if (!matches.length) {
      container.innerHTML = `<p style="color:#6b665e;padding:12px 0;">No products match "${escapeHtml(query)}".</p>`;
      return;
    }

    container.innerHTML = matches
      .map(
        (p) => `
          <button type="button" class="search-result-item" data-search-pick="${p.id}">
            <div class="search-result-thumb">${getMediaHTML(p)}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:700;font-size:0.92rem;">${escapeHtml(p.name)}</div>
              <div style="font-size:0.78rem;color:#6b665e;">${escapeHtml(p.categoryLabel)}</div>
            </div>
            <div style="font-weight:700;font-size:0.9rem;">${formatINR(p.price)}</div>
          </button>`
      )
      .join('');

    $$('[data-search-pick]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        closeSearchOverlay();
        openProductModal(btn.dataset.searchPick);
      });
    });
  }

  function openWishlistDrawer() {
    closeBagDrawer(false);
    renderWishlistDrawer();
    $('#sideDrawerBackdrop').hidden = false;
    $('#wishlistDrawer').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeWishlistDrawer(resetScroll = true) {
    $('#wishlistDrawer').hidden = true;
    if ($('#bagDrawer').hidden) {
      $('#sideDrawerBackdrop').hidden = true;
      if (resetScroll) document.body.style.overflow = '';
    }
  }

  function openBagDrawer() {
    closeWishlistDrawer(false);
    renderBagDrawer();
    $('#sideDrawerBackdrop').hidden = false;
    $('#bagDrawer').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBagDrawer(resetScroll = true) {
    $('#bagDrawer').hidden = true;
    if ($('#wishlistDrawer').hidden) {
      $('#sideDrawerBackdrop').hidden = true;
      if (resetScroll) document.body.style.overflow = '';
    }
  }

  function openMobileDrawer() {
    $('#mobileDrawerBackdrop').hidden = false;
    $('#mobileDrawer').hidden = false;
    $('#mobileMenuBtn').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    $('#mobileDrawer').hidden = true;
    $('#mobileDrawerBackdrop').hidden = true;
    $('#mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* ========================================================================
     9. SCROLL REVEAL & HEADER POLISH
     ======================================================================== */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const onScroll = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = $$('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     10. WIRE GLOBAL EVENTS & BOOT
     ======================================================================== */
  function initEvents() {
    // Search overlay
    $('#openSearchBtn')?.addEventListener('click', openSearchOverlay);
    $('#closeSearchBtn')?.addEventListener('click', closeSearchOverlay);
    $('#searchOverlay')?.addEventListener('click', (e) => {
      if (e.target === $('#searchOverlay')) closeSearchOverlay();
    });
    $('#globalSearchInput')?.addEventListener('input', (e) => {
      renderGlobalSearchResults(e.target.value);
    });
    $$('.quick-tag').forEach((tag) => {
      tag.addEventListener('click', () => {
        const val = tag.dataset.quickSearch;
        $('#globalSearchInput').value = val;
        renderGlobalSearchResults(val);
      });
    });

    // Wishlist & Bag drawers
    $('#openWishlistBtn')?.addEventListener('click', openWishlistDrawer);
    $('#closeWishlistBtn')?.addEventListener('click', () => closeWishlistDrawer());
    $('#openBagBtn')?.addEventListener('click', openBagDrawer);
    $('#closeBagBtn')?.addEventListener('click', () => closeBagDrawer());
    $('#sideDrawerBackdrop')?.addEventListener('click', () => {
      closeWishlistDrawer();
      closeBagDrawer();
    });

    $('#wishlistWhatsAppBtn')?.addEventListener('click', () => {
      closeWishlistDrawer();
      openWhatsAppEnquiry(buildWishlistMessage());
    });
    $('#bagWhatsAppBtn')?.addEventListener('click', () => {
      closeBagDrawer();
      openWhatsAppEnquiry(buildBagMessage());
    });
    $('#generalWhatsAppBtn')?.addEventListener('click', () => {
      openWhatsAppEnquiry(
        `Hello ${STORE_CONFIG.name}, I would like to enquire about footwear and luggage options available at your Jawahar Bazaar, Karur store.`
      );
    });

    // Mobile drawer
    $('#mobileMenuBtn')?.addEventListener('click', openMobileDrawer);
    $('#closeMobileDrawerBtn')?.addEventListener('click', closeMobileDrawer);
    $('#mobileDrawerBackdrop')?.addEventListener('click', closeMobileDrawer);
    $$('.mobile-nav-link').forEach((link) => {
      if (!link.dataset.filterLink && !link.dataset.sortLink) {
        link.addEventListener('click', closeMobileDrawer);
      }
    });

    // Product modal
    $('#closeProductModalBtn')?.addEventListener('click', closeProductModal);
    $('#productModal')?.addEventListener('click', (e) => {
      if (e.target === $('#productModal')) closeProductModal();
    });
    $('#modalAddBagBtn')?.addEventListener('click', () => {
      if (!state.modalProduct) return;
      const colour = state.modalProduct.colours[state.modalColourIndex]?.name || state.modalProduct.colours[0].name;
      addToBag(state.modalProduct.id, colour, state.modalSize);
    });
    $('#modalWhatsAppBtn')?.addEventListener('click', () => {
      if (!state.modalProduct) return;
      const colour = state.modalProduct.colours[state.modalColourIndex]?.name || state.modalProduct.colours[0].name;
      closeProductModal();
      openWhatsAppEnquiry(buildSingleProductMessage(state.modalProduct, colour, state.modalSize));
    });
    $('#modalWishlistBtn')?.addEventListener('click', () => {
      if (!state.modalProduct) return;
      toggleWishlist(state.modalProduct.id);
    });

    // WhatsApp preview modal
    $('#closeWaModalBtn')?.addEventListener('click', closeWhatsAppModal);
    $('#whatsappModal')?.addEventListener('click', (e) => {
      if (e.target === $('#whatsappModal')) closeWhatsAppModal();
    });
    $('#copyWaMessageBtn')?.addEventListener('click', async () => {
      const text = $('#waMessagePreview').value;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Enquiry message copied to clipboard');
      } catch {
        $('#waMessagePreview').select();
        document.execCommand('copy');
        showToast('Enquiry message copied');
      }
    });

    // Instagram placeholder note
    $('#instagramLinkPlaceholder')?.addEventListener('click', (e) => {
      if (!STORE_CONFIG.instagramUrl) {
        e.preventDefault();
        showToast('Add your Instagram URL in data.js to activate this link');
      }
    });

    // Escape closes active overlays/drawers
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!$('#whatsappModal').hidden) closeWhatsAppModal();
      else if (!$('#productModal').hidden) closeProductModal();
      else if (!$('#searchOverlay').hidden) closeSearchOverlay();
      else if (!$('#wishlistDrawer').hidden) closeWishlistDrawer();
      else if (!$('#bagDrawer').hidden) closeBagDrawer();
      else if (!$('#mobileDrawer').hidden) closeMobileDrawer();
    });
  }

  function init() {
    hydrateStoreInfo();
    renderCategories();
    renderProducts();
    initShowcase();
    initCollectionControls();
    initEvents();
    updateBadges();
    initScrollEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
