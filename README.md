# nuubOS website

The website and the user guide of [nuubOS](https://github.com/baf93/nuubOS):
https://nuubos.github.io

- The guide is in `docs/`, its menu in `sidebars.json`. Corrections are welcome: use
  "Edit this page" on the site, or open a pull request here.
- The home page is `src/pages/index.js`, its features are in `src/components/chapters.js`.
- At every release: the buttons in `src/components/releases.js`, `docs/Releases.md`, and
  the notes in `docs/Release-Notes.md` or `docs/Nightly-and-RC-Notes.md`.

Preview on http://localhost:3000 (needs only Docker):

```sh
./node.sh npm ci
./node.sh npm start -- --host 0.0.0.0
```

A push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).
