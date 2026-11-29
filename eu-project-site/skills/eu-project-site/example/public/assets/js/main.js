// language switch, text size, mobile menu.
// English lives in index.html; other languages live in assets/js/i18n.js.
(function () {
  var SUPPORTED = ["en", "nl", "it"];
  var dict = window.SITE_I18N || {};
  var nodes = document.querySelectorAll("[data-i18n]");
  var altNodes = document.querySelectorAll("[data-i18n-alt]");
  var titleNodes = document.querySelectorAll("[data-i18n-title]");
  var en = { __title: document.title };

  // Capture English from the page so it is the single source for EN text.
  nodes.forEach(function (n) { var k = n.dataset.i18n; if (!(k in en)) en[k] = n.textContent; });
  altNodes.forEach(function (n) { en[n.dataset.i18nAlt] = n.getAttribute("alt"); });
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
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    if (remember) {
      store("site-lang", lang);
      var url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
  }

  var fromUrl = new URLSearchParams(location.search).get("lang");
  var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  setLang(fromUrl || read("site-lang") || browser, false);

  document.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang, true); });
  });

  // Larger text
  var sizeBtn = document.querySelector(".size-btn");
  function setBig(on) {
    document.documentElement.classList.toggle("big", on);
    sizeBtn.setAttribute("aria-pressed", String(on));
  }
  setBig(read("site-big") === "1");
  sizeBtn.addEventListener("click", function () {
    var on = !document.documentElement.classList.contains("big");
    setBig(on);
    store("site-big", on ? "1" : "0");
  });

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });
})();
