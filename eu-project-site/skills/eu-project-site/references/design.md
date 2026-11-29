# Designing the site

Every project gets its own design. Two sites made with this skill should not look like
siblings. The example in `example/` shows the expected level of finish and completeness
only: do not reuse its layout, hero, section order, card styles or fonts.

## Step 1 - Read what was done before

Read `~/.claude/eu-project-site-designs.md` if it exists. It lists earlier sites with their
layout archetype, fonts, hero idea and signature element. The new design must differ from
the most recent three entries in archetype, in heading font and in hero idea.

## Step 2 - Write a design brief before any code

Write six short lines and show them to the user as the plan (do not wait for approval
unless they have asked to review designs first):

1. **Idea** - one sentence that comes from this project's subject, not from "EU project".
   A project about ocean plastics, one about rural midwives and one about AI fraud should
   have nothing visual in common.
2. **Audience and mood** - who reads it and how it should feel (calm, energetic, formal,
   warm, technical, playful).
3. **Layout archetype** - pick one from the list below.
4. **Type** - a heading font and a body font, with the reason.
5. **Colour roles** - which brand colour is the background, which is for text, which is the
   accent. Brand kits give a palette, not a layout: decide how much of the page each
   colour covers. A dark-first site and a paper-white site from the same palette are both
   valid.
6. **Signature element** - one memorable thing derived from the logo or subject (a shape
   from the logo used as a mask or divider, a hand-drawn line, an oversized number, a map,
   a recurring motif). One, done well.

## Layout archetypes

Pick one and commit to it. Do not blend them into the average.

- **Editorial** - magazine feel: narrow text column, large serif or display headings, pull
  quotes, big figures set in the margin, few boxes.
- **Poster** - one huge typographic statement as hero, strong colour blocks, sections as
  full-width bands with alternating colours.
- **Story scroll** - the page is a path: a vertical line or journey runs through it and
  sections hang off it as stations (works well when the project has clear phases).
- **Map** - geography leads: partner countries shown on a simple drawn map or as a route,
  partners and activities are organised by place.
- **Notebook** - friendly and tactile: paper texture by CSS, taped or tilted cards,
  handwriting-style accents, suited to youth, schools and community projects.
- **Data desk** - numbers lead: a grid of indicators and targets up front, compact,
  suited to research and technical projects.
- **Split screen** - a fixed side panel (logo, navigation, EU emblem) with content
  scrolling beside it on desktop, collapsing to a normal page on phones.
- **Gallery** - photo-led, when the user supplies good photographs with consent: large
  images, short captions, little chrome.

If none fits the idea, invent another and name it in the brief.

## Things to vary on purpose

Section order after the hero, how partners are shown (cards, a row, a table, on a map),
how the timeline is drawn (horizontal, vertical, calendar, numbered steps), corner style
(sharp, soft, pill), density, whether sections are separated by colour, by lines or by
white space, illustration style (none, geometric, line drawing made in SVG), button shape,
navigation style (top bar, side panel, floating pill).

## Type

Use the brand kit font when it is freely licensed. Otherwise choose fonts that suit the
idea; do not default to the fonts of the example. Fonts must be self-hosted. Download
`woff2` files into `public/assets/fonts/` from the Fontsource CDN, for example:

```
https://cdn.jsdelivr.net/fontsource/fonts/<font-id>@latest/latin-400-normal.woff2
https://cdn.jsdelivr.net/fontsource/fonts/<font-id>@latest/latin-700-normal.woff2
https://cdn.jsdelivr.net/fontsource/fonts/<font-id>:vf@latest/latin-wght-normal.woff2   (variable fonts)
```

Add the `latin-ext` files as well when a site language needs them (Polish, Czech, Turkish,
Romanian, Hungarian, Croatian, Lithuanian and others), and the `greek` or `cyrillic` files
for Greek or Bulgarian. Check that the font really contains the characters: render a line
of each language and look at it. If a download fails, fall back to a system font stack and
say so. Only open-licence fonts (OFL, Apache).

Ideas by character, to widen the choice, not to pick from blindly: Fraunces, Newsreader,
Source Serif 4, Playfair Display (editorial); Space Grotesk, Sora, Manrope, Plus Jakarta
Sans (modern); Bricolage Grotesque, Unbounded, Archivo (poster); Nunito, Quicksand, Baloo 2
(friendly); IBM Plex Sans and Mono, JetBrains Mono (technical); Atkinson Hyperlegible,
Lexend (high legibility, for older or low-vision readers); Caveat, Kalam (handwritten
accents only).

## What never changes

Design freedom stops at these. They hold for every site.

- Everything in `references/eu-rules.md`: EU emblem in hero and footer and at least as
  prominent as any partner logo, on a white or very light surface; official disclaimer in
  the footer; coordinator first.
- The translation mechanism from `template/` (`data-i18n` keys, `i18n.js`, `main.js`).
- Readable for the real audience: body text at least 17px, contrast of at least 4.5:1 for
  text, visible keyboard focus, works at 360px wide without sideways scrolling, respects
  reduced-motion. For older adults or low digital confidence: at least 18px, a "larger
  text" button, calm motion, plain navigation.
- No external requests: no CDN links, trackers or embedded fonts in the published page.
- Sections a project site needs, in whatever order and form: what the project is, project
  facts (programme, number, dates, grant, countries), objectives, who it is for,
  activities, expected results, timeline, news and events, partners, contact.

## Step 3 - Record the design

After the site is finished, append one entry to `~/.claude/eu-project-site-designs.md`
(create the file if needed):

```
## <Project name> - <date>
- Archetype: ...
- Fonts: heading ..., body ...
- Colour approach: ...
- Hero idea: ...
- Signature element: ...
```
