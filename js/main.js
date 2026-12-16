/* ═══════════════════════════════════════════
   A NEAR FUTURE — main.js v1.0
════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── HAMBURGER NAV ──────────────────────
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer    = document.querySelector('.nav-drawer');
  const body      = document.body;

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close drawer when a link is tapped
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        hamburger.classList.remove('open');
        body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (drawer.classList.contains('open') &&
          !drawer.contains(e.target) &&
          !hamburger.contains(e.target)) {
        drawer.classList.remove('open');
        hamburger.classList.remove('open');
        body.style.overflow = '';
      }
    });
  }

  // ── CALENDAR LINK (added site-wide without rewriting every page) ──
  (function(){
    function add(container, tag){
      if (!container || container.querySelector('a[href*="calendar"]')) return;
      var after = container.querySelector('a[href*="articles"]:not([href*="articles/"])');
      var a = document.createElement('a'); a.href = '/calendar.html'; a.textContent = 'Calendar';
      if (tag === 'li') { var li = document.createElement('li'); li.appendChild(a); var ref = after && after.closest('li'); ref ? ref.after(li) : container.appendChild(li); }
      else { after ? after.after(a) : container.prepend(a); }
    }
    add(document.querySelector('.nav-links'));
    add(document.querySelector('.nav-drawer'));
    var fl = document.querySelector('.site-footer .footer-links'); add(fl, 'li');
  })();

  // ── ACTIVE NAV LINK ─────────────────────
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ── TICKER DUPLICATE (seamless loop) ────
  document.querySelectorAll('.ticker-track').forEach(track => {
    // Only duplicate once
    if (!track.dataset.duped) {
      track.innerHTML += track.innerHTML;
      track.dataset.duped = '1';
    }
  });

  // ── INTERSECTION OBSERVER — appear anim ─
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appeared');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.06,
    rootMargin: '0px 0px -32px 0px'
  });

  document.querySelectorAll('.will-appear').forEach(el => observer.observe(el));

  // ── CATEGORY FILTER TABS ─────────────────
  document.querySelectorAll('.cat-tabs').forEach(tabsEl => {
    tabsEl.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        tabsEl.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.cat;
        // Find the associated grid/list container
        const container = tabsEl.nextElementSibling;
        if (!container) return;

        container.querySelectorAll('[data-cat]').forEach(item => {
          const cats = (item.dataset.cat || '').split(/\s+/);
          if (cat === 'all' || cats.includes(cat)) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });

  // Open a category from the URL hash (e.g. features.html#music)
  const hashCat = decodeURIComponent((location.hash || '').slice(1)).toLowerCase();
  if (hashCat) {
    const tab = document.querySelector('.cat-tab[data-cat="' + hashCat + '"]');
    if (tab) {
      tab.click();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
      window.scrollTo({ top: tab.getBoundingClientRect().top + window.scrollY - navH - 24 });
    }
  }

  // ── SMOOTH SCROLL FOR ANCHOR LINKS ───────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── CONTACT FORM ──────────────────────────
  const form = document.querySelector('.nominate-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.form-btn');
      btn.textContent = 'Submitted — Thank You';
      btn.disabled = true;
      btn.style.opacity = '0.55';
      // In production, replace with fetch() to your form endpoint
    });
  }

});

/* ── READING + MOTION UPGRADE ─────────────────── */
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('appeared'); io.unobserve(e.target); }
    });
  }, { threshold: 0.06 });
  window.anfReveal = function (root) {
    root.querySelectorAll('.will-appear:not(.appeared)').forEach(function (el) {
      io ? io.observe(el) : el.classList.add('appeared');
    });
  };

  function run() {
    /* Headlines rise in word by word */
    var h1 = document.querySelector('.hero-headline, .article-hero h1, .feature-hero h1');
    if (h1 && !calm && !h1.children.length) {
      var words = h1.textContent.trim().split(/\s+/);
      h1.setAttribute('aria-label', words.join(' '));
      h1.classList.remove('will-appear');
      h1.textContent = '';
      words.forEach(function (w, i) {
        var outer = document.createElement('span'), inner = document.createElement('span');
        outer.className = 'word'; outer.setAttribute('aria-hidden', 'true');
        inner.textContent = w; inner.style.animationDelay = (0.08 + i * 0.055) + 's';
        outer.appendChild(inner); h1.appendChild(outer); h1.appendChild(document.createTextNode(' '));
      });
    }

    var body = document.querySelector('.article-body, .feature-body');
    if (!body) return;

    /* Reading time */
    var mins = Math.max(1, Math.round(body.textContent.trim().split(/\s+/).length / 230));
    var head = document.querySelector('.article-hero-inner, .feature-hero-content');
    if (head) {
      var t = document.createElement('p');
      t.className = 'read-time'; t.textContent = mins + ' min read';
      head.appendChild(t);
    }

    /* Progress line across the story */
    var bar = document.createElement('div');
    bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    function progress() {
      var r = body.getBoundingClientRect();
      var p = (window.innerHeight - r.top) / r.height;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY ? p : 0)) + ')';
    }
    window.addEventListener('scroll', progress, { passive: true });

    keepReading();
  }

  /* Three more stories at the end of every story */
  function keepReading() {
    var follow = document.querySelector('.anf-follow');
    if (!follow) return;
    var here = location.pathname.split('/').pop().replace('.html', '');
    var onFeature = !!document.querySelector('.feature-body');
    function load(url, sel) {
      return fetch('../' + url).then(function (r) { return r.text(); }).then(function (t) {
        return Array.prototype.slice.call(new DOMParser().parseFromString(t, 'text/html').querySelectorAll(sel));
      });
    }
    function slug(a) { return a.getAttribute('href').split('/').pop().replace('.html', ''); }
    /* the ones listed after this story first, then wrap to the newest */
    function next(list, n) {
      var i = list.map(slug).indexOf(here);
      var order = i < 0 ? list : list.slice(i + 1).concat(list.slice(0, i));
      return order.slice(0, n);
    }
    Promise.all([load('features.html', 'a.story-card'), load('articles.html', 'a.article-row')]).then(function (r) {
      var picks = next(r[0], onFeature ? 2 : 1).concat(next(r[1], onFeature ? 1 : 2));
      var box = document.createElement('section');
      box.className = 'keep-reading';
      box.innerHTML = '<h2>Keep reading</h2><div class="keep-grid"></div>';
      picks.forEach(function (c, i) {
        var img = c.querySelector('img');
        var title = c.querySelector('.story-card-title, .article-row-title');
        var cat = c.querySelector('.story-card-cat, .article-row-cat');
        var a = document.createElement('a');
        a.href = '../' + c.getAttribute('href');
        a.className = 'keep-card will-appear d' + (i + 1) + (img ? '' : ' keep-text');
        a.innerHTML = (img ? '<div class="keep-img"><img src="../' + img.getAttribute('src') + '" alt="" loading="lazy"></div>' : '') +
          '<p class="story-card-cat">' + (cat ? cat.innerHTML : '') + '</p><h3>' + (title ? title.innerHTML : '') + '</h3>';
        box.lastChild.appendChild(a);
      });
      follow.parentNode.insertBefore(box, follow);
      window.anfReveal(box);
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
