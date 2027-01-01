/* Shomuyiwa Adebayo Oriyomi — portfolio interactions.
   All enhancements are progressive: without JS, every section stays visible. */
(function () {
  "use strict";

  // Reveal-on-scroll (CSS is gated behind html.js, added inline in <head>)
  var targets = document.querySelectorAll(".reveal, .reveal-wipe");
  if ("IntersectionObserver" in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  // Year stamp
  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }

  // Back-to-top
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      var smooth = window.getComputedStyle(document.documentElement).scrollBehavior !== "auto";
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    });
  }
})();
