(function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const targets = [
    ".welcome-frame",
    ".mp-head",
    ".chapter-image",
    ".chapter-text",
    ".event-card",
    ".gallery-item",
    ".wedding-item",
    "#location p",
    "#location .btn",
    "#thanks p",
    ".footer p",
  ].join(",");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -10% 0px" },
  );

  function prepare(el, delay) {
    el.classList.add("reveal");
    el.style.setProperty("--delay", delay + "ms");
  }

  function setupReveal(root = document) {
    const counter = new Map();

    root.querySelectorAll(targets).forEach((el) => {
      if (el.dataset.revealReady) return;
      el.dataset.revealReady = "1";

      if (reduceMotion) {
        el.classList.add("is-visible");
        return;
      }

      const parent = el.parentElement;
      const index = counter.get(parent) || 0;
      counter.set(parent, index + 1);

      // 50 photos ke liye delay 6 items tak hi badhega
      prepare(el, Math.min(index, 6) * 150);
      observer.observe(el);
    });
  }

  function animateHero() {
    if (reduceMotion) return;
    const items = ["#hero .hero-sub", "#coupleNames", "#tagline"];
    items.forEach((sel, i) => {
      const el = document.querySelector(sel);
      if (!el) return;
      prepare(el, i * 300);
      setTimeout(() => el.classList.add("is-visible"), 100);
    });
  }

  function fallbackReveal() {
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    }, 1500);
  }

  setupReveal();
  animateHero();
  fallbackReveal();

  const mo = new MutationObserver(() => setupReveal());
  mo.observe(document.body, { childList: true, subtree: true });
})();
