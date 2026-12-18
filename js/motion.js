// Avenorterra motion: scroll reveal, timeline scrub, progress bar, route pause.
(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  /* ---------- 1. Scroll reveal ---------- */
  const targets = new Set();

  document.querySelectorAll("[data-stagger], .grid, .steps, .docs, .pillars, .timeline").forEach(box => {
    [...box.children].forEach((el, i) => {
      if (targets.has(el)) return;
      el.style.setProperty("--i", i);
      targets.add(el);
    });
  });
  document.querySelectorAll(".section-head, .split > *, .cta-band .wrap, .table-wrap").forEach(el => {
    if (!el.closest("[data-stagger]")) targets.add(el);
  });
  document.querySelectorAll("[data-reveal]").forEach(el => targets.add(el));

  if (reduce || !("IntersectionObserver" in window)) {
    // Final state immediately: nothing hidden, nothing animated
    targets.forEach(el => { el.classList.add("is-in"); el.removeAttribute("data-reveal"); });
  } else {
    targets.forEach(el => el.setAttribute("data-reveal", ""));
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-in");
        io.unobserve(el);
        // hand control back to normal styles once the reveal ends, so hover effects work
        setTimeout(() => el.removeAttribute("data-reveal"), 1200);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(el => io.observe(el));
  }

  /* ---------- 2. Scroll progress bar + timeline scrub ---------- */
  let bar = null;
  if (!reduce) {
    bar = document.createElement("div");
    bar.className = "progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
  }
  const tl = document.querySelector(".timeline");
  const steps = tl ? [...tl.children] : [];

  function update() {
    const max = root.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    if (tl) {
      let p = 1;
      if (!reduce) {
        const r = tl.getBoundingClientRect();
        p = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)));
      }
      tl.style.setProperty("--p", p.toFixed(3));
      steps.forEach((li, i) => li.classList.toggle("is-on", p * steps.length > i));
    }
  }
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  /* ---------- 3. Pause looping route animation when offscreen or tab hidden ---------- */
  const route = document.querySelector(".route");
  if (route) {
    let inView = true;
    let visible = !document.hidden;
    const apply = () => {
      const run = inView && visible && !reduce;
      try { run ? route.unpauseAnimations() : route.pauseAnimations(); } catch (e) { /* older browsers */ }
      route.classList.toggle("is-paused", !run);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; apply(); }).observe(route);
    }
    document.addEventListener("visibilitychange", () => { visible = !document.hidden; apply(); });
    apply();
  }
})();