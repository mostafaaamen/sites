/* 09 — حركة تراثية: ظهور هادئ وخط الزخرفة يرسم نفسه. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var burger = document.getElementById('burger');
  var nav = document.querySelector('.crest__nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var crest = document.getElementById('crest');
  if (crest) {
    var onScroll = function () { crest.classList.toggle('is-stuck', window.pageYOffset > 6); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var els = [].slice.call(document.querySelectorAll('.hero__frame, .band__in, .sec__head, .sec__body, .creed, .method, .rooms, .room--cta, .tablewrap, .triple, .principal__frame, .principal__copy, .contact__row, .invite, .foot__in, .orn'));
  els.forEach(function (el) { el.setAttribute('data-gild', ''); });

  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
