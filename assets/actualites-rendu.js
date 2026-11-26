/* Affichage des actualités (assets/actualites.js). Ne pas modifier pour ajouter une nouvelle.
   - <ul data-actualites="apercu" data-nombre="3"> : les plus récentes, en cartes (page d'accueil)
   - <ol data-actualites="liste"> : toutes les nouvelles (page actualites.html)
   Le texte est inséré avec textContent : aucun code HTML n'est interprété dans actualites.js. */
(function () {
  const nouvelles = (window.ACTUALITES || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  function dateLisible(d) {
    const [a, m, j] = String(d).split('-').map(Number);
    if (!a || !m) return String(d);
    if (!j) return mois[m - 1].charAt(0).toUpperCase() + mois[m - 1].slice(1) + ' ' + a;
    return (j === 1 ? '1er' : j) + ' ' + mois[m - 1] + ' ' + a;
  }
  function el(balise, classe, texte) {
    const e = document.createElement(balise);
    if (classe) e.className = classe;
    if (texte != null) e.textContent = texte;
    return e;
  }
  function meta(n) {
    const p = el('p', 'act-meta');
    const t = el('time', null, dateLisible(n.date)); t.dateTime = n.date;
    p.append(t, el('span', 'act-etiquette', n.etiquette || 'Nouvelle'));
    return p;
  }
  function visuel(n) {
    const cadre = el('div', 'cadre');
    if (n.image) {
      const img = el('img'); img.src = n.image; img.alt = n.alt || ''; img.loading = 'lazy';
      if (n.position) img.style.objectPosition = n.position;
      cadre.append(img);
    } else {
      cadre.append(el('div', 'act-visuel-texte', n.etiquette || 'Nouvelle'));
      cadre.setAttribute('aria-hidden', 'true');
    }
    return cadre;
  }

  document.querySelectorAll('[data-actualites="apercu"]').forEach((liste) => {
    const nombre = Number(liste.dataset.nombre) || 3;
    const page = liste.dataset.page || 'actualites.html';
    nouvelles.slice(0, nombre).forEach((n) => {
      const li = el('li', 'act-carte');
      const a = el('a'); a.href = page + '#' + n.id;
      const titre = el('h3', 't-h4', n.titre);
      a.append(visuel(n), meta(n), titre, el('p', 'act-resume', n.resume || (Array.isArray(n.texte) ? n.texte[0] : n.texte)));
      li.append(a);
      liste.append(li);
    });
  });

  document.querySelectorAll('[data-actualites="liste"]').forEach((liste) => {
    nouvelles.forEach((n) => {
      const li = el('li', 'act-article'); li.id = n.id;
      const corps = el('div', 'act-corps');
      corps.append(meta(n), el('h2', 't-h3', n.titre));
      const texte = el('div', 'act-texte');
      (Array.isArray(n.texte) ? n.texte : [n.texte]).filter(Boolean).forEach((p) => texte.append(el('p', null, p)));
      corps.append(texte);
      if (n.lien && n.lien.url) {
        const a = el('a', 'lien-fleche act-lien', n.lien.texte || 'En savoir plus');
        a.href = n.lien.url; a.target = '_blank'; a.rel = 'noopener';
        corps.append(a);
      }
      // Photo et, s'il y a lieu, son crédit dessous (champ « credit » de actualites.js)
      const colonne = el('div', 'act-visuel');
      colonne.append(visuel(n));
      if (n.image && n.credit) colonne.append(el('p', 'legende', 'Photo : ' + n.credit));
      li.append(colonne, corps);
      liste.append(li);
    });
    // Arrivée depuis l'aperçu : la nouvelle visée est créée après le chargement, on y descend maintenant
    if (location.hash) { const cible = document.getElementById(location.hash.slice(1)); if (cible) cible.scrollIntoView(); }
  });
})();
