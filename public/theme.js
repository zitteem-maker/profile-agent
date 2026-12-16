// Thème sombre / clair. Sombre par défaut ; le choix est mémorisé dans ce navigateur uniquement
// (stockage local, jamais envoyé au serveur). Script chargé dans <head> pour éviter tout flash.
(function () {
  var KEY = "ez-theme";
  var root = document.documentElement;
  function read() {
    try { return localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch (e) { return "dark"; }
  }
  root.dataset.theme = read();

  var ATTRS = 'width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var SUN = "<svg " + ATTRS + '><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = "<svg " + ATTRS + '><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function wire() {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    function refresh() {
      var dark = root.dataset.theme !== "light";
      var en = (root.lang || "fr").slice(0, 2) === "en";
      var text = en
        ? (dark ? "Switch to light theme" : "Switch to dark theme")
        : (dark ? "Passer au thème clair" : "Passer au thème sombre");
      button.innerHTML = dark ? SUN : MOON;
      button.setAttribute("aria-label", text);
      button.title = text;
    }
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      refresh();
      window.dispatchEvent(new Event("themechange"));
    });
    new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["lang"] });
    refresh();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
