/* Single reveal controller. No global pointer loops or duplicate observers. */
(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const selector = ".reveal";
  let observer = null;
  function refresh(root = document) {
    const items = root.querySelectorAll ? root.querySelectorAll(`${selector}:not([data-reveal-bound])`) : [];
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(el => { el.classList.add("is-visible"); el.dataset.revealBound = "1"; });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -28px 0px" });
    }
    items.forEach(el => { el.dataset.revealBound = "1"; observer.observe(el); });
  }
  function init() {
    refresh();
    window.IdentityMotion = { refresh };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
