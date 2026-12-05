// Tableau de suivi Black Pearl (page youry.html). La clé d'accès est dans le lien : youry.html#k=CLE
(function () {
  var cle = (location.hash.match(/k=([^&]+)/) || [])[1] || '';
  try { cle = decodeURIComponent(cle); } catch (e) {}
  // Cet appareil est celui de l'équipe : le compteur du site ne le compte plus
  try { if (cle) localStorage.setItem('bp-moi', '1'); } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';
  var fmt = function (n) { return n == null ? '–' : Number(n).toLocaleString('fr-FR'); };
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var jour = function (d) { var p = d.split('-'); return +p[2] + ' ' + MOIS[+p[1] - 1]; };
  var tip = $('tip');

  function el(tag, at, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function montrer(html, ev) {
    tip.innerHTML = html; tip.hidden = false;
    var x = ev.clientX + 14, y = ev.clientY - 10, w = tip.offsetWidth;
    if (x + w > innerWidth - 8) x = ev.clientX - w - 14;
    tip.style.left = Math.max(8, x) + 'px'; tip.style.top = Math.max(8, y - tip.offsetHeight) + 'px';
  }
  function cacher() { tip.hidden = true; }
  // dégradé vertical réutilisable (barres, aires sous les courbes)
  function degrade(svg, id, c1, c2, o1, o2) {
    var defs = svg.querySelector('defs') || el('defs', {}, svg);
    var g = el('linearGradient', { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': c1, 'stop-opacity': o1 }, g);
    el('stop', { offset: 1, 'stop-color': c2, 'stop-opacity': o2 }, g);
  }
  // chiffre qui défile jusqu'à sa valeur
  function compte(id, v) {
    var e = $(id);
    if (v == null) { e.textContent = '–'; return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { e.textContent = fmt(v); return; }
    var t0 = performance.now(), d = 900;
    (function pas2(t) {
      var k = Math.min(1, (t - t0) / d), ease = 1 - Math.pow(1 - k, 3);
      e.textContent = fmt(Math.round(v * ease));
      if (k < 1) requestAnimationFrame(pas2);
    })(t0);
  }
  // petite courbe des 7 derniers jours
  function sparkline(box, vals) {
    box.innerHTML = '';
    var W = 160, H = 30, max = Math.max.apply(null, vals) || 1;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'none', 'aria-hidden': 'true' }, box);
    degrade(svg, 'g-spark', '#A58BFF', '#A58BFF', .35, 0);
    var pts = vals.map(function (v, i) { return (i * W / (vals.length - 1)).toFixed(1) + ',' + (H - 3 - (H - 6) * v / max).toFixed(1); });
    el('polygon', { points: '0,' + H + ' ' + pts.join(' ') + ' ' + W + ',' + H, fill: 'url(#g-spark)' }, svg);
    el('polyline', { points: pts.join(' '), fill: 'none', stroke: '#A58BFF', 'stroke-width': 2, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }, svg);
  }
  function pas(max) {
    var brut = max / 4, p = Math.pow(10, Math.floor(Math.log10(brut || 1))), m = brut / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  function variation(n, txt) {
    if (n == null) return '&nbsp;';
    var c = n > 0 ? 'up' : n < 0 ? 'down' : '';
    return '<span class="' + c + '">' + (n > 0 ? '▲ +' : n < 0 ? '▼ ' : '= ') + fmt(n) + '</span> ' + txt;
  }

  // Barres : visites par jour
  function barres(box, jours) {
    box.innerHTML = '';
    var W = 720, H = 240, L = 34, B = 26, T = 18, R = 6;
    var max = Math.max.apply(null, jours.map(function (j) { return j.visites; }));
    if (!max) { box.innerHTML = '<div class="empty">Pas encore de visites comptées sur cette période.</div>'; return; }
    var st = pas(max), top = Math.ceil(max / st) * st;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Visites par jour sur 30 jours' }, box);
    degrade(svg, 'g-bar', '#A58BFF', '#5B3FE0', 1, 1);
    degrade(svg, 'g-auj', '#FFD86B', '#FF9F1C', 1, 1);
    var y = function (v) { return T + (H - T - B) * (1 - v / top); };
    for (var g = 0; g <= top; g += st) {
      el('line', { x1: L, x2: W - R, y1: y(g), y2: y(g), stroke: g ? 'rgba(165,139,255,.14)' : '#3A2F66', 'stroke-width': g ? 1 : 1.5 }, svg);
      el('text', { x: L - 6, y: y(g) + 4, 'text-anchor': 'end' }, svg).textContent = g;
    }
    var bw = (W - L - R) / jours.length, mi = 0;
    jours.forEach(function (j, i) { if (j.visites > jours[mi].visites) mi = i; });
    jours.forEach(function (j, i) {
      var x = L + i * bw, h = (H - T - B) * j.visites / top, w = Math.max(2, bw - 2);
      if (j.visites) {
        var r = Math.min(4, w / 2, h);
        el('path', { d: 'M' + (x + 1) + ',' + (H - B) + 'V' + (H - B - h + r) + 'q0,-' + r + ' ' + r + ',-' + r + 'H' + (x + 1 + w - r) + 'q' + r + ',0 ' + r + ',' + r + 'V' + (H - B) + 'Z',
          fill: i === jours.length - 1 ? 'url(#g-auj)' : 'url(#g-bar)' }, svg);
      }
      if ((jours.length - 1 - i) % Math.ceil(jours.length / 6) === 0) el('text', { x: x + bw / 2, y: H - 8, 'text-anchor': 'middle' }, svg).textContent = i === jours.length - 1 ? "auj." : jour(j.d);
      if (i === mi) el('text', { x: x + bw / 2, y: y(j.visites) - 6, 'text-anchor': 'middle', class: 'lbl' }, svg).textContent = j.visites;
      var hit = el('rect', { x: x, y: T, width: bw, height: H - T - B, fill: 'transparent' }, svg);
      var html = '<b>' + jour(j.d) + '</b><br>' + fmt(j.visites) + ' visite' + (j.visites > 1 ? 's' : '') + '<br>' + fmt(j.vues) + ' pages vues';
      hit.addEventListener('mousemove', function (e) { montrer(html, e); });
      hit.addEventListener('mouseleave', cacher);
      hit.addEventListener('touchstart', function (e) { montrer(html, e.touches[0]); }, { passive: true });
    });
  }

  // Lignes : abonnés Instagram et TikTok
  function lignes(box, ab) {
    box.innerHTML = '';
    var S = [{ k: 'insta', nom: 'Instagram', c: '#FF4D7A' }, { k: 'tiktok', nom: 'TikTok', c: '#2DD4BF' }];
    if (!ab.length) { box.innerHTML = '<div class="empty">Aucun relevé d\'abonnés pour l\'instant.<br>Le premier relevé fera démarrer la courbe.</div>'; return; }
    var W = 720, H = 240, L = 44, B = 26, T = 18, R = 80;
    var vals = []; ab.forEach(function (a) { S.forEach(function (s) { if (a[s.k] != null) vals.push(a[s.k]); }); });
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    var st = pas(Math.max(1, max - Math.min(min, max * 0.6))), bas = Math.max(0, Math.floor(Math.min(min, max * 0.6) / st) * st), haut = Math.ceil(max / st) * st || st;
    if (haut === bas) haut = bas + st;
    var t0 = Date.parse(ab[0].d), t1 = Date.parse(ab[ab.length - 1].d), span = Math.max(1, t1 - t0);
    var x = function (d) { return ab.length === 1 ? (L + W - R) / 2 : L + (W - L - R) * (Date.parse(d) - t0) / span; };
    var y = function (v) { return T + (H - T - B) * (1 - (v - bas) / (haut - bas)); };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Abonnés Instagram et TikTok dans le temps' }, box);
    for (var g = bas; g <= haut; g += st) {
      el('line', { x1: L, x2: W - R, y1: y(g), y2: y(g), stroke: g === bas ? '#3A2F66' : 'rgba(165,139,255,.14)', 'stroke-width': g === bas ? 1.5 : 1 }, svg);
      el('text', { x: L - 6, y: y(g) + 4, 'text-anchor': 'end' }, svg).textContent = fmt(g);
    }
    el('text', { x: x(ab[0].d), y: H - 8, 'text-anchor': ab.length === 1 ? 'middle' : 'start' }, svg).textContent = jour(ab[0].d);
    if (ab.length > 1) el('text', { x: x(ab[ab.length - 1].d), y: H - 8, 'text-anchor': 'end' }, svg).textContent = jour(ab[ab.length - 1].d);
    var cross = el('line', { y1: T, y2: H - B, stroke: '#A99FD0', 'stroke-width': 1, 'stroke-dasharray': '3 3', visibility: 'hidden' }, svg);
    S.forEach(function (s) {
      var pts = ab.filter(function (a) { return a[s.k] != null; });
      if (!pts.length) return;
      if (pts.length > 1) {
        degrade(svg, 'g-' + s.k, s.c, s.c, .28, 0);
        el('polygon', { points: x(pts[0].d) + ',' + (H - B) + ' ' + pts.map(function (a) { return x(a.d) + ',' + y(a[s.k]); }).join(' ') + ' ' + x(pts[pts.length - 1].d) + ',' + (H - B), fill: 'url(#g-' + s.k + ')' }, svg);
      }
      if (pts.length > 1) el('polyline', { points: pts.map(function (a) { return x(a.d) + ',' + y(a[s.k]); }).join(' '), fill: 'none', stroke: s.c, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
      pts.forEach(function (a, i) {
        if (i === pts.length - 1 || pts.length <= 12) el('circle', { cx: x(a.d), cy: y(a[s.k]), r: 4.5, fill: s.c, stroke: '#211A3D', 'stroke-width': 2.5 }, svg);
      });
      var der = pts[pts.length - 1];
      el('text', { x: x(der.d) + 10, y: y(der[s.k]) + 4, class: 'lbl' }, svg).textContent = s.nom + ' ' + fmt(der[s.k]);
    });
    // survol : la date la plus proche
    var zone = el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, fill: 'transparent' }, svg);
    function survol(ev) {
      var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * W / r.width, best = ab[0];
      ab.forEach(function (a) { if (Math.abs(x(a.d) - px) < Math.abs(x(best.d) - px)) best = a; });
      cross.setAttribute('x1', x(best.d)); cross.setAttribute('x2', x(best.d)); cross.setAttribute('visibility', 'visible');
      montrer('<b>' + jour(best.d) + '</b>' + S.map(function (s) { return best[s.k] == null ? '' : '<br><i style="background:' + s.c + '"></i>' + s.nom + ' : ' + fmt(best[s.k]); }).join(''), ev);
    }
    zone.addEventListener('mousemove', survol);
    zone.addEventListener('touchstart', function (e) { survol(e.touches[0]); }, { passive: true });
    zone.addEventListener('mouseleave', function () { cacher(); cross.setAttribute('visibility', 'hidden'); });
  }

  function tableau(t, entetes, lignesT) {
    t.innerHTML = '<thead><tr>' + entetes.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      lignesT.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
  }

  // dernière valeur connue et écart avec le relevé d'il y a ~7 jours
  function suivi(ab, k) {
    var pts = ab.filter(function (a) { return a[k] != null; });
    if (!pts.length) return { v: null, d: null };
    var der = pts[pts.length - 1], lim = Date.parse(der.d) - 6.5 * 86400000, ref = null;
    pts.forEach(function (a) { if (Date.parse(a.d) <= lim) ref = a; });
    if (!ref && pts.length > 1) ref = pts[0];
    return { v: der[k], d: ref ? der[k] - ref[k] : null, depuis: ref ? jour(ref.d) : null, le: jour(der.d) };
  }

  var dernier = null;
  function afficher(s) {
    dernier = s;
    var j = s.jours, sept = j.slice(-7).reduce(function (t, x) { return t + x.visites; }, 0),
        avant = j.slice(-14, -7).reduce(function (t, x) { return t + x.visites; }, 0), auj = j[j.length - 1].visites;
    compte('k-vis', s.visites);
    $('k-vis-s').innerHTML = fmt(auj) + " aujourd'hui · depuis le " + jour(s.depuis);
    compte('k-7', sept);
    sparkline($('k-spark'), j.slice(-7).map(function (x) { return x.visites; }));
    // Comparaison seulement quand la semaine d'avant a été comptée en entier
    var complet = s.depuis && s.depuis <= j[j.length - 14].d;
    $('k-7-s').innerHTML = complet ? variation(sept - avant, 'vs semaine d\'avant') : 'comparaison dès 2 semaines complètes';
    [['insta', 'k-ig'], ['tiktok', 'k-tt']].forEach(function (p) {
      var r = suivi(s.abonnes, p[0]);
      compte(p[1], r.v);
      $(p[1] + '-s').innerHTML = r.v == null ? 'pas encore relevé' : r.d == null ? 'relevé le ' + r.le : variation(r.d, 'depuis le ' + r.depuis);
    });
    $('v-tot').textContent = fmt(j.reduce(function (t, x) { return t + x.visites; }, 0)) + ' visites sur 30 jours';
    // seulement les jours où le compteur tournait déjà (au moins 7 jours affichés)
    var jv = j.filter(function (x) { return x.d >= s.depuis; });
    barres($('ch-vis'), jv.length >= 7 ? jv : j.slice(-7));
    lignes($('ch-ab'), s.abonnes);
    tableau($('tb-vis'), ['Jour', 'Visites', 'Pages vues'], j.slice().reverse().map(function (x) { return [jour(x.d), fmt(x.visites), fmt(x.vues)]; }));
    tableau($('tb-ab'), ['Jour', 'Instagram', 'TikTok'], s.abonnes.slice().reverse().map(function (a) { return [jour(a.d), fmt(a.insta), fmt(a.tiktok)]; }));
    $('admin').hidden = !s.admin;
    $('maj').textContent = 'En direct · ' + new Date(s.maj).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    $('rel').classList.remove('tourne');
  }

  function charger() {
    $('maj').textContent = 'Chargement…';
    $('rel').classList.add('tourne');
    if (!cle) { erreur('Ce lien est incomplet : il manque la clé d\'accès. Redemande le lien à Cédric.'); return; }
    fetch('/.netlify/functions/tableau', { headers: { 'x-cle': cle }, cache: 'no-store' }).then(function (r) {
      if (r.status === 401) throw new Error('cle');
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (s) { $('err').hidden = true; afficher(s); }).catch(function (e) {
      erreur(e.message === 'cle' ? 'Ce lien n\'est plus valide. Redemande le lien à Cédric.' : 'Impossible de charger les chiffres pour l\'instant. Réessaie dans un moment.');
    });
  }
  function erreur(t) { $('err').textContent = t; $('err').hidden = false; $('maj').textContent = 'Hors ligne'; $('rel').classList.remove('tourne'); }

  $('rel').addEventListener('click', charger);
  $('f-ab').addEventListener('submit', function (e) {
    e.preventDefault();
    var body = { insta: $('in-ig').value === '' ? null : +$('in-ig').value, tiktok: $('in-tt').value === '' ? null : +$('in-tt').value };
    fetch('/.netlify/functions/tableau', { method: 'POST', headers: { 'x-cle': cle, 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); $('f-ok').hidden = false; setTimeout(function () { $('f-ok').hidden = true; }, 2500); charger(); })
      .catch(function () { alert('Pas enregistré, réessaie.'); });
  });
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (dernier) afficher(dernier); }, 200); });
  charger();
})();
