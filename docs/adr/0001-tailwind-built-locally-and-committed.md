# Tailwind is built locally and the output is committed

The page is styled with Tailwind CSS v4, but GitHub Pages serves this repo straight from `main` with no build step. So `npm run build` compiles `src/input.css` into `assets/site.css` on the developer's machine, and that built file is committed on purpose. Don't delete it or add it to `.gitignore`, because the live site loads it directly.

## Considered Options

- **Tailwind Play CDN script:** no build needed, but Tailwind says it isn't for production. Every visit downloads about 300 KB of JavaScript, and the page shows briefly without styles.
- **Build in a GitHub Actions workflow:** the cleanest setup, but it adds a CI pipeline to a one-page site and means switching the Pages source to Actions. Worth revisiting if the site grows.
