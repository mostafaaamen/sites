/* 05 — حركة المعرض: كشف بطيء رتيب، قائمة تغطية، وتكبير خفيف للوحة. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    if (!menu || !btn) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      menu.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(function () { menu.classList.add('open'); });
    } else {
      menu.classList.remove('open');
      document.documentElement.style.overflow = '';
      setTimeout(function () { menu.hidden = true; }, reduce ? 0 : 420);
    }
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); }
    });
  }

  var els = [].slice.call(document.querySelectorAll('.room, .plate, .facts, .portrait__in, .end__in'));
  els.forEach(function (el) { el.setAttribute('data-rev', ''); });
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
