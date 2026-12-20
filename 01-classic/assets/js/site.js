/* =========================================================
   site.js — سلوك الموقع بدون أي مكتبات خارجية
   1) قائمة الهاتف (فتح/إغلاق بانتقال)
   2) الترويسة عند التمرير (ظل + انكماش)
   3) ظهور العناصر أثناء التمرير
   4) عدّاد الأرقام في شريط الإحصاءات
   5) بارالاكس خفيف جدًا للكارت وصورة المحامي

   كل الحركة تُلغى تمامًا لمن يطلب تقليل الحركة من نظامه،
   والموقع يعمل بدون هذا الملف: كل المحتوى ظاهر في الحالتين.
   ========================================================= */
(function () {
  'use strict';

  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduced = !!(mq && mq.matches);
  var arDigits = '٠١٢٣٤٥٦٧٨٩';

  function toArabic(n) {
    return String(n).replace(/\d/g, function (d) { return arDigits[+d]; });
  }

  /* ---------- 1) قائمة الهاتف ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setOpen(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- 2) الترويسة ---------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var tight = false;
    var onScroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      /* عتبتان مختلفتان حتى لا ترتجف الترويسة عند حدود التمرير */
      var next = tight ? y > 70 : y > 150;
      if (next !== tight) {
        tight = next;
        header.classList.toggle('is-scrolled', tight);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3) ظهور العناصر ---------- */
  /* الواجهة لها حركتها الخاصة في CSS، لذلك لا تدخل في هذا المراقب */
  var targets = document.querySelectorAll(
    '.shead, .about__body, .pillar, .step, .pcard, .reason, .ccard, ' +
    '.table-wrap, .principal__photo, .principal__copy'
  );
  var canObserve = ('IntersectionObserver' in window);

  if (canObserve && !reduced) {
    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i % 3, 2) * 70) + 'ms';
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });

    /* شبكة أمان: لو تعطّل المراقب لأي سبب يظهر كل شيء بعد ثانيتين */
    window.setTimeout(function () {
      Array.prototype.forEach.call(targets, function (el) { el.classList.add('in'); });
    }, 2000);
  }

  /* ---------- 4) عدّاد الأرقام ---------- */
  var counters = document.querySelectorAll('.fact__num[data-count]');

  var settle = function (el) {
    el.textContent = toArabic(parseInt(el.getAttribute('data-count'), 10) || 0);
  };

  if (counters.length) {
    if (reduced || !canObserve) {
      Array.prototype.forEach.call(counters, settle);
    } else {
      var counted = false;
      var runCount = function () {
        if (counted) { return; }
        counted = true;
        Array.prototype.forEach.call(counters, function (el) {
          var target = parseInt(el.getAttribute('data-count'), 10) || 0;
          var start = null;
          var dur = 900;
          var done = false;

          var finish = function () {
            if (done) { return; }
            done = true;
            el.textContent = toArabic(target);
          };

          var tick = function (ts) {
            if (done) { return; }
            if (start === null) { start = ts; }
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = toArabic(Math.round(target * eased));
            if (p < 1) {
              window.requestAnimationFrame(tick);
            } else {
              finish();
            }
          };

          window.requestAnimationFrame(tick);
          /* لو توقفت إطارات الرسم لأي سبب، يصل الرقم لقيمته النهائية على أي حال */
          window.setTimeout(finish, 1400);
        });
      };

      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCount(); cio.disconnect(); }
        });
      }, { threshold: 0.35 });

      Array.prototype.forEach.call(counters, function (el) { cio.observe(el); });

      window.setTimeout(function () {
        if (!counted) { Array.prototype.forEach.call(counters, settle); }
      }, 4000);
    }
  }

  /* ---------- 5) بارالاكس خفيف ---------- */
  var items = [];
  var plate = document.querySelector('.hero .plate');
  var founder = document.querySelector('.principal__photo');

  if (plate) { items.push({ el: plate, k: 0.05, max: 11 }); }
  if (founder) { items.push({ el: founder, k: 0.045, max: 9, needsReveal: true }); }

  if (items.length && !reduced) {
    var ticking = false;

    var paint = function () {
      ticking = false;
      var vh = window.innerHeight || 800;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.needsReveal && !it.el.classList.contains('in')) { continue; }
        var r = it.el.getBoundingClientRect();
        if (r.bottom < -260 || r.top > vh + 260) { continue; }
        var mid = (r.top + r.height / 2) - vh / 2;
        var y = Math.max(-it.max, Math.min(it.max, -mid * it.k));
        it.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      }
    };

    var requestPaint = function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(paint);
      }
    };

    window.addEventListener('scroll', requestPaint, { passive: true });
    window.addEventListener('resize', requestPaint, { passive: true });
    paint();
  }
})();
