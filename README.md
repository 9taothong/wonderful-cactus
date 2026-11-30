# Wonderful Cactus

A bilingual (English / Thai) landing page for Wonderful Cactus, served by GitHub Pages straight from `main`.

## Files

- `index.html`: the page and all English text
- `script.js`: Thai text, the language switch, the menu, the filters and the contact form
- `src/input.css`: the Tailwind source (colours, fonts, shared pieces)
- `assets/site.css`: the **built** stylesheet, which the live site loads. Don't edit it by hand.
- `images/`: plant photos (credits are in the page footer)
- `docs/adr/`: short records of decisions that would surprise a future reader

## Changing the look

Styles come from Tailwind classes in `index.html` and `src/input.css`. After you change either one, rebuild and commit the result:

```sh
npm install        # first time only
npm run build      # writes assets/site.css
```

`npm run dev` rebuilds automatically while you edit. If you forget to build, the live site keeps the old styles, and any new classes simply won't work. See [docs/adr/0001](docs/adr/0001-tailwind-built-locally-and-committed.md) for why the built file is committed.
