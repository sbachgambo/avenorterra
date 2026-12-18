// Review-mode notice. Delete this file and its script tags before launch.
(function () {
  try { if (sessionStorage.getItem("review-notice-closed")) return; } catch (e) {}

  const css = document.createElement("style");
  css.textContent = `
    .review-bar{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;align-items:center;
      justify-content:center;gap:1rem;padding:.75rem 1rem calc(.75rem + env(safe-area-inset-bottom));
      background:#071F3D;color:#fff;font:500 .95rem/1.4 "Source Sans 3",system-ui,sans-serif;
      border-top:3px solid #C8102E;box-shadow:0 -10px 30px -12px rgba(0,0,0,.4)}
    .review-bar p{margin:0;max-width:760px}
    .review-bar button{flex-shrink:0;min-height:44px;padding:0 1rem;font:600 .9rem "Source Sans 3",system-ui,sans-serif;
      color:#fff;background:transparent;border:1.5px solid rgba(255,255,255,.6);border-radius:8px;cursor:pointer}
    .review-bar button:hover{background:rgba(255,255,255,.12)}`;
  document.head.appendChild(css);

  const bar = document.createElement("div");
  bar.className = "review-bar";
  bar.setAttribute("role", "note");
  bar.innerHTML =
    '<p><strong>Draft for review.</strong> The product range, contact details and company facts are placeholders until you confirm them.</p>' +
    '<button type="button">Dismiss</button>';
  bar.querySelector("button").addEventListener("click", () => {
    bar.remove();
    try { sessionStorage.setItem("review-notice-closed", "1"); } catch (e) {}
  });
  document.body.appendChild(bar);
})();