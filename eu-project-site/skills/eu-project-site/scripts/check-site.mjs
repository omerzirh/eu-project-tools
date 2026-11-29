#!/usr/bin/env node
// Checks a site built from the eu-project-site template.
//   node check-site.mjs <path to public folder>
// Exit code 1 when something must be fixed; warnings do not fail the check.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const site = process.argv[2];
if (!site || !existsSync(join(site, "index.html"))) {
  console.error("Usage: node check-site.mjs <path to public folder containing index.html>");
  process.exit(1);
}
const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(site, "index.html"), "utf8");
const errors = [], warnings = [];

// 1. Translations cover every key
const keys = new Set([...html.matchAll(/data-i18n(?:-alt|-title)?="([^"]+)"/g)].map((m) => m[1]));
let dict = {};
const i18nPath = join(site, "assets/js/i18n.js");
if (existsSync(i18nPath)) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(i18nPath, "utf8"), sandbox);
  dict = sandbox.window.SITE_I18N || sandbox.window.SAFEAGE_I18N || {};
} else warnings.push("No assets/js/i18n.js: the site has one language only.");
for (const [lang, d] of Object.entries(dict)) {
  const missing = [...keys].filter((k) => !(k in d));
  if (missing.length) errors.push(`Language "${lang}" is missing ${missing.length} text(s): ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? " ..." : ""}`);
  const unused = Object.keys(d).filter((k) => !keys.has(k) && k !== "__title");
  if (unused.length) warnings.push(`Language "${lang}" has ${unused.length} unused text(s): ${unused.slice(0, 8).join(", ")}`);
  if (!d.__title) warnings.push(`Language "${lang}" has no page title (__title).`);
}

// 2. Language buttons match the translations
const buttons = [...html.matchAll(/data-lang="([a-z-]+)"/g)].map((m) => m[1]);
for (const b of buttons) if (b !== "en" && !dict[b]) errors.push(`Language button "${b}" has no translations in i18n.js.`);
for (const l of Object.keys(dict)) if (!buttons.includes(l)) errors.push(`Translations for "${l}" exist but there is no language button.`);
const mainPath = join(site, "assets/js/main.js");
if (existsSync(mainPath)) {
  const m = readFileSync(mainPath, "utf8").match(/SUPPORTED\s*=\s*\[([^\]]*)\]/);
  const supported = m ? [...m[1].matchAll(/"([a-z-]+)"/g)].map((x) => x[1]) : [];
  for (const b of buttons) if (!supported.includes(b)) errors.push(`Language "${b}" is not in SUPPORTED in main.js.`);
}

// 3. Every local file the page points to exists
for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const ref = m[1];
  if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
  if (!existsSync(join(site, ref.split("?")[0]))) errors.push(`Missing file: ${ref}`);
}

// 4. Nothing left over from the example project
const leftovers = ["SafeAge", "000450414", "Samen Leven", "Purmerend", "BARIS", "Germani", "Benelux", "Spot the fake", "grandchild"];
const css = existsSync(join(site, "assets/css/style.css")) ? readFileSync(join(site, "assets/css/style.css"), "utf8") : "";
const allText = html + JSON.stringify(dict) + css;
const found = leftovers.filter((w) => allText.toLowerCase().includes(w.toLowerCase()));
if (found.length) errors.push(`Text from the example project is still present: ${found.join(", ")}. Replace it (ignore only if this really is that project).`);
if (/\{\{[^}]+\}\}/.test(html)) errors.push("Unfilled {{placeholder}} in index.html.");

// 4b. The design is this project's own, not the example's
const examplePath = join(here, "../example/public/assets/css/style.css");
if (css && existsSync(examplePath)) {
  const rules = (t) => new Set(t.split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter((l) => l.length > 30 && !l.startsWith("/*") && !l.startsWith("@font-face")));
  const basePath = join(here, "../template/public/assets/css/style.css");
  const base = existsSync(basePath) ? rules(readFileSync(basePath, "utf8")) : new Set();
  const mine = new Set([...rules(css)].filter((l) => !base.has(l))), theirs = rules(readFileSync(examplePath, "utf8"));
  const same = [...mine].filter((l) => theirs.has(l)).length;
  const share = mine.size ? same / mine.size : 0;
  if (share > 0.4) errors.push(`The stylesheet is ${Math.round(share * 100)}% identical to the example project. Design this site from its own brief (references/design.md).`);
  else if (share > 0.2) warnings.push(`The stylesheet shares ${Math.round(share * 100)}% of its rules with the example project. Check the design is really this project's own.`);
}
if (/class="lens|class="handle|class="bubble/.test(html)) errors.push("The hero of the example project (magnifying glass) is still in index.html.");

// 5. EU emblem and disclaimer
if (!/eu-co-funded|co-funded|cofunded|funded-by/i.test(html)) errors.push("No EU co-funding emblem found in index.html.");
const emblemCount = (html.match(/<img[^>]+(eu-co-funded|co-funded|cofunded|funded-by)[^>]*>/gi) || []).length;
if (emblemCount === 1) warnings.push("EU emblem appears once: it should be in both the hero and the footer.");
const official = JSON.parse(readFileSync(join(here, "../references/disclaimers-eacea.json"), "utf8"));
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
const enDisc = (html.match(/data-i18n="disclaimer"[^>]*>([\s\S]*?)</) || [])[1];
if (!enDisc) errors.push("No disclaimer (data-i18n=\"disclaimer\") in index.html.");
else if (norm(enDisc) !== norm(official.en)) warnings.push("English disclaimer differs from the official EACEA text. Fine only if the user supplied official wording from their National Agency.");
for (const [lang, d] of Object.entries(dict)) {
  if (!d.disclaimer) continue;
  if (!official[lang]) warnings.push(`No official disclaimer bundled for "${lang}": confirm the wording with the user.`);
  else if (norm(d.disclaimer) !== norm(official[lang])) warnings.push(`Disclaimer for "${lang}" differs from the official EACEA text. Fine only if the user supplied official wording.`);
}

// 6. Basics
if ((html.match(/<h1[\s>]/g) || []).length !== 1) warnings.push("The page should have exactly one <h1>.");
if (/<img(?![^>]*\balt=)[^>]*>/i.test(html)) errors.push("An image has no alt text.");
if (/fonts\.googleapis|googletagmanager|google-analytics/.test(html + css)) errors.push("External fonts or trackers found: serve everything from the site itself.");

for (const w of warnings) console.log("WARNING  " + w);
for (const e of errors) console.log("FIX      " + e);
console.log(`\n${keys.size} texts, ${Object.keys(dict).length + 1} language(s), ${errors.length} to fix, ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
