// Page privée « Le journal de bord » : lit les chiffres du compteur maison.
(function () {
  try { localStorage.setItem('bp-moi', '1'); } catch (e) {}
  var NOMS = { '/index.html': 'Accueil', '/catalogue.html': 'Catalogue', '/la-cale.html': 'La Cale', '/villetaneuse.html': 'Villetaneuse',
    '/pierrefitte.html': 'Pierrefitte · Saint-Denis', '/arrivage.html': 'Arrivages', '/infos.html': 'Infos', '/404.html': 'Page introuvable' };
  var form = document.getElementById('st-form'), champ = document.getElementById('st-cle'), err = document.getElementById('st-err');

  function jour(d) { return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(d); }
  function somme(s, n) {
    var t = 0, d = new Date();
    for (var i = 0; i < n; i++) { var j = s.jours[jour(new Date(d - i * 864e5))]; if (j) t += j.visites; }
    return t;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function afficher(s) {
    document.getElementById('k-jour').textContent = somme(s, 1);
    document.getElementById('k-7').textContent = somme(s, 7);
    document.getElementById('k-30').textContent = somme(s, 30);
    document.getElementById('k-tot').textContent = s.visites;
    document.getElementById('k-depuis').textContent = 'visites depuis le ' + s.depuis.split('-').reverse().join('/');

    var barres = document.getElementById('st-barres'); barres.textContent = '';
    var vals = [], d = new Date();
    for (var i = 29; i >= 0; i--) { var k = jour(new Date(d - i * 864e5)); vals.push([k, (s.jours[k] || {}).visites || 0]); }
    var max = Math.max.apply(null, vals.map(function (v) { return v[1]; }).concat([1]));
    vals.forEach(function (v) {
      var b = el('div', 'st-barre'); b.style.setProperty('--h', (v[1] / max * 100) + '%');
      b.title = v[0].split('-').reverse().join('/') + ' : ' + v[1] + ' visite' + (v[1] > 1 ? 's' : '');
      b.appendChild(el('span', null, v[1] || ''));
      barres.appendChild(b);
    });

    var ol = document.getElementById('st-pages'); ol.textContent = '';
    Object.keys(s.pages).sort(function (a, b) { return s.pages[b] - s.pages[a]; }).forEach(function (p) {
      var li = el('li'); li.appendChild(el('span', null, NOMS[p] || p)); li.appendChild(el('b', null, s.pages[p] + ' vues')); ol.appendChild(li);
    });
    form.hidden = true; document.getElementById('st-data').hidden = false;
  }

  function charger(cle) {
    fetch('/.netlify/functions/vue', { headers: { 'x-cle': cle }, cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (s) {
      try { sessionStorage.setItem('bp-stats', cle); } catch (e) {}
      afficher(s);
    }).catch(function (e) {
      try { sessionStorage.removeItem('bp-stats'); } catch (x) {}
      var mauvais = e && (e.message === '401' || e.message === '403');
      err.textContent = mauvais ? 'Mot de passe incorrect.' : "Le suivi des visites est en pause (changement d'hébergeur). Il revient bientôt.";
      err.hidden = false; form.hidden = false;
    });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); err.hidden = true; charger(champ.value); });
  try { var c = sessionStorage.getItem('bp-stats'); if (c) charger(c); } catch (e) {}
})();
