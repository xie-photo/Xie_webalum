# XIE — Photo Journal

A quiet, image-led portfolio for personal photography. The site is built as a dependency-free static experience with generated album and single-photo routes.

## Local preview

```bash
npm run build
npm run serve
```

Then open `http://localhost:4173`.

## Add an album

1. Add optimized image files under `assets/images/<album-slug>/`.
2. Add the album and ordered photo metadata in `assets/js/albums.js`.
3. Run `npm run build` to generate its album and single-photo pages.

The generated HTML is intentionally committed so the repository can be hosted directly on GitHub Pages without a framework build step.
