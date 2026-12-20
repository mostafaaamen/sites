/* 07 — حركة المنتج: كشف متتابع، ترويسة تتثبت بلطف، قائمة منسدلة. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var burger = document.getElementById('burger');
  var pill = document.getElementById('pill');
  if (burger && pill) {
    burger.addEventListener('click', function () {
      var open = pill.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    pill.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        pill.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var head = document.getElementById('head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.pageYOffset > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var els = [].slice.call(document.querySelectorAll('[data-rise]'));
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        var i = els.indexOf(en.target);
        en.target.style.transitionDelay = (i % 4) * 60 + 'ms';
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  els.forEach(function (el) { io.observe(el); });
  requestAnimationFrame(function () {
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add('in');
    });
  });
})();
