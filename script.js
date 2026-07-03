/* =====================================================
   El Tapatio of Rock Falls — interactions
   ===================================================== */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = "2026";

  /* ============================================================
     MENU DATA
     Real dish names drawn from El Tapatio of Rock Falls listings
     and reviews. Prices intentionally omitted (call for current
     pricing) — descriptions are representative of the kitchen.
     ============================================================ */
  const MENU = [
    { section: 'Tacos', items: [
      { name: 'Tacos al Pastor', desc: 'Our signature — marinated pork tacos with fresh cilantro, onion and homemade salsa.' },
      { name: 'Street Tacos', desc: 'Soft corn tortillas with your choice of meat, onion and cilantro, the classic way.' },
      { name: 'Tacos de Carne Asada', desc: 'Grilled steak tacos with pico de gallo, served with rice and beans.' },
      { name: 'Crispy Beef Tacos', desc: 'Golden shells with seasoned ground beef, lettuce, tomato and cheese.' },
      { name: 'Shrimp Tacos', desc: 'Grilled shrimp with lettuce, tomato and a squeeze of lime.' },
    ]},
    { section: 'Burritos', items: [
      { name: 'Burrito Grande', desc: 'Our famous oversized burrito — meat, beans and rice, smothered in sauce and cheese. Come hungry.' },
      { name: 'Burrito Colorado', desc: 'A house favorite, rolled and topped with rich red sauce and melted cheese.' },
      { name: 'Steak Burrito', desc: 'Grilled steak with rice, beans and pico, wrapped in a warm flour tortilla.' },
      { name: 'Vegetarian Burrito', desc: 'Beans, rice, cheese and fresh vegetables, made to order.' },
    ]},
    { section: 'Fajitas', items: [
      { name: 'Chicken Fajitas', desc: 'Grilled chicken with peppers and onions, served sizzling with tortillas and the fixings.' },
      { name: 'Steak Fajitas', desc: 'Tender grilled steak with peppers and onions, guacamole, sour cream, rice and beans.' },
      { name: 'Fajitas Mixtas', desc: 'Steak, chicken and shrimp together on one sizzling platter.' },
      { name: 'Veggie Fajitas', desc: 'Grilled bell peppers, onions, mushrooms and zucchini, hot off the grill.' },
    ]},
    { section: 'From the Kitchen', items: [
      { name: 'Pollo Sinaloa', desc: 'Grilled chicken breast in a creamy sauce, served with rice and warm tortillas.' },
      { name: 'Carne Asada', desc: 'Grilled steak with grilled onions, rice, beans and guacamole salad.' },
      { name: 'Enchiladas Verdes', desc: 'Chicken enchiladas in tangy green salsa with cheese, sour cream and onions.' },
      { name: 'Chile Relleno', desc: 'Roasted poblano stuffed with cheese, lightly battered and topped with ranchero sauce.' },
      { name: 'Quesadilla Mexicana', desc: 'Flour tortilla stuffed with cheese and your choice of grilled meat.' },
    ]},
    { section: 'Starters', items: [
      { name: 'Queso Fundido', desc: 'Melted cheese with chorizo, served with warm tortillas.' },
      { name: 'Shrimp Cocktail', desc: 'Chilled shrimp in a zesty tomato cocktail with avocado and lime.' },
      { name: 'Loaded Nachos', desc: 'Crispy chips piled with cheese, beans, jalapeños and your choice of meat.' },
      { name: 'Guacamole & Chips', desc: 'Fresh-made guacamole with warm tortilla chips.' },
    ]},
    { section: 'From the Bar', items: [
      { name: 'House Margarita', desc: 'Frozen or on the rocks, made promptly — the ones guests call top-notch.' },
      { name: 'Fruit Margaritas', desc: 'Strawberry, mango and more, fresh and refreshing.' },
      { name: 'Mexican Cervezas', desc: 'Ice-cold bottles and drafts to pair with your plate.' },
      { name: 'Horchata & Jarritos', desc: 'Traditional cinnamon rice horchata and Mexican sodas.' },
    ]},
  ];

  /* ---------- Build menu tabs + panels ---------- */
  const tabsEl = document.getElementById('menuTabs');
  const panelsEl = document.getElementById('menuPanels');
  if (tabsEl && panelsEl) {
    MENU.forEach((group, i) => {
      const id = 'mp-' + i;

      const tab = document.createElement('button');
      tab.className = 'menu__tab' + (i === 0 ? ' is-active' : '');
      tab.textContent = group.section;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      tab.setAttribute('aria-controls', id);
      tabsEl.appendChild(tab);

      tab.tabIndex = i === 0 ? 0 : -1;

      const panel = document.createElement('div');
      panel.className = 'menu__panel' + (i === 0 ? ' is-active' : '');
      panel.id = id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('tabindex', '0');
      if (i !== 0) panel.hidden = true;

      const list = document.createElement('div');
      list.className = 'menu__items';
      group.items.forEach((it) => {
        const item = document.createElement('div');
        item.className = 'menu__item';
        const desc = it.desc ? `<p class="menu__item-desc">${it.desc}</p>` : '';
        item.innerHTML = `
          <div class="menu__item-head">
            <span class="menu__item-name">${it.name}</span>
            <span class="menu__dots" aria-hidden="true"></span>
          </div>
          ${desc}`;
        list.appendChild(item);
      });
      panel.appendChild(list);
      panelsEl.appendChild(panel);

      tab.addEventListener('click', () => activateTab(i));
    });

    const allTabs = () => Array.from(tabsEl.querySelectorAll('.menu__tab'));
    function activateTab(idx, focus) {
      const tabs = allTabs();
      const panels = panelsEl.querySelectorAll('.menu__panel');
      tabs.forEach((t, j) => {
        const on = j === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p, j) => {
        const on = j === idx;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
      const active = tabs[idx];
      if (active) {
        active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        if (focus) active.focus();
      }
    }

    // Keyboard arrow navigation (WAI-ARIA tablist pattern)
    tabsEl.addEventListener('keydown', (e) => {
      const tabs = allTabs();
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); activateTab(next, true); }
    });
  }

  /* ---------- Build reviews (real guest sentiment) ---------- */
  const REVIEWS = [
    { stars: 5, quote: 'Burrito grande ain\'t no joke!', author: 'Local guest', source: 'Rock Falls' },
    { stars: 5, quote: 'The tacos al pastor are bursting with flavor, and the homemade salsas add a delightful kick.', author: 'Sauk Valley diner', source: 'Review' },
    { stars: 5, quote: 'Outstanding portions and drinks — the margaritas last throughout the meal.', author: 'Returning regular', source: 'Review' },
    { stars: 4, quote: 'A must-visit for real Mexican food. Warm, welcoming, and always generous.', author: 'Rock Falls local', source: 'Review' },
  ];
  const revWrap = document.getElementById('reviewsWrapper');
  if (revWrap) {
    REVIEWS.forEach((r) => {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      slide.innerHTML = `
        <blockquote class="review">
          <div class="review__stars" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
          <p class="review__quote">${r.quote}</p>
          <footer><div class="review__author">${r.author}</div><div class="review__source">${r.source}</div></footer>
        </blockquote>`;
      revWrap.appendChild(slide);
    });
  }

  /* ============================================================
     NAV solidify + overlay
     ============================================================ */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add('is-solid');
      else nav.classList.remove('is-solid');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const toggle = document.getElementById('navToggle');
  const overlay = document.getElementById('overlayMenu');
  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
  };
  if (toggle && overlay) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        const first = overlay.querySelector('a');
        if (first) first.focus();
      }
    });
    overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ============================================================
     Lenis smooth scroll
     ============================================================ */
  let lenis = null;
  if (!prefersReduced && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  // anchor links -> lenis or native
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#' || id === '#top') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ============================================================
     GSAP reveals + parallax + counters
     ============================================================ */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    if (!prefersReduced) {
      // hero parallax
      gsap.to('.hero__img', {
        yPercent: 14, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // signature image parallax drift
      gsap.utils.toArray('.sig__img img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: img.closest('.sig__row'), start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }
  }

  /* ---------- IntersectionObserver reveals ---------- */
  const revealEls = [];
  document.querySelectorAll('.story__text, .story__media, .sig__copy, .sig__img, .feature, .visit__info, .visit__map, .banner__inner, .menu__head, .sig__head, .features__head')
    .forEach((el) => { el.classList.add('reveal'); revealEls.push(el); });
  document.querySelectorAll('.sig__img').forEach((el) => el.classList.add('reveal-img'));

  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.reveal-img').forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
    document.querySelectorAll('.reveal-img').forEach((el) => io.observe(el));
  }

  /* ---------- Stat counters ---------- */
  const counters = document.querySelectorAll('.stat__num[data-count]');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) { el.textContent = target.toFixed(decimals) + suffix; return; }
    const dur = 1400; const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ============================================================
     Swipers
     ============================================================ */
  if (typeof Swiper !== 'undefined') {
    new Swiper('.gallery__swiper', {
      slidesPerView: 'auto', spaceBetween: 18, centeredSlides: false, grabCursor: true,
      navigation: { nextEl: '.gallery__swiper .swiper-button-next', prevEl: '.gallery__swiper .swiper-button-prev' },
      pagination: { el: '.gallery__swiper .swiper-pagination', clickable: true },
      breakpoints: { 768: { spaceBetween: 28 } },
    });

    new Swiper('.reviews__swiper', {
      slidesPerView: 1, spaceBetween: 40, loop: REVIEWS.length > 1,
      autoplay: prefersReduced ? false : { delay: 5500, disableOnInteraction: false },
      pagination: { el: '.reviews__pag', clickable: true },
    });
  }
})();
