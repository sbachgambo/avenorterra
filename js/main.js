// Home page: product cards.
(function () {
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const grid = document.getElementById("product-grid");
  if (!grid || !window.PRODUCTS) return;

  PRODUCTS.slice(0, 6).forEach(p => {
    const media = p.image
      ? `<img src="${p.image}" alt="" width="640" height="480" loading="lazy">`
      : '<div class="photo" aria-hidden="true"></div>';
    grid.insertAdjacentHTML("beforeend", `
      <a class="card card-link card-media" href="product.html?id=${p.id}">
        ${media}
        <h3>${p.name}</h3>
        <p>${p.summary}</p>
        <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        <span class="card-cta">View specifications ${arrow}</span>
      </a>`);
  });
})();