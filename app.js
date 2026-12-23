(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none)").matches;

  /* ===== Starfield ===== */
  var starfield = document.getElementById("starfield");
  if (starfield && !reduceMotion) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 70; i++) {
      var star = document.createElement("span");
      star.className = "star";
      star.style.left = (Math.random() * 100).toFixed(2) + "%";
      star.style.top = (Math.random() * 100).toFixed(2) + "%";
      star.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
      star.style.animationDuration = (2.5 + Math.random() * 4).toFixed(2) + "s";
      var size = (Math.random() * 1.8 + 1).toFixed(1);
      star.style.width = size + "px";
      star.style.height = size + "px";
      frag.appendChild(star);
    }
    starfield.appendChild(frag);
  }

  /* ===== Scroll progress bar ===== */
  var progress = document.querySelector(".scroll-progress");
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? (window.scrollY / h) * 100 : 0;
      progress.style.width = p.toFixed(2) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
  }

  /* ===== Scroll-linked hero parallax ===== */
  var heroSection = document.querySelector(".hero");
  if (heroSection && !reduceMotion) {
    window.addEventListener("scroll", function () {
      var vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, window.scrollY / vh));
      document.documentElement.style.setProperty("--scroll-y", p.toFixed(3));
    }, { passive: true });
  }

  /* ===== Pointer parallax (hero) ===== */
  if (heroSection && !reduceMotion && !isTouch) {
    heroSection.addEventListener("pointermove", function (e) {
      var rect = heroSection.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      heroSection.style.setProperty("--mx", x.toFixed(3));
      heroSection.style.setProperty("--my", y.toFixed(3));
    });
    heroSection.addEventListener("pointerleave", function () {
      heroSection.style.setProperty("--mx", "0");
      heroSection.style.setProperty("--my", "0");
    });
  }

  /* ===== Project card flip: touch fallback (click to flip) ===== */
  if (isTouch) {
    var cards = document.querySelectorAll(".project");
    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        card.classList.toggle("is-flipped");
      });
    });
  }

  /* ===== Scroll-triggered 3D reveal ===== */
  var revealEls = document.querySelectorAll(".reveal-3d");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
