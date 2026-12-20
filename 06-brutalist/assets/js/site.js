/* 06 — حركة سريعة وواضحة: كشف قصير، قائمة تفتح فورًا، شريط سفلي.
   كل شيء يتوقف عند طلب تقليل الحركة، والمحتوى كامل بدون هذا الملف. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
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

  /* كشف العناصر */
  var pick = ['.hero__tag', '.hero__title', '.hero__lead', '.hero__side', '.hero__btns',
              '.stats', '.block__head', '.block__title', '.block__grid', '.pairs',
              '.method', '.bars', '.tablewrap', '.tiles', '.founder__copy', '.founder__photo',
              '.cards', '.cta', '.end__in'];
  var els = [];
  pick.forEach(function (sel) {
    [].slice.call(document.querySelectorAll(sel)).forEach(function (el) { els.push(el); });
  });
  els.forEach(function (el) { el.setAttribute('data-pop', ''); });

  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
    requestAnimationFrame(function () {
      els.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      });
    });
  }

  /* الشريط السفلي يظهر بعد أول شاشة */
  var dock = document.getElementById('dock');
  if (dock && !reduce) {
    var shown = false;
    var check = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var near = (document.documentElement.scrollHeight - y - window.innerHeight) < 120;
      var want = y > window.innerHeight * 0.7 && !near;
      if (want !== shown) {
        shown = want;
        dock.style.transition = 'transform .28s ease, opacity .28s ease';
        dock.style.transform = want ? 'translateY(0)' : 'translateY(110%)';
        dock.style.opacity = want ? '1' : '0';
      }
    };
    dock.style.transform = 'translateY(110%)';
    dock.style.opacity = '0';
    window.addEventListener('scroll', check, { passive: true });
    check();
  }
})();
