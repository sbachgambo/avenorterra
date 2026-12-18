// js/product.js
(function () {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id);
  const body = document.getElementById("p-body");

  if (!p) {
    document.getElementById("p-name").textContent = "Product not found";
    body.innerHTML = '<div><p>We could not find that product. <a href="products.html">Back to all products</a>.</p></div>';
    return;
  }

  document.title = `${p.name} | Avenorterra Limited`;
  document.querySelector('meta[name="description"]').setAttribute("content", p.summary);
  document.getElementById("crumb").textContent = p.name;
  document.getElementById("p-name").textContent = p.name;
  document.getElementById("p-summary").textContent = p.summary;
  document.getElementById("p-cta").href = `contact.html?product=${p.id}`;

  const rows = Object.entries(p.specs)
    .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v ?? "Confirmed with your quote"}</td></tr>`)
    .join("");
  const media = p.image
    ? `<img class="photo-full" src="${p.image}" alt="${p.name}">`
    : '<div class="photo photo-tall" role="img" aria-label="' + p.name + '"></div>';

  body.innerHTML = `
    <div>
      <p>${p.description}</p>
      <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
      <table class="spec"><tbody>${rows}</tbody></table>
      <p class="small" style="margin-top:1rem">Every shipment ships with an invoice, packing list and certificate of origin.</p>
    </div>
    ${media}`;
})();