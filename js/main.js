/* =============================================
   HIGHWISH — MAIN JAVASCRIPT
   ============================================= */

'use strict';

/* ============ PWA Service Worker ============ */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[HW] SW registered:', reg.scope))
      .catch(err => console.warn('[HW] SW failed:', err));
  });
}

/* ============ Page Loader ============ */
function initLoader() {
  const loader = document.querySelector('.page-loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 600);
  });
}

/* ============ Navbar Scroll ============ */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ============ Mobile Menu ============ */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  if (!hamburger || !mobileMenu) return;

  const toggle = (open) => {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    if (overlay) overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggle(!mobileMenu.classList.contains('open')));
  if (overlay) overlay.addEventListener('click', () => toggle(false));

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
}

/* ============ Hero Slider ============ */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let autoTimer;

  const goTo = (idx) => {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };

  const startAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  };

  // Dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });

  // Arrow buttons
  const prevBtn = document.querySelector('.hero-arrow-prev');
  const nextBtn = document.querySelector('.hero-arrow-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  // Touch/swipe support
  let touchStartX = 0;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
    }, { passive: true });
  }

  // Init
  slides[0].classList.add('active');
  if (dots[0]) dots[0].classList.add('active');
  startAuto();

  // Pause on hover
  if (hero) {
    hero.addEventListener('mouseenter', () => clearInterval(autoTimer));
    hero.addEventListener('mouseleave', startAuto);
  }
}

/* ============ Scroll Reveal ============ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ============ Timeline Reveal ============ */
function initTimeline() {
  const items = document.querySelectorAll('.tl-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(el => observer.observe(el));
}

/* ============ Product Page: Tabs ============ */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ============ Product Page: Gallery ============ */
function initGallery() {
  const thumbs = document.querySelectorAll('.g-thumb');
  const mainWrap = document.getElementById('gallery-main-content');
  if (!thumbs.length) return;

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const src = thumb.dataset.src;
      const alt = thumb.dataset.alt || '';
      if (src && mainWrap) {
        mainWrap.innerHTML = `<img src="${src}" alt="${alt}" style="max-width:100%;max-height:100%;object-fit:contain">`;
      }
    });
  });
}

/* ============ Product Gallery Zoom ============ */
function initImageZoom() {
  const gallery = document.querySelector('.gallery-main');
  if (!gallery) return;

  const SCALE = 2.4;

  gallery.addEventListener('mousemove', (e) => {
    const img = gallery.querySelector('img');
    if (!img) return;
    const rect = gallery.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
  });

  gallery.addEventListener('mouseenter', () => {
    const img = gallery.querySelector('img');
    if (img) img.style.transform = `scale(${SCALE})`;
  });

  gallery.addEventListener('mouseleave', () => {
    const img = gallery.querySelector('img');
    if (!img) return;
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  });
}

/* ============ Wishlist Toggle ============ */
function initWishlist() {
  document.querySelectorAll('.card-wishlist').forEach(btn => {
    // Load from localStorage
    const id = btn.closest('[data-watch-id]')?.dataset.watchId;
    if (id) {
      const wished = JSON.parse(localStorage.getItem('hw-wishlist') || '[]');
      if (wished.includes(id)) btn.classList.add('liked');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      btn.classList.toggle('liked');
      const watchId = btn.closest('[data-watch-id]')?.dataset.watchId;
      if (watchId) {
        let wished = JSON.parse(localStorage.getItem('hw-wishlist') || '[]');
        if (btn.classList.contains('liked')) {
          wished = [...new Set([...wished, watchId])];
        } else {
          wished = wished.filter(i => i !== watchId);
        }
        localStorage.setItem('hw-wishlist', JSON.stringify(wished));
      }
      // Bounce animation
      btn.style.transform = 'scale(1.3)';
      setTimeout(() => btn.style.transform = '', 200);
    });
  });
}

/* ============ Filters (Products Page) ============ */
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.watch-card[data-brand]');
  const countEl = document.querySelector('.filters-count');
  if (!filterBtns.length) return;

  let activeBrand = 'all';
  let activeCategory = 'all';

  const updateCards = () => {
    let visible = 0;
    cards.forEach(card => {
      const brand = card.dataset.brand || '';
      const category = card.dataset.category || '';
      const showBrand = activeBrand === 'all' || brand === activeBrand;
      const showCat = activeCategory === 'all' || category === activeCategory;
      const show = showBrand && showCat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (countEl) countEl.textContent = `${visible} reloj${visible !== 1 ? 'es' : ''}`;
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const val = btn.dataset.filter;
      // Deactivate sibling buttons in same group
      document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (group === 'brand') activeBrand = val;
      if (group === 'category') activeCategory = val;
      updateCards();
    });
  });

  updateCards();
}

/* ============ Counter Animation (Stats) ============ */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============ Active Nav Link ============ */
function initActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ============ Newsletter Form ============ */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input && input.value.includes('@')) {
      showToast('¡Suscripción exitosa! Bienvenido a HighWish.');
      input.value = '';
    } else {
      showToast('Por favor ingresa un email válido.', 'error');
    }
  });
}

/* ============ Toast ============ */
function showToast(msg, type = 'success') {
  const existing = document.querySelector('.hw-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'hw-toast';
  toast.style.cssText = `
    position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(80px);
    background:${type === 'error' ? '#c0392b' : 'var(--bg-secondary)'};
    border:1px solid ${type === 'error' ? '#e74c3c' : 'var(--border-gold)'};
    color:var(--white);padding:0.9rem 1.6rem;border-radius:var(--r-full);
    font-size:0.85rem;z-index:99999;transition:transform 0.4s ease;
    white-space:nowrap;box-shadow:0 10px 40px rgba(0,0,0,0.5);
    font-family:var(--font-sans);
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

/* ============ PWA Install Prompt ============ */
function initPWAPrompt() {
  let deferredPrompt;
  const prompt = document.querySelector('.pwa-prompt');
  if (!prompt) return;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // Show prompt after 4 seconds
    setTimeout(() => prompt.classList.add('show'), 4000);
  });

  const installBtn = prompt.querySelector('.pwa-install-btn');
  const closeBtn = prompt.querySelector('.pwa-close-btn');

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      prompt.classList.remove('show');
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') showToast('HighWish instalada correctamente.');
        deferredPrompt = null;
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      prompt.classList.remove('show');
      sessionStorage.setItem('hw-pwa-dismissed', '1');
    });
  }

  window.addEventListener('appinstalled', () => {
    prompt.classList.remove('show');
    showToast('HighWish instalada. ¡Bienvenido!');
  });
}

/* ============ Smooth Card Click ============ */
function initCardLinks() {
  document.querySelectorAll('.watch-card[data-href]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-wishlist, .card-actions, .btn')) return;
      window.location.href = card.dataset.href;
    });
  });
}

/* ============ Back to Top ============ */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 600 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 600 ? 'all' : 'none';
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============ Watch Face Animation ============ */
function initWatchFaces() {
  const now = new Date();
  const hours = now.getHours() % 12;
  const minutes = now.getMinutes();
  const hourDeg = hours * 30 + minutes * 0.5;
  const minDeg = minutes * 6;

  document.querySelectorAll('.whand-h').forEach(h => {
    const base = parseFloat(h.dataset.offset || 0);
    h.style.transform = `rotate(${hourDeg + base}deg)`;
  });
  document.querySelectorAll('.whand-m').forEach(m => {
    const base = parseFloat(m.dataset.offset || 0);
    m.style.transform = `rotate(${minDeg + base}deg)`;
  });
}

/* ============ Render Watch Card HTML ============ */
function renderWatchCard(watch, opts = {}) {
  const { showBrand = true } = opts;
  const discount = watch.originalPrice
    ? Math.round((1 - watch.price / watch.originalPrice) * 100)
    : null;

  const cardImg = watch.img
    ? `<div class="card-img"><img src="${watch.img}" alt="${watch.name}" loading="lazy"></div>`
    : `<div class="card-img card-img-ph"><div class="watch-placeholder brand-${watch.brand}">
        <div class="wface">
          <div class="wstrap-top"></div><div class="whand-h"></div><div class="whand-m"></div>
          <div class="wdot"></div>
          <span class="wface-brand">${watch.brandName}</span>
          <span class="wface-model">${watch.model}</span>
          <div class="wstrap-bot"></div>
        </div>
      </div></div>`;

  const soldOut = watch.inStock === false;

  return `
    <div class="watch-card${soldOut ? ' watch-card-soldout' : ''}" data-watch-id="${watch.id}" data-brand="${watch.brand}" data-category="${watch.category}"
         data-href="product.html?id=${watch.id}">
      ${watch.badge ? `<div class="card-badge ${watch.badgeStyle}">${watch.badge}</div>` : ''}
      <button class="card-wishlist" aria-label="Guardar en favoritos">
        <i class="fa-regular fa-heart"></i>
      </button>
      ${cardImg}
      ${soldOut ? `<div class="card-soldout-overlay"><span>Agotado</span></div>` : ''}
      <div class="card-body">
        ${showBrand ? `<p class="card-brand">${watch.brandName}</p>` : ''}
        <h3 class="card-name">${watch.name}</h3>
        <p class="card-sub">${watch.subtitle}</p>
        <div class="stars-row">
          <div class="stars">${renderStars(watch.rating)}</div>
          <span class="rating-num">${watch.rating}</span>
          <span class="rating-cnt">(${watch.ratingCount})</span>
        </div>
        <div class="card-footer">
          <div class="price-wrap">
            <span class="price-now">${fmtCOP(watch.price)}</span>
            ${watch.originalPrice ? `<span class="price-was">${fmtCOP(watch.originalPrice)}</span>` : ''}
          </div>
          <div class="card-actions">
            <a href="product.html?id=${watch.id}" class="btn ${soldOut ? 'btn-outline' : 'btn-primary'} btn-sm"${soldOut ? ' style="opacity:0.5;pointer-events:none"' : ''}>
              ${soldOut ? 'Agotado' : 'Ver <i class="fa-solid fa-arrow-right"></i>'}
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ============ Render Featured Watches ============ */
function renderFeaturedWatches() {
  const container = document.getElementById('featured-watches');
  if (!container) return;
  // Featured: best rated watches (exclude hidden)
  const featured = [...WATCHES].filter(w => !w.hidden).sort((a, b) => b.rating - a.rating).slice(0, 3);
  container.innerHTML = featured.map(w => renderWatchCard(w)).join('');
  initWishlist();
  initCardLinks();
  initWatchFaces();
}

/* ============ Render All Products ============ */
function renderAllProducts() {
  const container = document.getElementById('all-watches');
  if (!container) return;
  container.innerHTML = WATCHES.filter(w => !w.hidden).map(w => renderWatchCard(w)).join('');
  initFilters();
  initWishlist();
  initCardLinks();
  initWatchFaces();
  // Update count
  const countEl = document.querySelector('.filters-count');
  if (countEl) countEl.textContent = `${WATCHES.length} relojes`;
}

/* ============ Render Product Detail ============ */
function renderProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) { window.location.href = 'products.html'; return; }

  const watch = getWatchById(id);
  if (!watch) { window.location.href = 'products.html'; return; }

  // Page title
  document.title = `${watch.name} — HighWish`;

  // Breadcrumb
  const bcName = document.getElementById('bc-watch-name');
  const bcBrand = document.getElementById('bc-watch-brand');
  if (bcName) bcName.textContent = watch.name;
  if (bcBrand) { bcBrand.textContent = watch.brandName; bcBrand.href = `products.html?brand=${watch.brand}`; }

  // Brand badge
  const brandBadge = document.getElementById('prod-brand-badge');
  if (brandBadge) brandBadge.textContent = watch.brandName;

  // Model
  const modelTag = document.getElementById('prod-model');
  if (modelTag) modelTag.textContent = `Ref. ${watch.model}`;

  // Title
  const title = document.getElementById('prod-title');
  if (title) title.textContent = watch.name;

  // Subtitle
  const sub = document.getElementById('prod-sub');
  if (sub) sub.textContent = watch.subtitle;

  // Rating
  const ratingRow = document.getElementById('prod-rating');
  if (ratingRow) ratingRow.innerHTML = `
    <div class="stars">${renderStars(watch.rating)}</div>
    <span class="rating-num">${watch.rating} / 5</span>
    <span class="rating-cnt">(${watch.ratingCount} reseñas)</span>
  `;

  // Sold out state on product page
  if (watch.inStock === false) {
    const ctaRow = document.querySelector('.prod-cta-row');
    if (ctaRow) {
      ctaRow.innerHTML = `<div style="padding:1rem 1.25rem;background:var(--warm);border:1px solid var(--border-dark);color:var(--text-2);font-family:var(--font-sans);font-size:0.9rem;display:flex;align-items:center;gap:0.6rem">
        <i class="fa-solid fa-ban" style="color:var(--text-3)"></i> Este reloj está agotado actualmente.
      </div>`;
    }
  }

  // Price
  const priceEl = document.getElementById('prod-price');
  if (priceEl) priceEl.innerHTML = fmtCOP(watch.price);
  const priceWas = document.getElementById('prod-price-was');
  if (priceWas) {
    if (watch.originalPrice) {
      const disc = Math.round((1 - watch.price / watch.originalPrice) * 100);
      priceWas.innerHTML = `${fmtCOP(watch.originalPrice)} <span class="prod-discount">-${disc}% OFF</span>`;
    } else {
      priceWas.style.display = 'none';
    }
  }

  // Features
  const featsEl = document.getElementById('prod-features');
  if (featsEl) {
    featsEl.innerHTML = watch.features.map(f => `
      <div class="prod-feat">
        <i class="fa-solid ${f.icon} prod-feat-icon"></i>
        <div class="prod-feat-text">
          <strong>${f.title}</strong>
          ${f.text}
        </div>
      </div>
    `).join('');
  }

  // Description
  const descEl = document.getElementById('prod-desc');
  if (descEl) descEl.textContent = watch.description;

  // Specs
  const specsEl = document.getElementById('prod-specs');
  if (specsEl) {
    specsEl.innerHTML = '<table class="specs-tbl">' +
      Object.entries(watch.specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('') +
      '</table>';
  }

  // Warranty
  const warEl = document.getElementById('prod-warranty-text');
  if (warEl) warEl.textContent = watch.warranty;

  // Gallery
  const galleryMain = document.getElementById('gallery-main-content');
  const galleryThumbs = document.getElementById('gallery-thumbs');
  const imgs = watch.images && watch.images.length ? watch.images : (watch.img ? [watch.img] : []);

  if (galleryMain) {
    if (imgs.length) {
      galleryMain.innerHTML = `<img src="${imgs[0]}" alt="${watch.name}" style="max-width:100%;max-height:100%;object-fit:contain">`;
    } else {
      galleryMain.innerHTML = `
        <div class="watch-placeholder brand-${watch.brand}">
          <div class="wface">
            <div class="wstrap-top"></div>
            <div class="whand-h"></div>
            <div class="whand-m"></div>
            <div class="wdot"></div>
            <span class="wface-brand">${watch.brandName}</span>
            <span class="wface-model">${watch.model}</span>
            <div class="wstrap-bot"></div>
          </div>
        </div>`;
    }
  }

  if (galleryThumbs) {
    if (imgs.length > 1) {
      galleryThumbs.innerHTML = imgs.map((src, i) => `
        <div class="g-thumb ${i === 0 ? 'active' : ''}" data-src="${src}" data-alt="${watch.name}">
          <div class="g-thumb-inner">
            <img src="${src}" alt="${watch.name}" style="width:100%;height:100%;object-fit:cover">
          </div>
        </div>
      `).join('');
      galleryThumbs.style.display = '';
    } else {
      galleryThumbs.style.display = 'none';
    }
  }

  // Reviews
  renderReviews(watch);

  // Related products
  const relatedEl = document.getElementById('related-watches');
  if (relatedEl) {
    const related = getRelated(watch);
    relatedEl.innerHTML = related.map(w => renderWatchCard(w)).join('');
  }

  // Warranty note
  const warnoteEl = document.getElementById('prod-warranty-note');
  if (warnoteEl) warnoteEl.textContent = watch.warranty;

  // Init interactions
  initWishlist();
  initCardLinks();
  initWatchFaces();
  initTabs();
  initGallery();
  initImageZoom();
}

/* ============ Render Reviews ============ */
function renderReviews(watch) {
  // Rating bars
  const barsEl = document.getElementById('rev-bars');
  if (barsEl) {
    const total = watch.ratingCount;
    barsEl.innerHTML = [5,4,3,2,1].map(star => {
      const pct = Math.round((watch.ratingBreakdown[star] || 0));
      return `
        <div class="rev-bar-row">
          <span>${star} <i class="fa-solid fa-star" style="color:var(--gold);font-size:0.7rem"></i></span>
          <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>`;
    }).join('');
  }

  const scoreEl = document.getElementById('rev-score');
  if (scoreEl) scoreEl.textContent = watch.rating.toFixed(1);
  const starsEl = document.getElementById('rev-score-stars');
  if (starsEl) starsEl.innerHTML = renderStars(watch.rating);
  const totalEl = document.getElementById('rev-total');
  if (totalEl) totalEl.textContent = `Basado en ${watch.ratingCount} reseñas`;

  // Review cards
  const reviewsEl = document.getElementById('reviews-list');
  if (reviewsEl) {
    reviewsEl.innerHTML = watch.reviews.map(r => `
      <div class="review-card">
        <div class="rev-head">
          <div class="rev-author">
            <div class="rev-avatar">${r.initials}</div>
            <div>
              <div class="rev-name">${r.author}</div>
              <div class="rev-date">${r.date}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap">
            <div class="stars">${renderStars(r.rating)}</div>
            ${r.verified ? '<span class="rev-verified"><i class="fa-solid fa-check"></i> Compra verificada</span>' : ''}
          </div>
        </div>
        <p class="rev-text">${r.text}</p>
      </div>
    `).join('');
  }
}

/* ============ Brand Pages ============ */
function renderBrandPage(brandId) {
  const brand = BRAND_INFO[brandId];
  if (!brand) return;

  const watches = getWatchesByBrand(brandId);
  const container = document.getElementById('brand-watches');
  if (container) {
    container.innerHTML = watches.map(w => renderWatchCard(w, { showBrand: false })).join('');
    initWishlist();
    initCardLinks();
    initWatchFaces();
  }

  // Timeline
  const tlContainer = document.getElementById('brand-timeline');
  if (tlContainer && brand.timeline) {
    tlContainer.innerHTML = brand.timeline.map(item => `
      <div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-year">${item.year}</div>
        <h4 class="tl-title">${item.title}</h4>
        <p class="tl-text">${item.text}</p>
      </div>
    `).join('');
    initTimeline();
  }
}

/* ============ INIT ALL ============ */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initMobileMenu();
  initHeroSlider();
  initScrollReveal();
  initActiveNav();
  initNewsletter();
  initPWAPrompt();
  initCounters();
  initBackToTop();

  // Page-specific — strip .html so both /products and /products.html match
  const raw  = window.location.pathname.split('/').pop() || 'index';
  const page = raw.replace(/\.html$/i, '') || 'index';

  if (page === 'index')       renderFeaturedWatches();
  if (page === 'products')    renderAllProducts();
  if (page === 'product')     renderProductDetail();
  if (page === 'brand-casio') renderBrandPage('casio');
  if (page === 'brand-curren')renderBrandPage('curren');
  if (page === 'brand-gforce')renderBrandPage('gforce');
});
