(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [
    ["Products", "products.html"],
    ["Provenance", "provenance.html"],
    ["Compliance", "compliance.html"],
    ["About", "about.html"]
  ];
  const current = href =>
    href === page || (href === "products.html" && page === "product.html")
      ? ' aria-current="page"' : "";

  const header = `
  <header class="site-header">
    <div class="wrap bar">
      <a href="index.html" class="brand" aria-label="Avenorterra Limited, home">
        <img src="assets/logo/horizontal.png" alt="Avenorterra Limited" height="44">
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        Menu
      </button>
      <nav id="nav" class="nav" aria-label="Main">
        ${links.map(([t, h]) => `<a href="${h}"${current(h)}>${t}</a>`).join("")}
        <a href="contact.html" class="btn btn-accent">Request a quote</a>
      </nav>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <img src="assets/logo/seal-white.png" alt="Avenorterra export seal" width="96" height="96">
        <p>Avenorterra Limited<br><span class="small">Origin, verified. Direction, assured.</span></p>
      </div>
      <nav aria-label="Footer">
        <p class="eyebrow">Explore</p>
        <ul>
          <li><a href="products.html">Products</a></li>
          <li><a href="provenance.html">Provenance</a></li>
          <li><a href="compliance.html">Compliance</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </nav>
      <div>
        <p class="eyebrow">Contact</p>
        <ul>
          <li><a href="mailto:info@yourdomain.com">info@yourdomain.com</a></li>
          <li><a href="https://wa.me/234XXXXXXXXXX">WhatsApp</a></li>
          <li>Lagos, Nigeria</li>
        </ul>
      </div>
    </div>
    <div class="wrap"><p class="small legal">&copy; ${new Date().getFullYear()} Avenorterra Limited. All rights reserved.</p></div>
  </footer>`;

  const headerHost = document.getElementById("site-header");
  headerHost.innerHTML = header;
  document.getElementById("site-footer").innerHTML = footer;

  // Mobile menu
  const toggle = headerHost.querySelector(".nav-toggle");
  const nav = headerHost.querySelector("#nav");
  const setOpen = open => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); }
  });

  // Header shadow once the page scrolls
  const onScroll = () => headerHost.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();