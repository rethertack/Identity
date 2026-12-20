/* MD Eyasin runtime: dark-only, low-workload and responsive. */
(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover:hover) and (pointer:fine)").matches;

  // Lock the site to its single dark appearance, independent of old local preferences.
  document.documentElement.dataset.theme = "dark";
  document.documentElement.style.colorScheme = "dark";
  try { localStorage.removeItem("eyasin-theme"); } catch (_) {}

  // Replace the previous profile URL after app.js hydrates profile.json; preserve profile.json data.
  const avatar = $("#hero-avatar");
  if (avatar) {
    const portraitURL = new URL("media/images/md-eyasin-profile.png", document.baseURI).href;
    const applyPortrait = () => {
      if (avatar.getAttribute("src") !== portraitURL) avatar.setAttribute("src", portraitURL);
      avatar.setAttribute("fetchpriority", "high");
      avatar.setAttribute("decoding", "async");
    };
    applyPortrait();
    const avatarObserver = new MutationObserver(applyPortrait);
    avatarObserver.observe(avatar, { attributes: true, attributeFilter: ["src"] });
    avatar.addEventListener("error", () => {
      avatarObserver.disconnect();
      avatar.removeAttribute("src");
      avatar.alt = "MD Eyasin profile portrait unavailable";
    }, { once: true });
  }

  // Keep the existing app.js menu handler as the sole click owner; sync the drawer overlay.
  const menu = $("#menu-toggle"), nav = $("#main-nav"), scrim = $("#drawer-scrim");
  if (menu && nav && scrim) {
    const syncDrawer = () => {
      const open = nav.classList.contains("open");
      scrim.classList.toggle("show", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      document.body.style.overflow = open && innerWidth <= 700 ? "hidden" : "";
    };
    new MutationObserver(syncDrawer).observe(nav, { attributes: true, attributeFilter: ["class"] });
    scrim.addEventListener("click", () => nav.classList.remove("open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
    document.addEventListener("keydown", e => { if (e.key === "Escape") nav.classList.remove("open"); });
    syncDrawer();
  }

  // One throttled scroll handler updates progress and the 3D stage only when necessary.
  const progressBar = $("#scroll-progress");
  const stage = $("#showcase-stage");
  let scrollQueued = false;
  function updateOnScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progressBar) progressBar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    scrollQueued = false;
  }
  addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateOnScroll);
  }, { passive: true });
  addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  // Interactive 3D is user-controlled by default. No perpetual RAF loop.
  const object = $("#showcase-object");
  const laptop = $("#laptop-object"), board = $("#board-object");
  const label = $("#object-label"), rotationButton = $("#rotation-toggle");
  if (stage && object && laptop && board) {
    let rx = -8, ry = -18, active = "laptop", dragging = false, lastX = 0, lastY = 0;
    let spinning = false, frame = 0, inView = false, lastFrame = 0;
    const render = () => { object.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const stopSpin = () => { spinning = false; if (frame) cancelAnimationFrame(frame); frame = 0; };
    const spinFrame = now => {
      if (!spinning || !inView || document.hidden) { frame = 0; return; }
      if (!lastFrame || now - lastFrame >= 40) { ry += .55; render(); lastFrame = now; }
      frame = requestAnimationFrame(spinFrame);
    };
    const startSpin = () => {
      if (reduced || !inView || spinning) return;
      spinning = true; lastFrame = 0; frame = requestAnimationFrame(spinFrame);
    };
    const select = which => {
      active = which;
      laptop.hidden = which !== "laptop";
      board.hidden = which !== "board";
      if (label) label.textContent = which === "laptop" ? "01 / LAPTOP · PRODUCT STUDY" : "02 / ESP32 · BOARD STUDY";
      document.querySelectorAll("[data-object]").forEach(b => b.classList.toggle("active", b.dataset.object === which));
      rx = which === "laptop" ? -8 : 28; ry = -18; render();
    };
    document.querySelectorAll("[data-object]").forEach(button => button.addEventListener("click", () => select(button.dataset.object)));
    if (rotationButton) {
      rotationButton.textContent = "Enable rotation";
      rotationButton.addEventListener("click", () => {
        if (spinning) { stopSpin(); rotationButton.textContent = "Resume rotation"; }
        else { startSpin(); rotationButton.textContent = "Pause rotation"; }
      });
    }
    const reset = $("#reset-object");
    if (reset) reset.addEventListener("click", () => { stopSpin(); rx = active === "laptop" ? -8 : 28; ry = -18; render(); if (rotationButton) rotationButton.textContent = "Enable rotation"; });
    stage.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" || event.pointerType === "pen" || event.pointerType === "touch") {
        dragging = true; lastX = event.clientX; lastY = event.clientY;
        try { stage.setPointerCapture(event.pointerId); } catch (_) {}
      }
    });
    stage.addEventListener("pointermove", event => {
      if (!dragging) return;
      stopSpin();
      ry += (event.clientX - lastX) * .45;
      rx -= (event.clientY - lastY) * .35;
      lastX = event.clientX; lastY = event.clientY; render();
    }, { passive: true });
    const release = () => { dragging = false; };
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointercancel", release);
    if ("IntersectionObserver" in window) {
      const stageObserver = new IntersectionObserver(entries => {
        inView = !!entries[0]?.isIntersecting;
        if (!inView) stopSpin();
      }, { threshold: 0.12 });
      stageObserver.observe(stage);
    } else inView = true;
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopSpin(); });
    render();
  }

  // Desktop-only pointer response, with no listeners on touch-first devices.
  if (!reduced && finePointer) {
    const hero = $("#hero-parallax");
    if (hero) {
      const portrait = $(".hero-portrait", hero);
      hero.addEventListener("pointermove", event => {
        if (!portrait) return;
        const r = hero.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        portrait.style.transform = `translate3d(${x * 5}px,${y * 4}px,0)`;
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { if (portrait) portrait.style.transform = ""; });
    }
  }
})();
