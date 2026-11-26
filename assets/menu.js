/* Menu des pages intérieures (actualites.html, commanditaires.html) : fond blanc au défilement, menu sur téléphone.
   La page d'accueil a son propre script, qui fait la même chose. */
(function () {
  const navbar = document.getElementById('navbar');
  const bouton = document.getElementById('mobile-btn');
  const menu = document.getElementById('mobile-menu');
  if (!navbar || !bouton || !menu) return;
  function defilement() {
    const bas = window.scrollY > 60;
    navbar.classList.toggle('scrolled', bas);
    bouton.style.color = bas ? 'var(--ardoise)' : 'white';
  }
  function largeur() {
    const large = window.innerWidth >= 1180; // même seuil que assets/charte.css
    bouton.style.display = large ? 'none' : 'block';
    if (large) menu.style.display = 'none';
  }
  window.addEventListener('scroll', defilement, { passive: true });
  window.addEventListener('resize', largeur);
  bouton.addEventListener('click', () => { menu.style.display = menu.style.display === 'block' ? 'none' : 'block'; });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { menu.style.display = 'none'; }));
  defilement(); largeur();
})();
