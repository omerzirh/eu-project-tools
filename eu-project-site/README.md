# eu-project-site

Builds a complete, multilingual website for an EU-funded project (Erasmus+ and similar)
from the project's own documents, following the EU visibility rules, and prepares it for
publishing to Hostinger.

## What it does

Give Claude the project documents and it will:

1. Read the application form, brand kit, partner sheet and event documents.
2. Build the website: hero, project card, objectives, target groups, activities, results,
   timeline, news, partners, contact, footer with the EU emblem and official disclaimer.
3. Translate it into the languages of the partner countries.
4. Check it (missing translations, missing files, EU emblem, disclaimer wording).
5. Leave a folder that can be published to Hostinger by asking Claude, plus a list of
   questions for the project manager to confirm.

## Install

In Claude Code:

    /plugin marketplace add omerzirh/eu-project-tools
    /plugin install eu-project-site@eu-project-tools

## How to use

Open Claude Code in a new, empty folder for the project and write, for example:

    Create the website for our new EU project. Here are the documents:
    - Application form: <Drive link>
    - Brand kit: <Drive link>
    - Partner logos: <Drive link> (coordinator is ...)
    - Partner websites sheet: <Drive link>
    - EU co-funding logos: <Drive link>

You can also type `/eu-project-site`. Files can be dropped into the folder instead of
shared as links.

## What you need

- Claude Code.
- The Google Drive connector, if the documents are shared as Drive links.
- Node.js 20 or newer, for the checker and for publishing (Claude helps install it).
- For publishing: a Hostinger Web or Cloud hosting plan and a Hostinger API token
  (hPanel → profile → Account → API). The token is stored in the project folder as
  `.hostinger-token` and is never published.

## Good to know

- Publishing replaces whatever is on that domain. Claude always asks you to confirm the
  domain first.
- Translations are made by Claude. Ask a native speaker at a partner organisation to read
  them before the site goes public.
- The footer disclaimer uses the official EACEA wording. Projects managed by a National
  Agency should confirm the wording with that agency.

## Safety

- Your Hostinger API token is stored only in your own project folder (`.hostinger-token`).
  It is never part of this plugin and never published with a website.
- Only the `public/` folder of a project is published. Keep application forms, grant
  agreements and other source documents outside it.
- The plugin sends nothing anywhere by itself. Publishing happens only when you ask, to the
  domain you confirm.

## Licence

MIT, see `LICENSE` in the repository root. Fonts, the EU emblem and the official disclaimer
texts have their own terms, listed there.
