(function () {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const banner = document.getElementById("cookie-banner");
  const accept = document.querySelector("[data-accept-cookies]");
  try {
    if (banner && !localStorage.getItem("se_cookies_ok")) {
      banner.hidden = false;
    }
    if (accept) {
      accept.addEventListener("click", function () {
        localStorage.setItem("se_cookies_ok", "1");
        banner.hidden = true;
      });
    }
  } catch (e) {}

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", async function () {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        const prev = btn.textContent;
        btn.textContent = "Copiado";
        setTimeout(function () { btn.textContent = prev; }, 1200);
      } catch (err) {
        btn.textContent = "No se pudo copiar";
      }
    });
  });

  const form = document.getElementById("contacto-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const box = document.getElementById("form-success");
      if (box) {
        box.hidden = false;
        form.reset();
      }
    });
  }
})();
