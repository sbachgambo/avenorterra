// Quote form: product list, ?product= preselect, accessible validation, submission.
(function () {
  const form = document.getElementById("quote-form");
  if (!form) return;
  const select = document.getElementById("product-select");
  const status = document.getElementById("form-status");
  const submitBtn = form.querySelector('button[type="submit"]');

  // Product options
  select.innerHTML = '<option value="">Select a product</option>';
  PRODUCTS.forEach(p => select.insertAdjacentHTML("beforeend", `<option value="${p.id}">${p.name}</option>`));
  select.insertAdjacentHTML("beforeend", '<option value="other">Other / multiple products</option>');
  const wanted = new URLSearchParams(location.search).get("product");
  if (wanted) select.value = wanted;

  // Wrap label text, mark required fields, add per-field error slots
  const controls = [...form.querySelectorAll("label > input:not(.hp), label > select, label > textarea")];
  controls.forEach((ctl, i) => {
    const label = ctl.parentElement;
    const textNode = [...label.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    const lbl = document.createElement("span");
    lbl.className = "lbl";
    lbl.textContent = textNode ? textNode.textContent.trim() : "";
    if (textNode) label.replaceChild(lbl, textNode); else label.prepend(lbl);

    if (!ctl.id) ctl.id = "f-" + (ctl.name || i);
    if (ctl.required) {
      const req = document.createElement("span");
      req.className = "req"; req.setAttribute("aria-hidden", "true"); req.textContent = "*";
      lbl.appendChild(req);
      const err = document.createElement("p");
      err.className = "field-error"; err.id = "err-" + ctl.id; err.hidden = true;
      label.insertAdjacentElement("afterend", err);
      ctl.setAttribute("aria-describedby", err.id);
    }
  });

  const note = document.createElement("p");
  note.className = "form-note";
  note.textContent = "Fields marked * are required.";
  form.prepend(note);

  const summary = document.createElement("div");
  summary.className = "error-summary";
  summary.setAttribute("role", "alert");
  summary.setAttribute("tabindex", "-1");
  summary.setAttribute("aria-labelledby", "es-title");
  summary.hidden = true;
  summary.innerHTML = '<h2 id="es-title">There is a problem</h2><ul></ul>';
  form.prepend(summary);

  const nameOf = ctl => (ctl.parentElement.querySelector(".lbl")?.firstChild?.textContent || ctl.name).trim();

  function messageFor(ctl) {
    if (ctl.validity.valueMissing) {
      return ctl.tagName === "SELECT" ? "Select a product." : `Enter your ${nameOf(ctl).toLowerCase()}.`;
    }
    if (ctl.validity.typeMismatch) return "Enter a valid email address, like name@company.com.";
    return "";
  }

  function validate(ctl) {
    const err = document.getElementById("err-" + ctl.id);
    if (!err) return true;
    const msg = ctl.checkValidity() ? "" : messageFor(ctl);
    err.textContent = msg;
    err.hidden = !msg;
    ctl.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  const required = controls.filter(c => c.required);
  required.forEach(ctl => {
    ctl.addEventListener("blur", () => validate(ctl));
    ctl.addEventListener("input", () => { if (ctl.getAttribute("aria-invalid") === "true") validate(ctl); });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.textContent = ""; status.className = "status";

    const bad = required.filter(ctl => !validate(ctl));
    if (bad.length) {
      const ul = summary.querySelector("ul");
      ul.innerHTML = "";
      bad.forEach(ctl => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + ctl.id;
        a.textContent = messageFor(ctl);
        a.addEventListener("click", ev => { ev.preventDefault(); ctl.focus(); });
        li.appendChild(a); ul.appendChild(li);
      });
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;

    submitBtn.disabled = true;
    status.textContent = "Sending...";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        form.reset();
        required.forEach(c => c.setAttribute("aria-invalid", "false"));
        status.textContent = "Thank you. We will reply shortly.";
        status.className = "status ok";
      } else {
        status.textContent = "Something went wrong. Please email us directly.";
        status.className = "status bad";
      }
    } catch {
      status.textContent = "Network error. Please email us directly.";
      status.className = "status bad";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();