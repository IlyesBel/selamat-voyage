/* Accueil (sorti du HTML le 28/11/2026 pour la politique de sécurité CSP, qui refuse les scripts écrits dans la page). */
(function () {
  /* Phrase de l'accueil : l'envie change toutes les 2,5 s (sauf si l'on préfère réduire les animations) */
  var el = document.querySelector('.hcta__word');
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var w = el.dataset.words.split('|'), i = 0;
    setInterval(function () {
      el.classList.add('is-out');
      setTimeout(function () { i = (i + 1) % w.length; el.textContent = w[i]; el.classList.remove('is-out'); }, 350);
    }, 2500);
  }
  /* Le haut de page s'agrandit juste ce qu'il faut pour que le collage commence sous les boutons */
  var hero = document.querySelector('.hero'), box = document.querySelector('.hero__search'), col = document.querySelector('.hero__collage');
  if (!hero || !box || !col) return;
  function fit() {
    hero.style.height = ''; col.style.top = '';
    var hb = hero.getBoundingClientRect();
    var extra = Math.ceil(box.getBoundingClientRect().bottom - hb.top + 28 - (col.getBoundingClientRect().top - hb.top));
    if (extra <= 0) return;
    hero.style.height = (hero.offsetHeight + extra) + 'px';
    if (matchMedia('(min-width: 1440px)').matches) col.style.top = (288 + extra) + 'px';
  }
  fit(); addEventListener('resize', fit); addEventListener('load', fit);
})();
