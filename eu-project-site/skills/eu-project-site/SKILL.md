---
name: eu-project-site
description: Builds a complete multilingual project website for an EU-funded project (Erasmus+ KA210/KA220, CERV, ESC and similar) from the project's own documents - the application form, brand kit, partner logos, partner contact sheet and EU co-funding logos - then checks it and prepares it for publishing to Hostinger. This skill should be used when the user asks to "create a website for our EU project", "build the project website", "make an Erasmus+ project site", "new project website from the application form", shares a Drive folder of project documents and wants a site, or asks to update or publish a site made with this skill.
---

# EU project website builder

Build a static, multilingual project website from the project's documents. The person asking
is usually a project manager, not a developer: use plain language, do the technical work
yourself, and ask only for what cannot be found in the documents.

All paths below are relative to this skill's base directory unless they start with the
project folder.

## 1. Collect the inputs

Ask once, in one message, for whatever is missing. Accept Google Drive links (read them with
the Google Drive connector), or files placed in the working folder.

| Input | Needed | Used for |
|---|---|---|
| Application form (PDF) | Required | All facts and text |
| Brand kit (logo, colours, font) | Required | Look and feel |
| Partner logos, and which partner is coordinator | Required | Partners section |
| Partner sheet (websites, social links) | Required | Partner links |
| EU co-funding logos | Required | Hero and footer |
| Grant agreement | Helpful | Project number, disclaimer wording |
| Event material (agenda, info pack, slides, photos) | Optional | News section |

If a Drive link cannot be read, say so and ask the user to check sharing or drop the files
into the folder. Never guess the contents of a document that could not be opened.

Keep source documents outside `public/`. Only `public/` is ever published.

## 2. Extract the facts

Read the application form fully (it is long - dump it to text and read it in parts). Pull:
title, acronym, project number, programme and action type, start and end dates, grant
amount, priorities and topics, objectives, target groups and their needs, motivation and
evidence (statistics with their sources), activities or work packages with lead partner and
dates, expected results and indicators, partners (legal name, city, country, role),
associated organisations, dissemination plans, sustainability.

Then read the rest: brand kit (hex colours, font, logo story), partner sheet, grant agreement
(Article 17 for the disclaimer), event documents.

Use only facts found in the documents. Do not invent statistics, dates, quotes, testimonials
or training content. If a section has nothing to say yet (for example results before the
project has run), write what is planned and say that it is planned.

## 3. Design and build the site

Every project gets its own design. Read `references/design.md` now and follow it: check the
log of earlier designs, write the six-line design brief, pick a layout archetype and fonts
that differ from recent sites, and build the look from this project's subject and brand kit.
If a general design skill is available in this session (for example a frontend or artifact
design skill), load it too and apply it within the limits in `references/design.md`.

1. Copy `template/` into the project folder. It holds only what every site shares: the
   translation mechanism (`main.js`, `i18n.js`), a bare `index.html` and base stylesheet
   with the required pieces marked, the EU emblem, the Hostinger publish script, and
   `CLAUDE.md` and `START-HERE.txt` to fill in. The header, hero, sections, footer layout
   and all styling are yours to design.
2. `example/` is a finished site from one real project. Read it to see the expected depth
   of content and how translations are organised. Do not copy its layout, stylesheet, hero
   or fonts, and let none of its text remain.
3. Prepare images into `public/assets/img/`: trim empty margins from logos, resize large
   files to about 1100px wide, make a square `favicon.png` from the logo mark. Keep the
   supplied EU emblem unmodified apart from resizing; replace the bundled English emblem
   with the user's file.
4. Write the English text into `public/index.html`, giving every visible text a
   `data-i18n` key. Cover what a project site needs (what the project is, project facts,
   objectives, who it is for, activities, expected results, timeline, news and events,
   partners, contact), in the order and form the design calls for.
5. Translate into every other site language in `public/assets/js/i18n.js`; add a language
   button per language in the header and list them in `SUPPORTED` in `main.js`. Default
   languages are English plus the national language of each partner country; confirm the
   list with the user if it is unclear.
6. Apply every rule in `references/eu-rules.md`. They are obligations of the grant, not
   style preferences, and no design idea overrides them.
7. Append the finished design to the log, as `references/design.md` describes.

Write for the project's real audience. If the target group is older adults or people with
low digital confidence, keep sentences short, text large, and the tone calm.

## 4. Check before showing it

Run the checker and fix everything it reports:

```
node <skill base dir>/scripts/check-site.mjs <project folder>/public
```

Then look at the result: take full-page screenshots at desktop width (about 1360px) and
phone width (about 500px), in at least two languages, with a headless browser if one is
installed, and read the screenshots. Fix overflowing logos, broken layouts and untranslated
text. Then judge the design honestly against the brief: if it looks like a generic
template or like the example, rework the hero and the signature element before showing it. If no browser is available, say that the visual check was not done.

## 5. Hand over

1. Fill in `CLAUDE.md` and `START-HERE.txt` in the project folder (copied from the
   template): replace every `{{...}}` placeholder. These let the user, or a colleague,
   update and publish the site later by talking to Claude in that folder.
2. Tell the user how to preview: open `public/index.html` in a browser.
3. Publish only when asked, following the steps in the project's `CLAUDE.md`. Publishing to
   Hostinger overwrites the website on that domain and cannot be undone: always confirm the
   exact domain first.
4. To send the site to someone else, zip the project folder without source documents and
   without `.hostinger-token`.

## 6. Always finish with open questions

End with a short list for the project manager to decide or verify. Always include:

- Which disclaimer wording applies (see `references/eu-rules.md`).
- That translations were machine-made and need a native speaker from a partner organisation.
- Any logo that is low resolution, has no transparent version, or is missing.
- Any published document that contains personal data.
- Anything in the documents that was contradictory or unclear (for example a meeting date
  that differs between the application and the agenda).

## Updating an existing site

When the project folder already holds a site made with this skill, do not rebuild it.
Follow that folder's `CLAUDE.md`, change the text in all languages together, run the
checker again, and publish only when asked.
