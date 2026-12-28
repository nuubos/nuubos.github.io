# nuubOS website

The website and the user guide of [nuubOS](https://github.com/nuubos/nuubOS):
https://nuubos.github.io

- The guide is in `docs/`, its menu in `sidebars.json`. Corrections are welcome: use
  "Edit this page" on the site, or open a pull request here.
- The home page is `src/pages/index.js`, its features are in `src/components/chapters.js`.
- At every release: the buttons in `src/components/releases.js` (one entry for each family of devices), `docs/Releases.md`, and
  the notes in `docs/Release-Notes.md` or `docs/Nightly-and-RC-Notes.md`.

Preview on http://localhost:3000 (needs only Docker):

```sh
./node.sh npm ci
./node.sh npm start -- --host 0.0.0.0
```

A push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

## Versions in the guide

Every page in `docs/` starts with the nuubOS versions it is about; the build stops if it is missing:

- `versions: 'all'`, `'1.0'`, `'1.0+1.1'` or `'1.1'` (the labels are in `src/theme/DocVersionBadge/index.js`).
- In a `'1.0+1.1'` page, put `<span class="v11">1.1</span>` in front of what 1.0 does not have.
