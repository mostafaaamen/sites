/* 10 — حركة الملف: تبويب نشط يتحرك، أوراق تنزلق، ونقاط الفهرس ترسم. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var burger = document.getElementById('burger');
  var nav = document.getElementById('tabsNav');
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

  var links = [].slice.call(document.querySelectorAll('.tabs__nav a'));
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = secs.indexOf(en.target);
        if (i < 0) return;
        links.forEach(function (l) { l.classList.remove('is-on'); });
        links[i].classList.add('is-on');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach(function (s) { if (s) io2.observe(s); });
  }

  var els = [].slice.call(document.querySelectorAll('.cover__sheet, .index, .sheet__head, .sheet__cols, .memo, .protocol, .docs, .doc--cta, .tablewrap, .reasons, .dossier__in, .record, .request, .colophon, .toc'));
  els.forEach(function (el) { el.setAttribute('data-slide', ''); });
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
