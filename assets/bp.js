// Black Pearl Épiceries — en-tête, pied de page et comportements communs à toutes les pages
(function () {
  var TEL = '07 73 36 07 02', TEL_URL = 'tel:+33773360702';
  var IG = 'https://www.instagram.com/blackpearlepicerie/', TT = 'https://www.tiktok.com/@blackpearlepicerie';
  var MAPS_V = 'https://www.google.com/maps/search/?api=1&query=8+rue+Maurice+Paillard+93430+Villetaneuse';
  var page = document.body.getAttribute('data-page') || '';
  var NAV = [
    ['villetaneuse.html', 'Villetaneuse', 'villetaneuse'],
    ['pierrefitte.html', 'Pierrefitte', 'pierrefitte'],
    ['catalogue.html', 'Catalogue', 'catalogue'],
    ['arrivage.html', "L'arrivage", 'arrivage'],
    ['infos.html', 'Infos', 'infos']
  ];

  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<radialGradient id="pg" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#B9A6FF"/><stop offset="1" stop-color="#3A2D74"/></radialGradient>' +
    '<clipPath id="dc"><circle cx="100" cy="98" r="72"/></clipPath></defs>' +
    '<symbol id="coin" viewBox="0 0 200 210">' +
    '<circle cx="100" cy="98" r="90" fill="#FFC233" stroke="#1B1530" stroke-width="7"/>' +
    '<circle cx="100" cy="98" r="72" fill="#1B1530"/>' +
    '<ellipse cx="70" cy="62" rx="58" ry="26" fill="#3A2D74" opacity=".7" transform="rotate(-30 70 62)" clip-path="url(#dc)"/>' +
    '<circle cx="100" cy="98" r="61" fill="none" stroke="#FFC233" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round"/>' +
    '<text x="100" y="121" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="70" fill="#FFC233" stroke="#1B1530" stroke-width="4" paint-order="stroke">BP</text>' +
    '<circle cx="100" cy="188" r="13" fill="url(#pg)" stroke="#1B1530" stroke-width="5"/></symbol>' +
    '<symbol id="play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#1B1530"/></symbol></svg>';

  function navLinks() {
    return NAV.map(function (n) {
      return '<a href="' + n[0] + '"' + (page === n[2] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('');
  }

  var top = document.getElementById('bp-top');
  if (top) {
    top.outerHTML = SPRITE +
      '<header class="top"><div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="Black Pearl Épiceries, accueil"><img src="assets/icons/logo-coin.webp?v=20261209a" alt="" aria-hidden="true" width="42" height="42"><b>BLACK <span>PEARL</span></b></a>' +
      '<nav class="nav" aria-label="Menu principal">' + navLinks() + '</nav>' +
      '<button class="theme-btn" type="button" aria-label="Passer en mode nuit">' +
      '<svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
      '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>' +
      '<a class="btn btn--gold" href="' + TEL_URL + '">Appeler <small>' + TEL + '</small></a>' +
      '<button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#1B1530" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '</div><nav class="menu" id="menu" aria-label="Menu mobile"><a href="index.html">Accueil</a>' + navLinks() +
      '<a href="' + IG + '" target="_blank" rel="noopener">Instagram</a><a href="' + TT + '" target="_blank" rel="noopener">TikTok</a></nav></header>';
  }

  // Jour / nuit : suit le téléphone, et le choix est retenu
  var themeBtn = document.querySelector('.theme-btn');
  function setThemeLabel() {
    if (themeBtn) themeBtn.setAttribute('aria-label', document.documentElement.dataset.theme === 'nuit' ? 'Passer en mode jour' : 'Passer en mode nuit');
  }
  if (!document.documentElement.dataset.theme) {
    document.documentElement.dataset.theme = 'jour';
  }
  setThemeLabel();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'nuit' ? 'jour' : 'nuit';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('bp-theme', t); } catch (e) {}
    setThemeLabel();
  });

  var foot = document.getElementById('bp-foot');
  if (foot) {
    foot.outerHTML =
      '<footer class="foot"><div class="wrap"><div class="grid">' +
      '<div><a class="brand" href="index.html" style="margin-bottom:12px"><img src="assets/icons/logo-coin.webp?v=20261209a" alt="" aria-hidden="true" width="42" height="42"><b>BLACK <span>PEARL</span></b></a>' +
      '<p>Épiceries de quartier ouvertes jour et nuit. Snacks US, boissons exotiques, canettes collector, arrivages chaque semaine.</p>' +
      '<div style="display:flex;gap:8px;margin-top:12px"><a class="btn btn--gold" href="' + TT + '" target="_blank" rel="noopener">TikTok</a><a class="btn" href="' + IG + '" target="_blank" rel="noopener">Instagram</a></div></div>' +
      '<div><h4>Villetaneuse</h4><ul><li>8 rue Maurice Paillard</li><li>93430 Villetaneuse</li><li><a href="' + TEL_URL + '">' + TEL + '</a></li><li>24h/24 · 7j/7</li></ul></div>' +
      '<div><h4>Pierrefitte</h4><ul><li>13 allée Jean Renoir</li><li>93380 Pierrefitte-sur-Seine</li><li>Ouverture mi-décembre</li></ul></div>' +
      '<div><h4>Infos</h4><ul><li><a href="catalogue.html">Le catalogue</a></li><li><a href="arrivage.html">L\'arrivage</a></li><li><a href="infos.html#faq">FAQ</a></li>' +
      '<li><a href="infos.html#equipage">Rejoindre l\'équipage</a></li><li><a href="infos.html#mentions">Mentions légales</a></li>' +
      '<li>@blackpearlepicerie</li></ul></div>' +
      '</div><p class="legal">L\'abus d\'alcool est dangereux pour la santé, à consommer avec modération. La vente d\'alcool est interdite aux mineurs de moins de 18 ans.</p>' +
      '<div class="credits"><span>© ' + new Date().getFullYear() + ' Black Pearl Épiceries · Villetaneuse · Pierrefitte</span>' +
      '<a href="https://byronlovestudio.com" target="_blank" rel="noopener">Réalisé par <b>Byron Love Studio</b></a></div></div></footer>' +
      '<nav class="dock" aria-label="Actions rapides">' +
      '<a href="' + MAPS_V + '" target="_blank" rel="noopener">Itinéraire</a>' +
      '<a class="main" href="' + TEL_URL + '">Appeler</a>' +
      '<a href="catalogue.html">Catalogue</a></nav>';
  }

  // Menu mobile
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // En-tête : ombre quand on défile, se cache en descendant / revient en remontant (mobile)
  var hdr = document.querySelector('.top');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle('scrolled', y > 8);
      var hide = y > 240 && y > lastY + 4 && !(menu && menu.classList.contains('open'));
      if (y < lastY - 4 || y < 240) hdr.classList.remove('hide');
      else if (hide) hdr.classList.add('hide');
    }
    lastY = y;
  }, { passive: true });

  // Vidéos : tant que le fichier n'existe pas, on affiche l'emplacement prévu
  window.BP_watchVideos = function (root) {
    (root || document).querySelectorAll('.vid').forEach(function (box) {
      if (box.dataset.watched) return;
      box.dataset.watched = '1';
      var v = box.querySelector('video');
      if (!v) { box.classList.add('missing'); return; }
      var sources = v.querySelectorAll('source');
      var last = sources[sources.length - 1] || v;
      last.addEventListener('error', function () { box.classList.add('missing'); });
      v.addEventListener('error', function () { box.classList.add('missing'); });
      // Vidéo pas encore préchargée : on vérifie qu'elle existe
      var url = (sources[0] && sources[0].getAttribute('src')) || v.getAttribute('src');
      if (url && v.getAttribute('preload') === 'none' && window.fetch) {
        fetch(url, { method: 'HEAD' }).then(function (r) { if (!r.ok) box.classList.add('missing'); })
          .catch(function () { box.classList.add('missing'); });
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
      // Les vidéos sans autoplay (shorts) se lancent au survol / au toucher
      if (!v.hasAttribute('autoplay') && !v.hasAttribute('data-autoplay')) {
        box.addEventListener('mouseenter', function () { v.play().catch(function () {}); });
        box.addEventListener('mouseleave', function () { v.pause(); });
        box.addEventListener('click', function () { v.paused ? v.play().catch(function () {}) : v.pause(); });
      }
    });
  };
  window.BP_watchVideos();

  // Heure en direct dans le titre d'accueil
  var clock = document.querySelector('[data-clock]');
  if (clock) {
    var d = new Date();
    clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  // Les vidéos ne tournent que quand elles sont à l'écran (batterie + fluidité)
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if ((v.hasAttribute('autoplay') || v.hasAttribute('data-autoplay')) && !REDUCE) v.play().catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.15 });
    window.BP_observeVideos = function (root) {
      (root || document).querySelectorAll('.vid video').forEach(function (v) {
        if (v.dataset.io) return; v.dataset.io = '1'; vio.observe(v);
      });
    };
    window.BP_observeVideos();
    var _watch = window.BP_watchVideos;
    window.BP_watchVideos = function (root) { _watch(root); window.BP_observeVideos(root); if (window.BP_fadeIn) window.BP_fadeIn(root); };
  }

  // Apparition au défilement (cartes, titres, tuiles), en cascade
  window.BP_reveal = function (root) {
    var sel = '.sec-head, .card, .rayon, .vid:not(.hero .vid), .chip, .social-card, .steps li, .stats, .cta-deliv, .more, .info-list li, .faq details, .badges';
    var els = [].slice.call((root || document).querySelectorAll(sel)).filter(function (el) { return !el.dataset.rv; });
    if (REDUCE || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add('in');
        io.unobserve(t);
        // une fois apparu, on rend la main aux effets de survol (sans délai)
        setTimeout(function () { t.classList.remove('rv', 'in'); t.style.removeProperty('--d'); },
          600 + (parseInt(t.style.getPropertyValue('--d'), 10) || 0));
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) {
      el.dataset.rv = '1';
      // décalage selon la position parmi les frères (effet cascade)
      var i = 0, s = el;
      while ((s = s.previousElementSibling) && i < 8) i++;
      el.style.setProperty('--d', (i * 60) + 'ms');
      el.classList.add('rv');
      io.observe(el);
    });
  };
  window.BP_reveal();

  // Pièce du héros : suit doucement la souris
  var coin = document.querySelector('.hero .coin');
  if (coin && !REDUCE && window.matchMedia('(hover: hover)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', function (e) {
      var r = this.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      coin.style.setProperty('--mx', (x * 18).toFixed(1) + 'px');
      coin.style.setProperty('--my', (y * 18).toFixed(1) + 'px');
      coin.style.setProperty('--rz', (-10 + x * 10).toFixed(1) + 'deg');
    });
  }

  // Barre de progression du défilement (fine ligne dorée)
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Vidéos et photos : fondu à l'arrivée (pas de flash noir)
  var fadeIn = function (root) {
    (root || document).querySelectorAll('.vid video:not([data-fi])').forEach(function (v) {
      v.dataset.fi = '1';
      var show = function () { v.classList.add('ready'); };
      if (v.readyState >= 2) show(); else { v.addEventListener('loadeddata', show); setTimeout(show, 1800); }
    });
    (root || document).querySelectorAll('.prod img:not([data-fi]), .rayon--img img:not([data-fi]), .mosaic img:not([data-fi])').forEach(function (im) {
      im.dataset.fi = '1';
      if (im.complete && im.naturalWidth) im.classList.add('ready');
      else { im.addEventListener('load', function () { im.classList.add('ready'); }); im.addEventListener('error', function () { im.classList.add('ready'); }); }
    });
  };
  fadeIn();
  window.BP_fadeIn = fadeIn;
  var _rv = window.BP_reveal;
  window.BP_reveal = function (root) { _rv(root); fadeIn(root); };

  // Chiffres qui comptent quand ils apparaissent (300+, 20…)
  if (!REDUCE && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target, m = el.textContent.match(/^(\d+)(.*)$/);
        if (!m) return;
        var to = +m[1], rest = m[2], t0 = performance.now();
        (function step(t) {
          var p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(to * e) + rest;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.stats .chip b').forEach(function (b) { if (/^\d+/.test(b.textContent)) cio.observe(b); });
  }

  // Effet « appui » au toucher sur mobile (retour visuel immédiat)
  document.addEventListener('touchstart', function (e) {
    var b = e.target.closest('.btn, .dock a, .rayon, .social-card, .tabs a, a.vid.short');
    if (!b) return;
    b.classList.add('tap');
    setTimeout(function () { b.classList.remove('tap'); }, 180);
  }, { passive: true });
})();

// Site installable comme une app (et pages déjà vues dispo sans réseau)
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}

// Compteur de visites (GoatCounter) : sans cookie, seulement en ligne, pas les pages privées
(function () {
  if (!/(^|\.)blackpearlepicerie\.com$/.test(location.hostname) || /^\/(stats|youry)/.test(location.pathname) || navigator.webdriver) return;
  // Les appareils de l'équipe (ceux qui ont ouvert la page de suivi) ne sont pas comptés
  try { if (localStorage.getItem('bp-moi')) return; } catch (e) {}
  function compter() {
    var page = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '') || '/';
    var venu = document.referrer.indexOf(location.origin) === 0 ? '' : document.referrer;
    var q = /[?&]utm_/.test(location.search) ? location.search : '';
    new Image().src = 'https://blackpearlepicerie.goatcounter.com/count?p=' + encodeURIComponent(page) + '&t=' + encodeURIComponent(document.title) +
      '&r=' + encodeURIComponent(venu) + '&q=' + encodeURIComponent(q) + '&s=' + [screen.width, screen.height, window.devicePixelRatio || 1].join(',') +
      '&rnd=' + Math.random().toString(36).slice(2, 8);
  }
  // Page préparée à l'avance par le navigateur : on attend qu'elle soit vraiment vue
  if (document.visibilityState === 'visible') compter();
  else document.addEventListener('visibilitychange', function vu() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', vu); compter();
  });
})();

// Cartes Google : chargées seulement quand on touche (RGPD)
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.map-load'); if (!b) return;
  var f = document.createElement('iframe');
  f.src = b.dataset.map; f.title = b.dataset.title || 'Carte'; f.loading = 'lazy';
  f.referrerPolicy = 'strict-origin-when-cross-origin'; f.allowFullscreen = true;
  b.replaceWith(f);
});

// Halo lumineux qui suit la souris (ordinateur, si les animations sont permises)
if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var halo = document.createElement('div'); halo.className = 'bp-halo'; halo.setAttribute('aria-hidden', 'true');
  document.body.appendChild(halo);
  var hraf = 0;
  window.addEventListener('pointermove', function (e) {
    if (hraf) return;
    hraf = requestAnimationFrame(function () {
      halo.style.setProperty('--hx', e.clientX + 'px'); halo.style.setProperty('--hy', e.clientY + 'px'); hraf = 0;
    });
  }, { passive: true });
}
