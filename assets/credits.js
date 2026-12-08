// Black Pearl — crédits photos générés automatiquement depuis assets/credits-images.json.
// Pour créditer une nouvelle image : ajoute une ligne dans credits-images.json, rien à toucher ici.
(function () {
  var list = document.getElementById('cr-list');
  if (!list) return;
  var sum = document.getElementById('cr-sum'), q = document.getElementById('cr-q');

  // nom lisible : d'abord le catalogue, sinon le nom du fichier
  var noms = {};
  (window.BP_CATALOGUE || []).forEach(function (r) {
    (r.produits || []).forEach(function (p) { if (p.img) noms[p.img] = p.nom + (p.detail ? ' ' + p.detail : ''); });
  });
  function joli(img) {
    return img.replace(/\.webp$/, '').replace(/^(3d|off|wm|bp|cale)-/, '').replace(/^(bp|off)-/, '')
      .replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function genre(e) {
    var s = (e.source || '') + ' ' + (e.page || '');
    if (/wikimedia/i.test(s)) return 'wiki';
    if (e.code || /open ?food ?facts/i.test(s)) return 'off';
    return 'marque';
  }
  var LIB = { off: 'Open Food Facts', wiki: 'Wikimedia Commons', marque: 'Visuel officiel de la marque' };

  fetch('assets/credits-images.json?v=20261208b').then(function (r) { return r.json(); }).then(function (d) {
    var have = {}; d.forEach(function (e) { have[e.img] = 1; });
    var items = d.filter(function (e) { return !have['3d-' + e.img]; }).map(function (e) {
      var g = genre(e), lien = e.page || (/^https?:/.test(e.source || '') ? e.source : (e.code ? 'https://world.openfoodfacts.org/product/' + e.code : ''));
      var lic = e.licence || (g === 'off' ? 'CC BY-SA 3.0' : '');
      var qui = g === 'wiki' ? (e.auteur || 'Wikimedia Commons') + ', Wikimedia Commons' : g === 'off' ? 'Contributeurs Open Food Facts' : '© la marque';
      return { img: e.img, g: g, nom: noms[e.img] || noms[e.img.replace(/^3d-/, '')] || joli(e.img), lien: lien, lic: lic, qui: qui, d3: /^3d-/.test(e.img) };
    }).sort(function (a, b) { return a.nom.localeCompare(b.nom, 'fr'); });

    var n = { off: 0, wiki: 0, marque: 0 }; items.forEach(function (i) { n[i.g]++; });
    var chips = document.createElement('div'); chips.className = 'cr-chips';
    chips.innerHTML = '<span><b>' + items.length + '</b> photos produits créditées</span>' +
      '<span><b>' + n.off + '</b> Open Food Facts</span><span><b>' + n.wiki + '</b> Wikimedia</span><span><b>' + n.marque + '</b> visuels de marque</span>';
    sum.parentNode.insertBefore(chips, sum.nextSibling);

    list.innerHTML = items.map(function (i) {
      var src = i.lien ? '<a href="' + esc(i.lien) + '" target="_blank" rel="noopener">' + esc(i.qui) + '</a>' : esc(i.qui);
      return '<li data-q="' + esc((i.nom + ' ' + i.qui + ' ' + LIB[i.g]).toLowerCase()) + '">' +
        '<img src="images/produits/' + esc(i.img) + '" alt="" loading="lazy" width="48" height="48">' +
        '<div><b>' + esc(i.nom) + '</b><small>' + src + (i.lic ? ' · ' + esc(i.lic) : '') + ' · détourée' + (i.d3 ? ' · rendu 3D' : '') + '</small></div>' +
        '<span class="cr-src cr-src--' + i.g + '">' + LIB[i.g].split(' ')[0] + '</span></li>';
    }).join('');

    q.addEventListener('input', function () {
      var t = q.value.trim().toLowerCase();
      [].forEach.call(list.children, function (li) { li.hidden = t && li.dataset.q.indexOf(t) < 0; });
    });
    // lien direct infos.html#credits → ouvre le détail
    if (location.hash === '#credits') document.getElementById('cr-det').open = true;
  }).catch(function () { /* le texte de base reste affiché */ });
})();
