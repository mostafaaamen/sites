/* 08 — حركة هادئة: ظهور تدريجي طويل، خط يرسم نفسه، ومؤشر نشط في الشريط. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var els = [].slice.call(document.querySelectorAll('.opening > *, .band, .notes, .part > *, .figure__in, .foot__in, .closing'));
  els.forEach(function (el) { el.setAttribute('data-soft', ''); });
  var hairs = [].slice.call(document.querySelectorAll('.hair'));

  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    hairs.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.concat(hairs).forEach(function (el) { io.observe(el); });
  }

  /* الشريط الجانبي: نقطة نشطة للقسم الظاهر */
  var links = [].slice.call(document.querySelectorAll('.rail__nav a'));
  var targets = links.map(function (a) {
    var id = a.getAttribute('href').slice(1);
    return document.getElementById(id);
  });
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = targets.indexOf(en.target);
        if (i < 0) return;
        links.forEach(function (l) { l.classList.remove('is-on'); });
        links[i].classList.add('is-on');
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    targets.forEach(function (t) { if (t) so.observe(t); });
  }
})();
