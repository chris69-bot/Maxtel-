/* Max tel — animations légères : apparition au défilement et inclinaison 3D des cartes.
   Désactivées automatiquement si l'utilisateur préfère réduire les animations. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var SEL = '.goal-card, .resource-card, .stat-box, .settings-card, .empty-card, .about-project-card, .hero-panel, .creator-panel';
  var TILT = '.goal-card, .resource-card, .stat-box, .settings-card';
  var io = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.08 }) : null;

  function enhance() {
    document.querySelectorAll(SEL).forEach(function (el, i) {
      if (el.dataset.enhanced) return;
      el.dataset.enhanced = '1';
      if (io) { el.classList.add('reveal'); el.style.transitionDelay = Math.min(i, 6) * 40 + 'ms'; io.observe(el); }
      if (!reduce && finePointer && el.matches(TILT)) el.setAttribute('data-tilt', '');
    });
  }
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest('[data-tilt]');
    if (!el) return;
    var r = el.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = 'perspective(900px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) translateY(-3px)';
  });
  document.addEventListener('pointerout', function (e) {
    var el = e.target.closest && e.target.closest('[data-tilt]');
    if (el && !el.contains(e.relatedTarget)) el.style.transform = '';
  });
  var app = document.getElementById('app');
  if (app && 'MutationObserver' in window) new MutationObserver(enhance).observe(app, { childList: true, subtree: true });
  enhance();
})();
