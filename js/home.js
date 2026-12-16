/* Homepage: features and articles, built from the index pages so they stay current. */
(function () {
  'use strict';
  var lead = document.getElementById('lead-feature');
  if (!lead) return;

  function page(url) {
    return fetch(url).then(function (r) { return r.text(); })
      .then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); });
  }
  function part(el, sel) { var n = el.querySelector(sel); return n ? n.innerHTML : ''; }
  function reveal(root) { if (window.anfReveal) window.anfReveal(root); }
  /* Pull the story's own summary and length. */
  function detail(href, dekEl, timeEl) {
    page(href).then(function (d) {
      var body = d.querySelector('.article-body, .feature-body');
      var meta = d.querySelector('meta[name="description"]');
      if (dekEl && meta) dekEl.textContent = meta.content;
      if (timeEl && body) timeEl.textContent = ' · ' + Math.max(1, Math.round(body.textContent.trim().split(/\s+/).length / 230)) + ' min read';
    }).catch(function () {});
  }

  page('features.html').then(function (doc) {
    var hero = document.querySelector('.hero-read');
    var skip = hero ? hero.getAttribute('href') : '';
    var items = Array.prototype.filter.call(doc.querySelectorAll('a.story-card'), function (c) {
      return c.getAttribute('href') !== skip && c.querySelector('img');
    }).slice(0, 4);
    var grid = document.getElementById('featured-grid');
    items.forEach(function (c, i) {
      var href = c.getAttribute('href'), img = c.querySelector('img');
      var el = document.createElement('a');
      el.href = href;
      el.className = 'story-card will-appear' + (i ? ' d' + i : ' lead-feature');
      el.innerHTML =
        '<div class="story-card-img-wrap"><img src="' + img.getAttribute('src') + '" alt="' + (img.getAttribute('alt') || '') + '" loading="lazy"></div>' +
        '<div class="story-card-body"><p class="story-card-cat">' + part(c, '.story-card-cat') + '</p>' +
        '<h3 class="story-card-title">' + part(c, '.story-card-title') + '</h3>' +
        (i ? '' : '<p class="dek"></p>') +
        '<p class="story-card-name">' + part(c, '.story-card-name') + '<span class="rt"></span></p>' +
        (i ? '' : '<p style="margin-top:28px"><span class="read-link">Read the feature</span></p>') + '</div>';
      (i ? grid : lead).appendChild(el);
      detail(href, el.querySelector('.dek'), el.querySelector('.rt'));
    });
    reveal(lead.parentNode);
  }).catch(function () {});

  page('articles.html').then(function (doc) {
    var rows = Array.prototype.slice.call(doc.querySelectorAll('a.article-row'), 0, 6);
    var list = document.getElementById('latest-articles-list');
    var first = document.getElementById('lead-article');
    rows.forEach(function (r, i) {
      var href = r.getAttribute('href'), img = r.querySelector('img');
      var el = document.createElement('a');
      el.href = href;
      el.className = (i ? 'story-item' : 'story-lead') + ' will-appear';
      el.style.display = 'block';
      el.innerHTML =
        (!i && img ? '<img src="' + img.getAttribute('src') + '" alt="" loading="lazy">' : '') +
        '<p class="story-card-cat">' + part(r, '.article-row-cat') + '<span class="rt"></span></p>' +
        '<h3>' + part(r, '.article-row-title') + '</h3>' +
        (i ? '' : '<p class="dek">' + part(r, '.article-row-excerpt') + '</p><span class="read-link">Read the article</span>');
      (i ? list : first).appendChild(el);
      detail(href, null, el.querySelector('.rt'));
    });
    reveal(list.parentNode);
  }).catch(function () {});
})();
