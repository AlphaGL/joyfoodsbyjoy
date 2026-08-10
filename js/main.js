/* ═══════════════════════════════════════════════
   JOY FOODS BY JOY — main.js
   Preloader · reveals · counters · parallax · nav
   ═══════════════════════════════════════════════ */

(function () {
  "use strict";

  /* ── Preloader ───────────────────────────── */

  var preloader = document.getElementById("preloader");

  function finishLoading() {
    document.body.classList.add("is-loaded");
    if (preloader) preloader.classList.add("is-done");
  }

  window.addEventListener("load", function () {
    setTimeout(finishLoading, 1200);
  });
  setTimeout(finishLoading, 4000);

  /* ── Sticky nav ──────────────────────────── */

  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");

  function onScrollNav() {
    if (window.scrollY > 60) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }

  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ── Mobile menu ─────────────────────────── */

  if (burger) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      document.body.classList.toggle("menu-open", nav.classList.contains("is-open"));
    });
  }

  document.querySelectorAll("[data-navlink]").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });

  /* ── Scroll reveals ──────────────────────── */

  var revealables = document.querySelectorAll(".reveal, .contact .reveal-line");

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
  );

  revealables.forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 0.08 + "s";
    revealObserver.observe(el);
  });

  /* ── Stat counters ───────────────────────── */

  var counters = document.querySelectorAll("[data-count]");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + (progress === 1 ? suffix : "");
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach(function (el) { counterObserver.observe(el); });

  /* ── Soft parallax on framed images ──────── */

  var parallaxFrames = document.querySelectorAll("[data-parallax] img");

  function onScrollParallax() {
    parallaxFrames.forEach(function (img) {
      var rect = img.parentElement.getBoundingClientRect();
      var vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        var progress = (vh - rect.top) / (vh + rect.height);
        var shift = (progress - 0.5) * -24;
        img.style.transform = "translateY(" + shift.toFixed(2) + "px)";
      }
    });
  }

  window.addEventListener("scroll", onScrollParallax, { passive: true });
  onScrollParallax();
})();
