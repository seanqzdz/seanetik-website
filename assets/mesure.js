/* Mesure des clics (2026-11-25) : aucun témoin (cookie), aucune donnée personnelle. Voir mesure.php.
   Un élément suivi porte data-mesure="nom-de-l-evenement" (le nom doit aussi figurer dans mesure.php).
   Ne mesure rien en local (localhost, fichier ouvert depuis le disque) : seulement sur le site en ligne. */
(function () {
  var enLigne = /^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname);

  window.seanetikMesure = function (evenement) {
    if (!enLigne || !evenement) return;
    try {
      var d = new FormData();
      d.append('e', evenement);
      d.append('p', location.pathname.split('/').pop() || 'index.html');
      // sendBeacon survit au changement de page (ex. bouton du menu d'une page intérieure vers index.html#contact)
      if (navigator.sendBeacon && navigator.sendBeacon('mesure.php', d)) return;
      fetch('mesure.php', { method: 'POST', body: d, keepalive: true }).catch(function () {});
    } catch (e) { /* la mesure ne doit jamais gêner la visite */ }
  };

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-mesure]') : null;
    if (el) window.seanetikMesure(el.getAttribute('data-mesure'));
  });
})();
