/* Vitrine de l'arrivage : les produits défilent tout seuls (pause au survol, glisse au doigt, flèches, points). */
(function () {
  var el = document.getElementById('vitrine');
  if (!el) return;
  var V = window.BP_VITRINE || [];
  if (!V.length) return;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var ver = el.getAttribute('data-v') || '';
  el.innerHTML =
    '<div class="vt-stage">' +
      V.map(function (p, i) {
        return '<article class="vt-slide' + (i === 0 ? ' on' : '') + '" style="--c:' + esc(p.c) + '" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          '<div class="vt-pic"><span class="vt-ring" aria-hidden="true"></span><span class="vt-glow" aria-hidden="true"></span>' +
          '<img src="images/produits/' + esc(p.img) + '.webp' + ver + '" alt="' + esc(p.nom) + '" decoding="async"></div>' +
          '<div class="vt-txt"><span class="mono vt-from">' + esc(p.de) + '</span>' +
          '<h2 class="vt-name">' + esc(p.nom) + '</h2>' +
          '<p class="vt-pitch">' + esc(p.txt) + '</p>' +
          '<span class="vt-tag">' + esc(p.tag) + '</span></div>' +
        '</article>';
      }).join('') +
    '</div>' +
    '<div class="vt-ctrl">' +
      '<button type="button" class="vt-btn vt-prev" aria-label="Produit précédent">‹</button>' +
      '<div class="vt-dots">' + V.map(function (p, i) { return '<button type="button" class="vt-dot' + (i === 0 ? ' on' : '') + '" aria-label="' + esc(p.nom) + '"></button>'; }).join('') + '</div>' +
      '<button type="button" class="vt-btn vt-next" aria-label="Produit suivant">›</button>' +
    '</div>' +
    '<div class="vt-bar" aria-hidden="true"><i></i></div>';

  var slides = el.querySelectorAll('.vt-slide'), dots = el.querySelectorAll('.vt-dot'), bar = el.querySelector('.vt-bar i');
  var cur = 0, timer = null, DUREE = 3800;
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function va(n) {
    n = (n + slides.length) % slides.length;
    slides[cur].classList.remove('on'); slides[cur].setAttribute('aria-hidden', 'true'); dots[cur].classList.remove('on');
    cur = n;
    slides[cur].classList.add('on'); slides[cur].setAttribute('aria-hidden', 'false'); dots[cur].classList.add('on');
    relance();
  }
  function relance() {
    clearTimeout(timer);
    if (bar) { bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; }
    if (calme || el.classList.contains('pause')) return;
    if (bar) { bar.style.transition = 'width ' + DUREE + 'ms linear'; bar.style.width = '100%'; }
    timer = setTimeout(function () { va(cur + 1); }, DUREE);
  }
  el.querySelector('.vt-prev').addEventListener('click', function () { va(cur - 1); });
  el.querySelector('.vt-next').addEventListener('click', function () { va(cur + 1); });
  Array.prototype.forEach.call(dots, function (d, i) { d.addEventListener('click', function () { va(i); }); });
  el.addEventListener('mouseenter', function () { el.classList.add('pause'); relance(); });
  el.addEventListener('mouseleave', function () { el.classList.remove('pause'); relance(); });
  var x0 = null;
  el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) va(cur + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else relance(); });
  relance();
})();
