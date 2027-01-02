# 💫 ltatarev.github.io

[![GitHub Pages](https://github.com/ltatarev/ltatarev.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ltatarev/ltatarev.github.io/actions/workflows/deploy.yml)
![eslint](https://user-images.githubusercontent.com/38048916/207945659-c4ed8358-6824-4aa1-9860-652834aa6308.svg)

Personal landing page built with Next.js (App Router), statically exported and deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run lint
```

## Structure

```
app/          routes (/, and one folder per app under app/(product): /photo-cleanup,
              /keepsake; /lumee redirects to lumee.neatlittle.app; /moviest redirects, see "Moviest" below) + globals.css. /mystery-nook redirects to
              mysterynook.neatlittle.app, but see "Mystery Nook switch" below
components/   UI — MenuBar, Hero/Scrapbook, Finder, ControlCenter, Reminders, Contact, Dock
content/      Markdown copies of Photo Cleanup's legal documents, see below
lib/          project + experience data, shared clock and reveal hooks
public/       static assets (committed — not a build directory)
```

The design is a desktop-OS pastiche: a menu bar, a Finder window for projects, a Control
Center grid for the about section, a Reminders list for experience, and a Windows 95 dialog
for contact. Styles live in a single `app/globals.css` using CSS custom properties.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the static export and
publishes `./out` to GitHub Pages. `public/.nojekyll` keeps Pages from stripping `_next/`.

## Photo Cleanup legal documents

`/photocleanup/privacy-policy/` and `/photocleanup/terms-of-service/` (no hyphen, unlike
the product page) are built from `content/photocleanup/*.md` by `lib/legal.js`. Do not edit
those files here: the originals are in the app's repository, and its sync workflow
overwrites the copies and adds a `.synced.json` with the time and source commit.

## Mystery Nook switch

Mystery Nook moved to `mysterynook.neatlittle.app`. Its privacy policy and terms are
still real pages here, because the first version of the app opens them at this address.
When a version that opens the new addresses is out, turn them into redirects:

```bash
gh variable set NOOK_LEGAL_MOVED --body true
gh workflow run deploy.yml
```

To go back, set it to `false` and run the workflow again. The reason is in
`app/(product)/mystery-nook/Moved.js`.

## Moviest

Moviest moved to `moviest.neatlittle.app` (the `the-moviest` repository). `/moviest/`
and its feature, import, compare and facts pages redirect there. Its privacy policy and
terms are still real pages here, because the app and its App Store listing open them at
this address: do not remove them, and make a change to either in both repositories. The
reason is in `app/(product)/moviest/Moved.js`.

## Useful links

- [meta tags](https://gist.github.com/whitingx/3840905)
- [ogp](https://ogp.me/)
