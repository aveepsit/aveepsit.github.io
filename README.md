# aveepsit.github.io

Portfolio site for Aveepsit Chowdhury, served by GitHub Pages at
https://aveepsit.github.io from the root of the `main` branch.

## Layout

- The repo root holds the built site: a static export of the Next.js app in
  `site-src/` (`index.html`, `about/`, `projects/`, `404.html`, `_next/`).
- `.nojekyll` stops GitHub Pages running Jekyll, which would drop `_next/`.
- `assets/scene.js` is the three.js stack shown on the home page. Its source
  is `site-src/scene/scene.js`, bundled with esbuild.
- Earlier versions are kept on branches: `static-resume-v2` (plain HTML) and
  `3d-resume-v3` (single-page 3D site).

## Rebuild

```sh
cd site-src
npm ci
npx next build                     # writes site-src/out
cp -r out/. ..                     # copy the export to the repo root
```

To rebuild the 3D bundle:

```sh
npm i three@0.170.0 esbuild@0.24
npx esbuild scene/scene.js --bundle --format=esm --minify --target=es2020 --outfile=public/assets/scene.js
```
