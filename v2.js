(function () {
  document.documentElement.classList.add("js");

  // Barre de navigation : transparente sur la photo d'accueil, blanche ensuite
  var nav = document.querySelector(".nav");
  var hero = document.querySelector(".hero2");
  function navState() {
    var limit = hero.offsetTop + hero.offsetHeight - nav.offsetHeight - 8;
    nav.classList.toggle("is-solid", window.scrollY > limit);
  }
  navState();
  addEventListener("scroll", navState, { passive: true });
  addEventListener("resize", navState);

  // Carte : onglets alimentés par la carte complète (une seule source pour les plats)
  var tabs = document.getElementById("carte-tabs");
  var panel = document.getElementById("carte-panel");
  var cats = [].slice.call(document.querySelectorAll("#la-carte .menu__cat"));
  var buttons = cats.map(function (cat, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "tab-" + cat.id;
    b.setAttribute("aria-controls", "carte-panel");
    var h = cat.querySelector("h3").cloneNode(true);
    var small = h.querySelector("small");
    if (small) small.remove();
    b.textContent = h.textContent.trim().replace(/^Bar (à|de) /, "").replace(/^./, function (c) { return c.toUpperCase(); });
    b.addEventListener("click", function () { select(i, false); });
    tabs.appendChild(b);
    return b;
  });
  function select(i, focus) {
    buttons.forEach(function (b, j) {
      b.setAttribute("aria-selected", j === i);
      b.tabIndex = j === i ? 0 : -1;
    });
    panel.textContent = "";
    panel.setAttribute("aria-labelledby", buttons[i].id);
    cats[i].querySelectorAll(".dish").forEach(function (d) { panel.appendChild(d.cloneNode(true)); });
    if (focus) buttons[i].focus();
  }
  tabs.addEventListener("keydown", function (e) {
    var i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % buttons.length, true); }
    if (e.key === "ArrowLeft") { e.preventDefault(); select((i - 1 + buttons.length) % buttons.length, true); }
  });
  if (buttons.length) select(0, false);

  // Panneau « Réserver une table »
  var resa = document.getElementById("reserver");
  var status = document.getElementById("resa-status");
  document.querySelectorAll("[data-open-resa]").forEach(function (el) {
    el.addEventListener("click", function () {
      status.textContent = document.getElementById("today-state").textContent + ". " + document.getElementById("today-detail").textContent;
      resa.showModal();
    });
  });
  resa.querySelector("[data-close-resa]").addEventListener("click", function () { resa.close(); });
  resa.addEventListener("click", function (e) { if (e.target === resa) resa.close(); });

  // Apparition douce des blocs au défilement
  var items = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
