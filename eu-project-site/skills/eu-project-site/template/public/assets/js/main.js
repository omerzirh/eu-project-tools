// Language switch, optional larger-text button, optional mobile menu.
// English lives in index.html; other languages live in assets/js/i18n.js.
// Keep SUPPORTED in step with the language buttons (data-lang) in index.html.
(function () {
  var SUPPORTED = ["en"];
  var dict = window.SITE_I18N || {};
  var nodes = document.querySelectorAll("[data-i18n]");
  var altNodes = document.querySelectorAll("[data-i18n-alt]");
  var titleNodes = document.querySelectorAll("[data-i18n-title]");
  var en = { __title: document.title };

  // Capture English from the page so it is the single source for EN text.
  nodes.forEach(function (n) { var k = n.dataset.i18n; if (!(k in en)) en[k] = n.textContent; });
  altNodes.forEach(function (n) { en[n.dataset.i18nAlt] = n.getAttribute("alt"); });
  titleNodes.forEach(function (n) { var k = n.dataset.i18nTitle; if (!(k in en)) en[k] = n.getAttribute("title"); });
  dict.en = en;

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function setLang(lang, remember) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    var d = dict[lang] || en;
    var t = function (k) { return d[k] != null ? d[k] : en[k]; };
    nodes.forEach(function (n) { n.textContent = t(n.dataset.i18n); });
    altNodes.forEach(function (n) { n.setAttribute("alt", t(n.dataset.i18nAlt)); });
    titleNodes.forEach(function (n) { n.setAttribute("title", t(n.dataset.i18nTitle)); });
    document.documentElement.lang = lang;
    document.title = d.__title || en.__title;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    if (remember) {
      store("site-lang", lang);
      try {
        var url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      } catch (e) {}
    }
  }

  var fromUrl = new URLSearchParams(location.search).get("lang");
  var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  setLang(fromUrl || read("site-lang") || browser, false);

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });

  // Optional: larger text (adds class "big" to <html>; define html.big { font-size: ... } in CSS)
  var sizeBtn = document.querySelector(".size-btn");
  if (sizeBtn) {
    var setBig = function (on) {
      document.documentElement.classList.toggle("big", on);
      sizeBtn.setAttribute("aria-pressed", String(on));
    };
    setBig(read("site-big") === "1");
    sizeBtn.addEventListener("click", function () {
      var on = !document.documentElement.classList.contains("big");
      setBig(on);
      store("site-big", on ? "1" : "0");
    });
  }

  // Optional: mobile menu (button .menu-btn toggles class "open" on #nav)
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }
})();
