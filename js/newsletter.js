
/* ── The Near Future Weekly: one call to action everywhere ── */
(function () {
  'use strict';
  var HEAD = 'The Near Future Weekly.';
  var SUB = 'Every Monday: Detroit\'s young builders, plus the grants, programs and deadlines open right now. Free.';
  function run() {
    var h = document.querySelector('.anf-news-head'); if (h) h.textContent = HEAD;
    var sb = document.querySelector('.anf-news-sub'); if (sb) sb.textContent = SUB;
    var ok = document.getElementById('anf-news-success'); if (ok) ok.textContent = 'You\'re in. See you Monday.';
    var btn = document.querySelector('.anf-news-btn'); if (btn) btn.innerHTML = 'Get it &rarr;';
    var follow = document.querySelector('.anf-follow');
    if (!follow || document.getElementById('anf-weekly-inline')) return;
    if (!document.getElementById('anf-weekly-css')) {
      var st = document.createElement('style'); st.id = 'anf-weekly-css';
      st.textContent = '.anf-weekly{max-width:720px;margin:72px auto 0;padding:44px var(--pad,24px);border:0.5px solid var(--fg-dim);background:var(--fg-faint);text-align:center}' +
        '.anf-weekly-eyebrow{font-size:9px;font-weight:600;letter-spacing:.35em;text-transform:uppercase;color:var(--fg-mid);margin-bottom:14px}' +
        '.anf-weekly-head{font-family:var(--font-serif);font-size:clamp(24px,3.2vw,34px);font-weight:700;line-height:1.1;letter-spacing:-.02em;margin-bottom:12px}' +
        '.anf-weekly-sub{font-size:14px;font-weight:300;line-height:1.7;color:var(--fg-mid);max-width:520px;margin:0 auto 22px}' +
        '.anf-weekly form{display:flex;gap:10px;max-width:460px;margin:0 auto;flex-wrap:wrap}' +
        '.anf-weekly input[type=email]{flex:1 1 220px;background:transparent;border:.5px solid rgba(245,243,238,.3);color:var(--fg);padding:14px 16px;font-family:var(--font-sans);font-size:14px}' +
        '.anf-weekly button{background:var(--fg);color:#080808;border:none;padding:14px 22px;font-size:10px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;cursor:pointer;font-family:var(--font-sans)}' +
        '.anf-weekly-ok{display:none;font-size:14px;color:var(--fg);margin-top:4px}';
      document.head.appendChild(st);
    }
    var box = document.createElement('section');
    box.className = 'anf-weekly'; box.id = 'anf-weekly-inline';
    box.innerHTML = '<p class="anf-weekly-eyebrow">The Near Future Weekly</p>' +
      '<h2 class="anf-weekly-head">Meet the next builder before everyone else does.</h2>' +
      '<p class="anf-weekly-sub">' + SUB + '</p>' +
      '<form name="newsletter-signup" method="POST"><input type="hidden" name="form-name" value="newsletter-signup">' +
      '<input type="hidden" name="source" value="story-' + location.pathname.split('/').pop().replace('.html','') + '">' +
      '<input type="email" name="email" placeholder="your@email.com" required autocomplete="email"><button type="submit">Get it &rarr;</button></form>' +
      '<p class="anf-weekly-ok">You\'re in. See you Monday.</p>';
    follow.parentNode.insertBefore(box, follow);
    var f = box.querySelector('form');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(f)).toString() })
        .then(function () { f.style.display = 'none'; box.querySelector('.anf-weekly-ok').style.display = 'block';
          try { localStorage.setItem('anf_newsletter', '1'); } catch (x) {} })
        .catch(function () { f.querySelector('button').textContent = 'Try again'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* ═══════════════════════════════════════════════════
   A NEAR FUTURE — Newsletter Signup Card
   Self-contained: injects CSS + HTML if not present.
   Any page only needs: <script src="…/js/newsletter.js" defer></script>
   Shows after 5s OR 25% scroll (stories: 75% scroll), submits to Netlify Forms.
══════════════════════════════════════════════════ */

(function () {
  'use strict';

  var STORE_KEY = 'anf_newsletter';

  /* ── Already dismissed or subscribed? Bail early ── */
  try { if (localStorage.getItem(STORE_KEY)) return; } catch (e) {}

  /* ── Derive base path from script src ── */
  var basePath = (function () {
    var scripts = document.getElementsByTagName('script');
    for (var i = 0; i < scripts.length; i++) {
      if (scripts[i].src && scripts[i].src.indexOf('newsletter.js') > -1) {
        return scripts[i].src.replace(/js\/newsletter\.js[^]*$/, '');
      }
    }
    // fallback: guess from pathname depth
    var depth = (window.location.pathname.match(/\//g) || []).length;
    return depth > 1 ? '../' : './';
  })();

  /* ── Inject CSS if not already linked ── */
  if (!document.querySelector('link[href*="newsletter.css"]')) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = basePath + 'css/newsletter.css';
    document.head.appendChild(link);
  }

  /* ── Inject card HTML if not already in DOM ── */
  if (!document.getElementById('anf-news-card')) {
    var wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<div class="anf-news-card" id="anf-news-card">' +
        '<button class="anf-news-close" id="anf-news-close" aria-label="Close">&times;</button>' +
        '<p class="anf-news-eyebrow">A Near Future</p>' +
        '<h2 class="anf-news-head">The Near Future Weekly.</h2>' +
        '<p class="anf-news-sub">Every Monday: Detroit\'s young builders, plus the grants, programs and deadlines open right now. Free.</p>' +
        '<form class="anf-news-form" id="anf-news-form" name="newsletter-signup" method="POST" data-netlify="true" netlify-honeypot="bot-field">' +
          '<input type="hidden" name="form-name" value="newsletter-signup">' +
          '<input type="hidden" name="bot-field">' +
          '<input type="email" class="anf-news-input" id="anf-news-email" name="email" placeholder="your@email.com" required autocomplete="email">' +
          '<button type="submit" class="anf-news-btn">Join &rarr;</button>' +
        '</form>' +
        '<p class="anf-news-error" id="anf-news-error"></p>' +
        '<p class="anf-news-success" id="anf-news-success">You\'re in. See you Monday.</p>' +
      '</div>';
    document.body.appendChild(wrapper.firstChild);
  }

  var card      = document.getElementById('anf-news-card');
  var closeBtn  = document.getElementById('anf-news-close');
  var form      = document.getElementById('anf-news-form');
  var emailInp  = document.getElementById('anf-news-email');
  var successEl = document.getElementById('anf-news-success');
  var errorEl   = document.getElementById('anf-news-error');

  if (!card) return;

  var shown = false;

  function showCard() {
    if (shown) return;
    shown = true;
    requestAnimationFrame(function () {
      card.classList.add('visible');
    });
  }

  function hideCard(permanent) {
    card.classList.remove('visible');
    if (permanent) {
      try { localStorage.setItem(STORE_KEY, '1'); } catch (e) {}
    }
  }

  /* ── Triggers: 5s timer and 25% scroll (stories: 75% scroll), exit intent ── */
  /* Story pages: never interrupt a read. Show only near the end. */
  var isStory = !!document.querySelector('.article-body, .feature-body');
  if (!isStory) setTimeout(showCard, 5000);

  window.addEventListener('scroll', function () {
    var pct = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
    if (pct > (isStory ? 0.75 : 0.25)) showCard();
  }, { passive: true });

  document.addEventListener('mouseleave', function (e) {
    if (e.clientY < 10) {
      showCard();
      card.classList.add('pulse');
      setTimeout(function () { card.classList.remove('pulse'); }, 450);
    }
  });

  /* ── Close ── */
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      hideCard(true);
    });
  }

  /* ── Form submission → Netlify Forms ── */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = emailInp ? emailInp.value.trim() : '';
      if (!email) return;

      var btn = form.querySelector('.anf-news-btn');
      if (btn) { btn.disabled = true; btn.textContent = '…'; }
      if (errorEl) errorEl.style.display = 'none';

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'newsletter-signup',
          email: email
        }).toString()
      })
        .then(function (res) {
          if (!res.ok) throw new Error('non-200');
          form.style.display = 'none';
          if (errorEl) errorEl.style.display = 'none';
          if (successEl) successEl.style.display = 'block';
          try { localStorage.setItem(STORE_KEY, 'subscribed'); } catch (e) {}
          setTimeout(function () { hideCard(false); }, 3200);
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = 'Join →'; }
          if (errorEl) {
            errorEl.textContent = 'Something went wrong — try again.';
            errorEl.style.display = 'block';
          }
        });
    });
  }

})();
